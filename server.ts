import "dotenv/config";
import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI, Type, ThinkingLevel } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;
const PRIMARY_MODEL = "gemini-4-hydrogen";
const FALLBACK_MODEL = "gemini-3.1-flash-lite";

function isGeminiConfigured(): boolean {
  const apiKey = process.env.GEMINI_API_KEY;
  return Boolean(apiKey && apiKey.trim().length > 0 && apiKey !== "MY_GEMINI_API_KEY");
}

function getGeminiClient(): GoogleGenAI {
  if (!isGeminiConfigured()) {
    throw new Error("MISSING_API_KEY");
  }
  return new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

async function withTransientRetry<T>(fn: () => Promise<T>, maxAttempts = 2): Promise<T> {
  let lastError: unknown;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await fn();
    } catch (error: unknown) {
      lastError = error;
      const msg = error instanceof Error ? error.message : String(error);
      const isTransient =
        !msg.includes("429") &&
        !msg.includes("RESOURCE_EXHAUSTED") &&
        (msg.includes("503") ||
          msg.includes("500") ||
          msg.includes("ECONNRESET") ||
          msg.includes("ETIMEDOUT"));
      if (!isTransient || attempt === maxAttempts) {
        throw error;
      }
      const delayMs = 600 * attempt;
      await new Promise((resolve) => setTimeout(resolve, delayMs));
    }
  }
  throw lastError;
}

function isQuotaError(error: unknown): boolean {
  const msg = error instanceof Error ? error.message : String(error);
  return msg.includes("RESOURCE_EXHAUSTED") || msg.includes("429");
}

async function generateWithModelFallback(
  ai: GoogleGenAI,
  params: {
    contents: string;
    systemInstruction: string;
    responseSchema: Record<string, unknown>;
  }
) {
  try {
    return await withTransientRetry(() =>
      ai.models.generateContent({
        model: PRIMARY_MODEL,
        contents: params.contents,
        config: {
          systemInstruction: params.systemInstruction,
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: "application/json",
          responseSchema: params.responseSchema,
        },
      })
    );
  } catch (primaryError) {
    if (!isQuotaError(primaryError)) {
      throw primaryError;
    }
    return await withTransientRetry(() =>
      ai.models.generateContent({
        model: FALLBACK_MODEL,
        contents: params.contents,
        config: {
          systemInstruction: params.systemInstruction,
          thinkingConfig: { thinkingLevel: ThinkingLevel.MINIMAL },
          responseMimeType: "application/json",
          responseSchema: params.responseSchema,
        },
      })
    );
  }
}

function mapGeminiError(error: unknown): { status: number; message: string; code: string } {
  const raw = error instanceof Error ? error.message : String(error);
  console.error("[HerSaathi Gemini Error]:", raw);
  if (raw === "MISSING_API_KEY") {
    return {
      status: 503,
      code: "MISSING_API_KEY",
      message:
        "Gemini API key is not configured yet. Using Demo Mode fallback; add GEMINI_API_KEY in Settings > Secrets for live analysis.",
    };
  }
  if (raw.includes("API_KEY_INVALID") || raw.includes("PERMISSION_DENIED") || raw.includes("403")) {
    return {
      status: 403,
      code: "API_KEY_INVALID",
      message:
        "The Gemini API key could not be verified. Please check your key in Settings > Secrets.",
    };
  }
  if (raw.includes("RESOURCE_EXHAUSTED") || raw.includes("429")) {
    return {
      status: 429,
      code: "RESOURCE_EXHAUSTED",
      message:
        "Free-tier Gemini API quota is currently exhausted (HTTP 429). Using Demo Mode fallback right away—no paid API key is required.",
    };
  }
  return {
    status: 500,
    code: "GEMINI_ERROR",
    message: "Unable to complete live AI analysis right now. Please try Demo Mode or try again.",
  };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "100kb" }));

  app.get("/api/health", (_req, res) => {
    res.json({ ok: true, geminiConfigured: isGeminiConfigured() });
  });

  app.get("/api/consent-clarity/status", (_req, res) => {
    const configured = isGeminiConfigured();
    res.json({
      configured,
      mode: configured ? "live" : "demo",
    });
  });

  app.post("/api/consent-clarity/analyze", async (req, res) => {
    try {
      const { noticeText, appPurpose, requestedPermissions } = req.body as {
        noticeText?: unknown;
        appPurpose?: unknown;
        requestedPermissions?: unknown;
      };

      if (typeof noticeText !== "string" || noticeText.trim().length < 25) {
        res.status(400).json({
          error:
            "Please paste a privacy policy, consent notice, or app permission text (at least 25 characters).",
        });
        return;
      }

      const trimmedText = noticeText.trim().slice(0, 18000);
      const safePurpose =
        typeof appPurpose === "string" && appPurpose.trim().length > 0
          ? appPurpose.trim().slice(0, 200)
          : "Not specified by user";
      const safePermissions = Array.isArray(requestedPermissions)
        ? requestedPermissions
            .filter((item): item is string => typeof item === "string" && item.trim().length > 0)
            .slice(0, 15)
        : [];

      const ai = getGeminiClient();

      const prompt = `Analyze the following privacy policy, consent screen, or app permission notice for an Indian user seeking plain-English clarity.

Stated App/Service Purpose (if provided): ${safePurpose}
Specific Permissions Highlighted by User (if any): ${safePermissions.length > 0 ? safePermissions.join(", ") : "Extract from text if mentioned"}

TEXT TO ANALYZE:
"""
${trimmedText}
"""

Instructions:
- Write in clear, supportive, everyday English (avoid legal jargon; explain any technical term simply).
- Be accurate strictly based on the text provided. If the text does not state something clearly, explicitly say it is not clearly stated or missing—never invent company practices.
- Evaluate any permissions mentioned in the text or listed by the user against the stated app purpose as "Necessary", "Optional", or "Red Flag".
- Provide a brief educational note referencing India's Digital Personal Data Protection (DPDP) Act, 2023 principles on clear consent and purpose limitation (educational context only, not legal advice).`;

      const response = await generateWithModelFallback(ai, {
        contents: prompt,
        systemInstruction:
          "You are ConsentClarity inside HerSaathi, an educational privacy literacy assistant for women in India. You translate complex privacy policies and app permission notices into plain, honest, structured English without fearmongering or fabricating facts not found in the text.",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: {
              type: Type.STRING,
              description: "A 2-sentence plain-English overview of what this notice asks for.",
            },
            whatCollected: {
              type: Type.OBJECT,
              properties: {
                summary: { type: Type.STRING },
                points: { type: Type.ARRAY, items: { type: Type.STRING } },
              },
              required: ["summary", "points"],
            },
            whyCollected: {
              type: Type.OBJECT,
              properties: {
                summary: { type: Type.STRING },
                points: { type: Type.ARRAY, items: { type: Type.STRING } },
              },
              required: ["summary", "points"],
            },
            howUsed: {
              type: Type.OBJECT,
              properties: {
                summary: { type: Type.STRING },
                points: { type: Type.ARRAY, items: { type: Type.STRING } },
              },
              required: ["summary", "points"],
            },
            isShared: {
              type: Type.OBJECT,
              properties: {
                summary: { type: Type.STRING },
                points: { type: Type.ARRAY, items: { type: Type.STRING } },
              },
              required: ["summary", "points"],
            },
            userChoices: {
              type: Type.OBJECT,
              properties: {
                summary: { type: Type.STRING },
                points: { type: Type.ARRAY, items: { type: Type.STRING } },
              },
              required: ["summary", "points"],
            },
            unclearOrMissing: {
              type: Type.OBJECT,
              properties: {
                summary: { type: Type.STRING },
                points: { type: Type.ARRAY, items: { type: Type.STRING } },
              },
              required: ["summary", "points"],
            },
            permissionChecks: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  permission: { type: Type.STRING },
                  verdict: {
                    type: Type.STRING,
                    description: "Must be one of: Necessary, Optional, Red Flag",
                  },
                  reason: { type: Type.STRING },
                  actionTip: { type: Type.STRING },
                },
                required: ["permission", "verdict", "reason", "actionTip"],
              },
            },
            indiaContextNote: {
              type: Type.STRING,
              description:
                "Short educational note linking the findings to user rights under India's DPDP Act, 2023.",
            },
          },
          required: [
            "summary",
            "whatCollected",
            "whyCollected",
            "howUsed",
            "isShared",
            "userChoices",
            "unclearOrMissing",
            "permissionChecks",
            "indiaContextNote",
          ],
        },
      });

      const rawText = (response.text ?? "").trim();
      if (!rawText) {
        throw new Error("EMPTY_MODEL_RESPONSE");
      }
      const parsed = JSON.parse(rawText);
      res.json(parsed);
    } catch (error) {
      const mapped = mapGeminiError(error);
      res.status(mapped.status).json({ error: mapped.message, code: mapped.code });
    }
  });

  app.post("/api/consent-clarity/permissions", async (req, res) => {
    try {
      const { appPurpose, permissions } = req.body as {
        appPurpose?: unknown;
        permissions?: unknown;
      };

      if (typeof appPurpose !== "string" || appPurpose.trim().length < 2) {
        res.status(400).json({ error: "Please select or describe what the app is supposed to do." });
        return;
      }

      const validPermissions = Array.isArray(permissions)
        ? permissions
            .filter((p): p is string => typeof p === "string" && p.trim().length > 0)
            .slice(0, 15)
        : [];

      if (validPermissions.length === 0) {
        res.status(400).json({ error: "Please select at least one permission to check." });
        return;
      }

      const ai = getGeminiClient();

      const prompt = `Evaluate whether these mobile/web app permissions match the stated purpose of the app.

Stated App Purpose: "${appPurpose.trim().slice(0, 200)}"
Permissions Requested: ${validPermissions.join(", ")}

For each permission:
- Assign verdict strictly as "Necessary", "Optional", or "Red Flag".
- Explain in simple, practical English why that permission is or isn't needed for the stated purpose.
- Give one clear action tip (for example, "Allow only while using the app" or "Deny this permission in phone settings").`;

      const response = await generateWithModelFallback(ai, {
        contents: prompt,
        systemInstruction:
          "You are the Permission vs Purpose Checker inside HerSaathi ConsentClarity. Protect users from excessive data collection by clearly distinguishing legitimate functional permissions from risky over-collection.",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            overallAssessment: { type: Type.STRING },
            checks: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  permission: { type: Type.STRING },
                  verdict: {
                    type: Type.STRING,
                    description: "Must be one of: Necessary, Optional, Red Flag",
                  },
                  explanation: { type: Type.STRING },
                  recommendation: { type: Type.STRING },
                },
                required: ["permission", "verdict", "explanation", "recommendation"],
              },
            },
          },
          required: ["overallAssessment", "checks"],
        },
      });

      const rawText = (response.text ?? "").trim();
      if (!rawText) {
        throw new Error("EMPTY_MODEL_RESPONSE");
      }
      const parsed = JSON.parse(rawText);
      res.json(parsed);
    } catch (error) {
      const mapped = mapGeminiError(error);
      res.status(mapped.status).json({ error: mapped.message, code: mapped.code });
    }
  });

  const VALID_CONCERN_CATEGORIES = [
    "Domestic violence or family abuse",
    "Dowry harassment",
    "Workplace sexual harassment",
    "Cybercrime or online harassment",
    "Stalking or threats",
    "Property, inheritance or Streedhan",
    "Marriage, divorce or maintenance",
    "Child-related concerns",
    "Financial fraud or exploitation",
    "Senior citizen abuse",
    "Discrimination",
    "Other legal or personal concerns",
  ] as const;

  const VALID_SUPPORT_IDS = [
    "erss-112",
    "wh-181",
    "police-1091",
    "ncw-helpline",
    "shebox-portal",
    "nalsa-15100",
    "tele-law",
    "cyber-1930",
    "sanchar-saathi",
    "tele-manas",
    "childline-1098",
    "elderline-14567",
    "ngo-jagori",
    "ngo-majlis",
    "ngo-sneha",
    "ngo-icall",
  ] as const;

  const VALID_RIGHTS_TOPICS = [
    "domestic-violence",
    "workplace-posh",
    "constitutional-rights",
    "property-rights",
    "cybercrime-rights",
    "free-legal-aid",
  ] as const;

  app.post("/api/identify-problem/analyze", async (req, res) => {
    try {
      const { description, location, followUpContext } = req.body as {
        description?: unknown;
        location?: unknown;
        followUpContext?: unknown;
      };

      if (typeof description !== "string" || description.trim().length < 15) {
        res.status(400).json({
          error:
            "Please share a brief description of what you are experiencing (at least 15 characters).",
        });
        return;
      }

      const safeDescription = description.trim().slice(0, 5000);
      const safeLocation =
        typeof location === "string" && location.trim().length > 0
          ? location.trim().slice(0, 120)
          : "";
      const safeFollowUp =
        typeof followUpContext === "string" && followUpContext.trim().length > 0
          ? followUpContext.trim().slice(0, 1500)
          : "";

      const ai = getGeminiClient();

      const prompt = `A woman in India has shared her situation in plain language inside HerSaathi ("Identify My Problem").

User's Description:
"""
${safeDescription}
"""
${safeFollowUp ? `\nAdditional Clarification Provided by User:\n"""\n${safeFollowUp}\n"""` : ""}
Optional State / City Mentioned: ${safeLocation || "Not provided"}

TASKS & STRICT GUARDRAILS:
1. Primary & Secondary Concerns:
   - Choose primaryCategory strictly from: ${VALID_CONCERN_CATEGORIES.join(" | ")}.
   - List 0 to 3 relevant secondaryConcerns if overlapping issues exist (e.g., Dowry harassment + Domestic violence or family abuse).
2. Immediate Danger Assessment:
   - Set immediateDanger = true if the description mentions being scared to go home, fear of physical harm, ongoing violence, threats, stalking right now, forced confinement, being thrown out, or self-harm distress.
   - If immediateDanger is true, populate safetyGuidance with calm, non-escalatory safety steps recommending calling 112 (or 181) if safe and moving to a safer place if possible. NEVER suggest confronting an abuser or escalating conflict.
3. Plain Explanation & Follow-up Questions:
   - Explain empathetically and clearly in simple English what the user may be experiencing without blaming her or making definitive legal rulings.
   - Include 1 to 3 followUpQuestions ONLY if genuinely helpful to clarify missing context; return an empty array [] if already clear.
4. Understanding Your Legal Options:
   - Cite ONLY verified Indian statutes and well-established sections (e.g., Protection of Women from Domestic Violence Act 2005 Sec 17/18/19/20, Dowry Prohibition Act 1961, BNS 2023 Sec 85/86 [formerly IPC 498A], BNSS 2023 Sec 144 [formerly CrPC 125], POSH Act 2013, IT Act 2000 Sec 66C/66D/66E/67/67A, BNS 2023 Sec 77/78/79, Hindu Succession Amendment Act 2005 Sec 6, Maintenance & Welfare of Parents and Senior Citizens Act 2007, Legal Services Authorities Act 1987 Sec 12(c)).
   - If any legal section or applicability cannot be confidently verified from the description, set verificationStatus to "Requires Legal Verification" and explicitly explain in verificationNote that it requires confirmation by a qualified lawyer or DLSA advocate. NEVER invent laws, section numbers, or case outcomes.
   - Choose relatedRightsTopicId strictly from: ${VALID_RIGHTS_TOPICS.join(", ")}.
   - Set relatedDigitalTopicId to "online-harassment" or "cyber-fraud" ONLY if relevant, else omit/empty string.
   - Set suggestConsentClarity = true ONLY if the user mentions mobile apps, app permissions, tracking, loan apps, or unclear privacy/consent notices; otherwise false.
5. Support Recommendations (NO FABRICATED CONTACTS):
   - NEVER invent phone numbers, NGOs, addresses, or URLs.
   - Select 3 to 5 recommendedResourceIds strictly from this verified allowlist:
     - "erss-112": Emergency 112 (Pan-India police/medical emergency)
     - "wh-181": Women Helpline 181 & Sakhi One Stop Centres
     - "police-1091": Police Women Helpline 1091
     - "ncw-helpline": National Commission for Women 7827170170
     - "shebox-portal": SHe-Box Workplace Sexual Harassment Portal
     - "nalsa-15100": NALSA Free Legal Aid 15100 (all women qualify)
     - "tele-law": Tele-Law & Nyaya Bandhu
     - "cyber-1930": National Cyber Crime Helpline 1930 & cybercrime.gov.in
     - "sanchar-saathi": Sanchar Saathi & Chakshu Fraud Reporting
     - "tele-manas": Tele-MANAS 14416 Mental Health Helpline
     - "childline-1098": CHILDLINE 1098 (under 18)
     - "elderline-14567": Elder Line 14567 (senior citizens)
     - "ngo-jagori": Jagori (Delhi NCR & Women's Resource Centre)
     - "ngo-majlis": Majlis Legal Centre (Mumbai / Domestic & Sexual Violence Legal Support)
     - "ngo-sneha": SNEHA Mumbai Crisis Intervention
     - "ngo-icall": iCall Psychosocial Helpline (TISS)
   - Provide a short 1-sentence reason per chosen ID in whyByResourceEntries.
   - If Optional State/City mentions Telangana or Hyderabad/Secunderabad/Warangal, set includeTelanganaScw = true and explain briefly in telanganaScwReason.`;

      const response = await generateWithModelFallback(ai, {
        contents: prompt,
        systemInstruction:
          "You are HerSaathi, an empathetic, non-judgmental Women's Rights, Safety & Support Navigator for India. You provide clear general legal information and verified support navigation—never formal legal advice, therapy, or emergency dispatch. Never fabricate legal sections, phone numbers, NGOs, or URLs.",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            concern: {
              type: Type.OBJECT,
              properties: {
                primaryCategory: { type: Type.STRING },
                secondaryConcerns: { type: Type.ARRAY, items: { type: Type.STRING } },
                immediateDanger: { type: Type.BOOLEAN },
                dangerAssessment: { type: Type.STRING },
                plainExplanation: { type: Type.STRING },
                followUpQuestions: { type: Type.ARRAY, items: { type: Type.STRING } },
              },
              required: [
                "primaryCategory",
                "secondaryConcerns",
                "immediateDanger",
                "dangerAssessment",
                "plainExplanation",
                "followUpQuestions",
              ],
            },
            safetyGuidance: {
              type: Type.OBJECT,
              properties: {
                headline: { type: Type.STRING },
                steps: { type: Type.ARRAY, items: { type: Type.STRING } },
              },
              required: ["headline", "steps"],
            },
            legalOptions: {
              type: Type.OBJECT,
              properties: {
                overview: { type: Type.STRING },
                relevantLaws: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      lawName: { type: Type.STRING },
                      sectionsOrProvisions: { type: Type.STRING },
                      verificationStatus: { type: Type.STRING },
                      verificationNote: { type: Type.STRING },
                      simpleExplanation: { type: Type.STRING },
                    },
                    required: [
                      "lawName",
                      "sectionsOrProvisions",
                      "verificationStatus",
                      "verificationNote",
                      "simpleExplanation",
                    ],
                  },
                },
                possibleRemedies: { type: Type.ARRAY, items: { type: Type.STRING } },
                whereToApproach: { type: Type.ARRAY, items: { type: Type.STRING } },
                practicalNextSteps: { type: Type.ARRAY, items: { type: Type.STRING } },
                disclaimer: { type: Type.STRING },
                relatedRightsTopicId: { type: Type.STRING },
                relatedDigitalTopicId: { type: Type.STRING },
                suggestConsentClarity: { type: Type.BOOLEAN },
              },
              required: [
                "overview",
                "relevantLaws",
                "possibleRemedies",
                "whereToApproach",
                "practicalNextSteps",
                "disclaimer",
                "relatedRightsTopicId",
              ],
            },
            support: {
              type: Type.OBJECT,
              properties: {
                locationNote: { type: Type.STRING },
                recommendedResourceIds: { type: Type.ARRAY, items: { type: Type.STRING } },
                whyByResourceEntries: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      id: { type: Type.STRING },
                      reason: { type: Type.STRING },
                    },
                    required: ["id", "reason"],
                  },
                },
                includeTelanganaScw: { type: Type.BOOLEAN },
                telanganaScwReason: { type: Type.STRING },
              },
              required: [
                "locationNote",
                "recommendedResourceIds",
                "whyByResourceEntries",
              ],
            },
          },
          required: ["concern", "legalOptions", "support"],
        },
      });

      const rawText = (response.text ?? "").trim();
      if (!rawText) {
        throw new Error("EMPTY_MODEL_RESPONSE");
      }

      const rawParsed = JSON.parse(rawText) as {
        concern: {
          primaryCategory: string;
          secondaryConcerns: string[];
          immediateDanger: boolean;
          dangerAssessment: string;
          plainExplanation: string;
          followUpQuestions: string[];
        };
        safetyGuidance?: {
          headline: string;
          steps: string[];
        };
        legalOptions: {
          overview: string;
          relevantLaws: Array<{
            lawName: string;
            sectionsOrProvisions: string;
            verificationStatus: string;
            verificationNote: string;
            simpleExplanation: string;
          }>;
          possibleRemedies: string[];
          whereToApproach: string[];
          practicalNextSteps: string[];
          disclaimer: string;
          relatedRightsTopicId: string;
          relatedDigitalTopicId?: string;
          suggestConsentClarity?: boolean;
        };
        support: {
          locationNote: string;
          recommendedResourceIds: string[];
          whyByResourceEntries: Array<{ id: string; reason: string }>;
          includeTelanganaScw?: boolean;
          telanganaScwReason?: string;
        };
      };

      const validCategory = (VALID_CONCERN_CATEGORIES as readonly string[]).includes(
        rawParsed.concern?.primaryCategory
      )
        ? rawParsed.concern.primaryCategory
        : "Other legal or personal concerns";

      const validRightsId = (VALID_RIGHTS_TOPICS as readonly string[]).includes(
        rawParsed.legalOptions?.relatedRightsTopicId
      )
        ? rawParsed.legalOptions.relatedRightsTopicId
        : "free-legal-aid";

      const validDigitalId =
        rawParsed.legalOptions?.relatedDigitalTopicId === "online-harassment" ||
        rawParsed.legalOptions?.relatedDigitalTopicId === "cyber-fraud"
          ? rawParsed.legalOptions.relatedDigitalTopicId
          : undefined;

      const sanitizedIds = (rawParsed.support?.recommendedResourceIds || []).filter((id) =>
        (VALID_SUPPORT_IDS as readonly string[]).includes(id)
      );

      const whyByResourceId: Record<string, string> = {};
      for (const entry of rawParsed.support?.whyByResourceEntries || []) {
        if ((VALID_SUPPORT_IDS as readonly string[]).includes(entry.id) && entry.reason) {
          whyByResourceId[entry.id] = entry.reason;
        }
      }

      const normalizedResult = {
        concern: {
          primaryCategory: validCategory,
          secondaryConcerns: (rawParsed.concern?.secondaryConcerns || []).slice(0, 3),
          immediateDanger: Boolean(rawParsed.concern?.immediateDanger),
          dangerAssessment:
            rawParsed.concern?.dangerAssessment ||
            "If you feel unsafe at any time, please call 112 or 181 right away.",
          plainExplanation: rawParsed.concern?.plainExplanation || "",
          followUpQuestions: (rawParsed.concern?.followUpQuestions || []).slice(0, 3),
        },
        safetyGuidance: rawParsed.concern?.immediateDanger
          ? rawParsed.safetyGuidance && rawParsed.safetyGuidance.steps?.length > 0
            ? rawParsed.safetyGuidance
            : {
                headline: "Immediate Safety Priority — Call 112 or 181 If Safe",
                steps: [
                  "If you are in immediate physical danger and it is safe to do so, call 112 (Emergency) or 181 (24x7 Women Helpline).",
                  "If possible, move to a safer place such as a trusted friend's, neighbour's, or relative's home, or a public location.",
                  "Avoid confronting anyone who is threatening or violent—prioritise reaching safety first.",
                ],
              }
          : undefined,
        legalOptions: {
          overview: rawParsed.legalOptions?.overview || "",
          relevantLaws: (rawParsed.legalOptions?.relevantLaws || []).map((law) => ({
            ...law,
            verificationStatus:
              law.verificationStatus === "Verified Core Statute"
                ? "Verified Core Statute"
                : "Requires Legal Verification",
          })),
          possibleRemedies: rawParsed.legalOptions?.possibleRemedies || [],
          whereToApproach: rawParsed.legalOptions?.whereToApproach || [],
          practicalNextSteps: rawParsed.legalOptions?.practicalNextSteps || [],
          disclaimer:
            rawParsed.legalOptions?.disclaimer ||
            "This information is general legal awareness, not formal legal advice. Confirm exact legal sections and steps with a qualified lawyer or free DLSA advocate (15100).",
          relatedRightsTopicId: validRightsId,
          relatedDigitalTopicId: validDigitalId,
          suggestConsentClarity: Boolean(rawParsed.legalOptions?.suggestConsentClarity),
        },
        support: {
          locationNote:
            rawParsed.support?.locationNote ||
            (safeLocation
              ? `Showing verified national and state support relevant to "${safeLocation}".`
              : "Showing verified pan-India helplines and support services. You can optionally enter a State or City below."),
          recommendedResourceIds:
            sanitizedIds.length > 0 ? sanitizedIds : ["wh-181", "nalsa-15100", "ncw-helpline"],
          whyByResourceId,
          includeTelanganaScw: Boolean(rawParsed.support?.includeTelanganaScw),
          telanganaScwReason: rawParsed.support?.telanganaScwReason,
        },
      };

      res.json(normalizedResult);
    } catch (error) {
      const mapped = mapGeminiError(error);
      res.status(mapped.status).json({ error: mapped.message, code: mapped.code });
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("*", (_req, res) => {
      const indexFile = path.join(distDir, "index.html");
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send("Application build not found.");
      }
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`HerSaathi server running on http://localhost:${PORT}`);
  });
}

startServer();
