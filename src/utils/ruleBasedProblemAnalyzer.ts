import { isTelanganaLocation } from "../data/supportData";
import {
  ProblemAnalysisResult,
  ProblemConcernCategory,
  ProblemLawOption,
} from "../types/hersaathi";

export interface SampleProblemScenario {
  id: string;
  label: string;
  description: string;
  location?: string;
}

export const SAMPLE_PROBLEM_SCENARIOS: SampleProblemScenario[] = [
  {
    id: "dowry-domestic",
    label: "Harassment for money by spouse & in-laws",
    description:
      "I am married and my husband and in-laws are constantly harassing me for money. I am scared to go home.",
    location: "Hyderabad, Telangana",
  },
  {
    id: "workplace-posh",
    label: "Unwelcome messages & pressure at work",
    description:
      "My senior manager keeps sending late-night personal messages and threatens my appraisal when I ignore him. I am worried HR will not help.",
    location: "",
  },
  {
    id: "cyber-blackmail",
    label: "Online threats & photo misuse",
    description:
      "Someone created a fake social media account with my photos and is threatening to share edited images unless I pay money.",
    location: "",
  },
  {
    id: "senior-property",
    label: "Senior mother facing property pressure",
    description:
      "My brother took my elderly mother's signature on house papers and now refuses to look after her medical needs or let her stay peacefully.",
    location: "",
  },
];

interface CategoryScore {
  category: ProblemConcernCategory;
  score: number;
}

const CATEGORY_PATTERNS: Array<{
  category: ProblemConcernCategory;
  keywords: RegExp[];
  weight?: number;
}> = [
  {
    category: "Dowry harassment",
    keywords: [
      /\bdowry\b/i,
      /\bstridhan\b|\bstreedhan\b/i,
      /\bin[- ]?laws?\b.*\b(money|cash|gold|car|demand|harass|tortur|taunt)/i,
      /\b(husband|spouse|in[- ]?laws?)\b.*\b(harass\w*|demand\w*|pressur\w*)\b.*\b(money|cash|gold|jewel|gift|property)\b/i,
      /\b(money|cash|gold|gift)\b.*\b(husband|in[- ]?laws?|marriage)\b/i,
    ],
    weight: 2,
  },
  {
    category: "Domestic violence or family abuse",
    keywords: [
      /\bdomestic\s+violence\b/i,
      /\b(husband|wife|spouse|partner|in[- ]?laws?|father|brother|family)\b.*\b(hit|beat|beating|slap|kick|abuse|abusive|cruel|threat|scared|afraid|lock|throw\s+out|verbal|emotional)\b/i,
      /\bscared\s+to\s+go\s+home\b/i,
      /\bafraid\s+to\s+go\s+home\b/i,
      /\b(not\s+safe|unsafe)\s+(at|in)\s+home\b/i,
      /\beconomic\s+abuse\b/i,
      /\bcontrolling\s+my\s+money\b/i,
    ],
    weight: 2,
  },
  {
    category: "Workplace sexual harassment",
    keywords: [
      /\bposh\b/i,
      /\binternal\s+committee\b/i,
      /\bshe[- ]?box\b/i,
      /\b(boss|manager|supervisor|colleague|coworker|co[- ]worker|client|employer|office|workplace|hr)\b.*\b(harass|touch|inappropriate|late[- ]?night|sexual|message|advances|comment|stare|threat|appraisal|retaliat)\b/i,
      /\b(sexual\s+harassment|hostile\s+work)\b/i,
    ],
    weight: 2,
  },
  {
    category: "Cybercrime or online harassment",
    keywords: [
      /\bcyber/i,
      /\bfake\b.*\b(profile|account|page|id)\b/i,
      /\b(impersonat|deepfake|morph\w*|intimate\s+(photos?|images?|videos?)|nude)\b/i,
      /\b(edited|private|personal)\s+(photos?|images?|videos?)\b/i,
      /\b(blackmail|sextort|extort|threaten\w*)\b.*\b(photos?|images?|videos?|share|leak|post|online|social\s+media|whatsapp|instagram|telegram|facebook)\b/i,
      /\b(upi|otp|phishing|scam\s+link|loan\s+app|online\s+fraud|bank\s+fraud|hacked|account\s+hack)\b/i,
      /\bonline\s+harassment\b/i,
    ],
    weight: 2,
  },
  {
    category: "Stalking or threats",
    keywords: [
      /\bstalk/i,
      /\bfollowing\s+me\b/i,
      /\bchasing\s+me\b/i,
      /\bthreaten\w*\s+(to\s+)?(kill|harm|acid|attack|hurt|ruin|destroy)\b/i,
      /\bwatching\s+my\s+(house|home|hostel|college|office)\b/i,
      /\brepeatedly\s+(calling|messaging|waiting\s+outside)\b/i,
    ],
    weight: 2,
  },
  {
    category: "Property, inheritance or Streedhan",
    keywords: [
      /\binherit/i,
      /\bancestral\s+property\b/i,
      /\bstridhan\b|\bstreedhan\b/i,
      /\brelease\s+deed\b|\brelinquish/i,
      /\b(property|land|house|flat|jewellery|jewelry)\b.*\b(share|right|refus|took|signature|transfer|evict|kick\s+out)\b/i,
      /\bcoparcener\b/i,
    ],
  },
  {
    category: "Marriage, divorce or maintenance",
    keywords: [
      /\bdivorce\b/i,
      /\bmaintenance\b|\balimony\b/i,
      /\bdeserted\b|\babandoned\b/i,
      /\bsecond\s+marriage\b|\bbigamy\b/i,
      /\bforced\s+marriage\b|\bchild\s+marriage\b/i,
      /\bhusband\b.*\b(not\s+paying|refuses?\s+to\s+support|left\s+me|abandoned)\b/i,
    ],
  },
  {
    category: "Child-related concerns",
    keywords: [
      /\bcustody\b/i,
      /\bchild\s+(abuse|marriage|neglect|support|visitation)\b/i,
      /\bminor\b|\bunder\s+18\b|\bdaughter\b.*\b(school|harass|unsafe|marriage|abuse)\b/i,
      /\bteenage\b/i,
    ],
  },
  {
    category: "Financial fraud or exploitation",
    keywords: [
      /\b(fraud|scam|cheat|cheated|forged|loan\s+without\s+consent|stolen\s+money)\b/i,
      /\bupi\b|\bcredit\s+card\b|\bbank\s+account\b.*\b(emptied|unauthorized|debited)\b/i,
      /\bpredatory\s+loan\b/i,
    ],
  },
  {
    category: "Senior citizen abuse",
    keywords: [
      /\bsenior\s+citizen\b/i,
      /\b(elderly|old\s+age|aged\s+mother|grandmother|elder)\b/i,
      /\b(mother|parents?)\b.*\b(neglect|medical|care|property|signature|throw\s+out|pension)\b/i,
    ],
    weight: 2,
  },
  {
    category: "Discrimination",
    keywords: [
      /\bdiscriminat/i,
      /\bmaternity\s+(leave|benefit|terminat|fired)\b/i,
      /\bpregnant\b.*\b(fired|terminat|denied|demoted)\b/i,
      /\bunequal\s+pay\b|\bpay\s+gap\b/i,
      /\b(caste|religion|gender|marital\s+status)\b.*\b(denied|refused|fired|harass)\b/i,
    ],
  },
];

function detectDanger(text: string): { immediateDanger: boolean; reason: string } {
  const highRiskPatterns = [
    /\bscared\s+to\s+go\s+home\b/i,
    /\bafraid\s+to\s+go\s+home\b/i,
    /\bfear\s+for\s+my\s+life\b/i,
    /\bimmediate\s+danger\b/i,
    /\b(hit|hits|hitting|beat|beats|beating|slap|slapped|chok|strangl|kick|kicked|burn|acid|knife|weapon)\b/i,
    /\bthreaten\w*\s+(to\s+)?(kill|harm|hurt|attack)\b/i,
    /\blocked\s+(me|in)\b/i,
    /\bthrown\s+out\b/i,
    /\bfollowing\s+me\b/i,
    /\boutside\s+my\s+(house|home|hostel|office)\b/i,
    /\bsuicid\w*\b|\bharm\s+myself\b/i,
  ];

  const matched = highRiskPatterns.some((pattern) => pattern.test(text));
  if (matched) {
    return {
      immediateDanger: true,
      reason:
        "Your message describes fear of returning home, physical harm, intimidation, or active threats. Your immediate physical safety comes first.",
    };
  }
  return {
    immediateDanger: false,
    reason:
      "No immediate physical emergency was explicitly mentioned, though you should always trust your instincts—if the situation escalates or you feel unsafe at any point, call 112 or 181 immediately.",
  };
}

function buildSafetyGuidance(immediateDanger: boolean): ProblemAnalysisResult["safetyGuidance"] {
  if (!immediateDanger) return undefined;
  return {
    headline: "Immediate Safety First — You Do Not Have to Face This Alone",
    steps: [
      "If you are in immediate danger and it is safe to make a call, dial 112 (Emergency) or 181 (24x7 Women Helpline) right away.",
      "If returning home or staying in the same space feels unsafe, move to a safer place if possible—such as a trusted friend's, relative's, or neighbour's home, a public area, or a nearby Sakhi One Stop Centre (via 181).",
      "Avoid confronting or arguing with someone who is threatening or violent, as safety and de-escalation matter most right now.",
      "If you need to leave quickly, try to keep your phone charged and carry essential ID/money only if doing so does not put you at risk.",
    ],
  };
}

function getLawsAndStepsForCategory(
  primary: ProblemConcernCategory,
  secondary: string[],
  text: string
): {
  overview: string;
  relevantLaws: ProblemLawOption[];
  possibleRemedies: string[];
  whereToApproach: string[];
  practicalNextSteps: string[];
  relatedRightsTopicId: string;
  relatedDigitalTopicId?: string;
  suggestConsentClarity?: boolean;
  recommendedResourceIds: string[];
  whyByResourceId: Record<string, string>;
} {
  const hasFinancialScam = /\b(upi|otp|bank|money\s+lost|scam|fraud|loan\s+app|pay\s+money)\b/i.test(
    text
  );

  if (primary === "Dowry harassment" || primary === "Domestic violence or family abuse") {
    const isDowry =
      primary === "Dowry harassment" || secondary.includes("Dowry harassment") || /\bmoney|dowry|gold|cash\b/i.test(text);
    const laws: ProblemLawOption[] = [
      {
        lawName: "Protection of Women from Domestic Violence Act, 2005 (PWDVA)",
        sectionsOrProvisions: "Sections 3, 17, 18, 19, 20 & 22 (Civil protection & relief)",
        verificationStatus: "Verified Core Statute",
        verificationNote:
          "Verified central Act in India. Specific relief eligibility depends on your factual situation—a Protection Officer or DLSA lawyer can confirm.",
        simpleExplanation:
          "Recognises physical, verbal, emotional, sexual, and economic abuse inside a domestic relationship—including harassment for money or property. Gives you the right to reside safely in the shared household (Sec 17) and seek Protection Orders, Residence Orders, and Monetary Relief.",
      },
      {
        lawName: "Bharatiya Nyaya Sanhita (BNS), 2023",
        sectionsOrProvisions: "Sections 85 & 86 (Cruelty by husband or relatives; formerly IPC Section 498A)",
        verificationStatus: "Verified Core Statute",
        verificationNote:
          "Verified criminal law provision replacing IPC 498A for offences reported after July 2024; exact applicability requires review of dates and facts by legal counsel or police.",
        simpleExplanation:
          "Makes cruelty by a husband or his relatives—including harassment linked to unlawful demands for money, property, or dowry—a punishable criminal offence.",
      },
    ];

    if (isDowry) {
      laws.push({
        lawName: "Dowry Prohibition Act, 1961",
        sectionsOrProvisions: "Sections 3 & 4 (Giving, taking, or demanding dowry)",
        verificationStatus: "Verified Core Statute",
        verificationNote:
          "Verified central statute prohibiting demands for dowry before, at, or after marriage.",
        simpleExplanation:
          "Demanding money, gifts, or property from a woman or her family in connection with marriage is illegal, regardless of when the demand is made.",
      });
    }

    laws.push({
      lawName: "Bharatiya Nagarik Suraksha Sanhita (BNSS), 2023",
      sectionsOrProvisions: "Section 144 (Order for maintenance; formerly CrPC Section 125)",
      verificationStatus: "Verified Core Statute",
      verificationNote:
        "Verified maintenance provision; exact relief amounts and procedural forum should be confirmed with a free legal aid advocate.",
      simpleExplanation:
        "Allows a wife who is unable to maintain herself (and dependent children) to apply for monthly financial maintenance.",
    });

    return {
      overview:
        "Indian law offers both civil protection (so you can stay safe, keep access to your home, and receive financial relief quickly) and criminal remedies when a spouse or in-laws harass or threaten you for money.",
      relevantLaws: laws,
      possibleRemedies: [
        "Emergency protection, temporary safe shelter, medical care, and counselling via a Sakhi One Stop Centre.",
        "Civil Protection Order and Residence Order under the Domestic Violence Act so you cannot be forced out or harassed.",
        "Filing a Domestic Incident Report (DIR) through a Protection Officer, or submitting a police complaint / FIR if cruelty, threats, or dowry demands occurred.",
        "Reclaiming your Streedhan (jewellery, gifts, personal assets) and requesting monetary relief or maintenance.",
      ],
      whereToApproach: [
        "24x7 Women Helpline (181) and your district Sakhi One Stop Centre (OSC)",
        "District Protection Officer appointed under the Domestic Violence Act",
        "District Legal Services Authority (DLSA) / NALSA (15100) for a free advocate (every woman qualifies regardless of income)",
        "Nearest Police Station / All-Women Police Station (or 112 in urgent danger)",
        "National Commission for Women (NCW) or your State Commission for Women",
      ],
      practicalNextSteps: [
        "Prioritise your immediate physical safety—stay with a trusted person or contact 181 for a Sakhi Centre if going home feels unsafe.",
        "If safe to do so, keep photographs or copies of key IDs, marriage proof, bank details, and any threatening messages/demands.",
        "Speak with a free DLSA lawyer (15100) or Sakhi counsellor to understand civil vs criminal options before deciding your next step.",
      ],
      relatedRightsTopicId: "domestic-violence",
      recommendedResourceIds: ["wh-181", "nalsa-15100", "ncw-helpline", "police-1091", "ngo-majlis"],
      whyByResourceId: {
        "erss-112": "Immediate 24x7 emergency police response if you feel unsafe returning home or face threats.",
        "wh-181": "Connects you confidentially to a local Sakhi One Stop Centre for safe shelter, counselling, and Protection Officer support.",
        "nalsa-15100": "Provides free legal advice and an advocate to file Domestic Violence Act protection or maintenance applications.",
        "ncw-helpline": "Statutory women's commission helpline for urgent intervention, police coordination, and complaint follow-up.",
        "police-1091": "Dedicated police women helpline for domestic threat support and complaint guidance.",
        "ngo-majlis": "Specialised legal support and guidance for women navigating domestic violence and dowry harassment.",
      },
    };
  }

  if (primary === "Workplace sexual harassment") {
    return {
      overview:
        "You have the legal right to a safe workplace free from unwelcome sexual messages, advances, or retaliation—whether at an office, factory, school, remote job, or informal workplace.",
      relevantLaws: [
        {
          lawName: "Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013 (POSH Act)",
          sectionsOrProvisions: "Sections 2(n), 4, 6, 9 & 12 (Definition, IC/LC & interim relief)",
          verificationStatus: "Verified Core Statute",
          verificationNote:
            "Verified central law covering formal and informal workplaces; exact timelines and committee jurisdiction should be confirmed with an advocate or HR/LC.",
          simpleExplanation:
            "Covers unwelcome physical, verbal, or non-verbal conduct (including late-night messages or quid-pro-quo appraisal threats). Workplaces with 10+ staff must have an Internal Committee (IC); smaller workplaces or complaints against an employer go to the District Local Committee (LC).",
        },
        {
          lawName: "Bharatiya Nyaya Sanhita (BNS), 2023",
          sectionsOrProvisions: "Sections 75, 78 & 79 (Sexual harassment, stalking, insulting modesty — requires review of exact facts)",
          verificationStatus: "Requires Legal Verification",
          verificationNote:
            "Depending on the exact conduct and whether a criminal complaint is sought alongside a POSH complaint, a lawyer or police officer can confirm applicable BNS provisions.",
          simpleExplanation:
            "Provides parallel criminal remedies if workplace conduct crosses into persistent stalking, coercion, or criminal intimidation.",
        },
      ],
      possibleRemedies: [
        "Filing a written POSH complaint with the Internal Committee (IC) or District Local Committee (LC) within 3 months of the last incident.",
        "Requesting interim relief during inquiry (e.g., changing reporting lines or appraisal reviewer so the respondent cannot retaliate).",
        "Submitting an online complaint on the Government of India's SHe-Box portal (shebox.wcd.gov.in), especially if you worry HR may not act fairly.",
      ],
      whereToApproach: [
        "Your organisation's Internal Committee (IC) — must include an external member",
        "District Officer's Local Committee (LC) if there is no IC or the complaint involves the employer",
        "SHe-Box Official Portal (shebox.wcd.gov.in)",
        "Free Legal Aid via NALSA (15100) or Women Helpline (181)",
      ],
      practicalNextSteps: [
        "Save screenshots of late-night messages, call logs, emails, and appraisal communications in a personal device or private backup.",
        "Note dates, times, and any witnesses briefly in a private journal.",
        "Check if your company lists an Internal Committee email—or file on SHe-Box / consult a DLSA advocate (15100) before confronting anyone.",
      ],
      relatedRightsTopicId: "workplace-posh",
      recommendedResourceIds: ["shebox-portal", "wh-181", "nalsa-15100", "ncw-helpline"],
      whyByResourceId: {
        "shebox-portal": "Official Ministry of Women & Child Development portal to register and track workplace sexual harassment complaints.",
        "wh-181": "Confidential guidance on approaching your District Local Committee or local support services.",
        "nalsa-15100": "Free legal advice on POSH procedures, retaliation protection, and employment rights.",
        "ncw-helpline": "Can escalate unresolved workplace harassment grievances where an employer fails to act.",
      },
    };
  }

  if (primary === "Cybercrime or online harassment" || primary === "Financial fraud or exploitation") {
    const isCyber = primary === "Cybercrime or online harassment" || /\b(photo|image|fake|online|blackmail|hack|instagram|whatsapp)\b/i.test(text);
    const laws: ProblemLawOption[] = [
      {
        lawName: "Information Technology Act, 2000",
        sectionsOrProvisions: "Sections 66C (Identity Theft), 66D (Impersonation), 66E (Privacy Violation), 67 / 67A",
        verificationStatus: "Verified Core Statute",
        verificationNote:
          "Verified central cyber law provisions; exact sections applied in an FIR depend on police/cyber-cell review of the digital evidence.",
        simpleExplanation:
          "Penalises creating fake profiles in your name, capturing or sharing private/morphed images without consent, and online impersonation or financial cheating.",
      },
      {
        lawName: "Bharatiya Nyaya Sanhita (BNS), 2023",
        sectionsOrProvisions: "Sections 78 (Stalking/Cyberstalking) & 308 (Extortion — verify exact sub-section with legal counsel)",
        verificationStatus: "Requires Legal Verification",
        verificationNote:
          "Exact BNS extortion/intimidation sub-sections depend on how threats were communicated; confirm with Cyber Cell or a DLSA advocate.",
        simpleExplanation:
          "Treats repeated online monitoring/harassment and threatening someone to pay money under fear of reputational harm as criminal offences.",
      },
    ];

    return {
      overview: isCyber
        ? "Impersonation, non-consensual or morphed photos, and online blackmail are punishable cybercrimes in India. You do not need to pay a blackmailer or stay silent."
        : "Financial scams, unauthorised UPI/bank debits, and predatory app extortion can be reported urgently to freeze fraudulent accounts and protect your privacy.",
      relevantLaws: laws,
      possibleRemedies: [
        "Urgent reporting on the National Cyber Crime Reporting Portal (cybercrime.gov.in)—including the dedicated Women/Child reporting section.",
        "Calling 1930 immediately if money was sent or demanded via UPI/bank transfer to freeze fraudulent accounts.",
        "Using StopNCII.org (for intimate image threats) and platform takedown reports to stop non-consensual image spread.",
      ],
      whereToApproach: [
        "National Cyber Crime Helpline (1930) & Official Portal (cybercrime.gov.in)",
        "Local Cyber Crime Police Station (or nearest police station via Zero FIR)",
        "Sanchar Saathi / Chakshu (sancharsaathi.gov.in) for fraud calls/SMS or SIM misuse",
        "Women Helpline (181) & NALSA Legal Aid (15100)",
      ],
      practicalNextSteps: [
        "Do NOT pay money to blackmailers and do not delete the threatening chats—take clear screenshots showing URLs, usernames, phone numbers, and timestamps first.",
        hasFinancialScam
          ? "Call 1930 immediately and inform your bank to secure UPI/card access."
          : "File a complaint at cybercrime.gov.in and lock down your social media privacy settings.",
        "Explore DigitalRaksha for step-by-step account hardening and StopNCII instructions, or ConsentClarity if a suspicious app was involved.",
      ],
      relatedRightsTopicId: "cybercrime-rights",
      relatedDigitalTopicId: hasFinancialScam ? "cyber-fraud" : "online-harassment",
      suggestConsentClarity: true,
      recommendedResourceIds: ["cyber-1930", "sanchar-saathi", "wh-181", "nalsa-15100"],
      whyByResourceId: {
        "cyber-1930": "24x7 MHA cybercrime helpline (call 1930 for financial fraud freeze) and portal (cybercrime.gov.in) for image abuse and blackmail.",
        "sanchar-saathi": "Report suspicious fraud numbers/messages or check mobile connections issued in your name.",
        "wh-181": "Supportive guidance and local police/counselling coordination for women facing digital abuse.",
        "nalsa-15100": "Free legal guidance if you need help pursuing a cyber FIR or takedown order.",
      },
    };
  }

  if (primary === "Senior citizen abuse") {
    return {
      overview:
        "Indian law gives senior citizens specific, accessible rights to claim monthly maintenance and challenge property transfers where promised care was denied.",
      relevantLaws: [
        {
          lawName: "Maintenance and Welfare of Parents and Senior Citizens Act, 2007",
          sectionsOrProvisions: "Sections 4, 5, 23 & 24 (Maintenance Tribunal & conditional property transfer)",
          verificationStatus: "Verified Core Statute",
          verificationNote:
            "Verified central legislation; state-level rules and Tribunal procedures vary slightly by state and should be confirmed with Elder Line or DLSA.",
          simpleExplanation:
            "Allows parents and senior citizens (60+) to seek monthly maintenance from adult children or heirs. Under Section 23, if property was gifted/transferred on the condition of basic care and that care is refused, the Tribunal can examine declaring the transfer void.",
        },
        {
          lawName: "Protection of Women from Domestic Violence Act, 2005 (PWDVA)",
          sectionsOrProvisions: "Shared household residence & protection against family abuse",
          verificationStatus: "Verified Core Statute",
          verificationNote:
            "Older women facing mistreatment by relatives in a shared home may also seek civil protection; confirm suitability with a DLSA lawyer.",
          simpleExplanation:
            "Protects women of any age—including mothers and senior women—from emotional, economic, or physical mistreatment by relatives at home.",
        },
      ],
      possibleRemedies: [
        "Filing a simple, low-cost application before the Sub-Divisional Magistrate / Maintenance Tribunal (no private lawyer required).",
        "Seeking cancellation of a conditional property transfer under Section 23 if care was promised and denied.",
        "Protection Orders if the senior citizen faces threats, isolation, or eviction from her home.",
      ],
      whereToApproach: [
        "Elder Line National Helpline (14567) — daily toll-free support",
        "Maintenance Tribunal (usually at the Sub-Divisional Magistrate / RDO office)",
        "District Legal Services Authority (DLSA) / NALSA (15100) for free legal help",
        "Women Helpline (181) or Police (112) if there is immediate danger",
      ],
      practicalNextSteps: [
        "Call Elder Line at 14567 to speak calmly with trained counsellors who can guide you on your state's Maintenance Tribunal process.",
        "Safeguard original property deeds, medical bills, bank passbooks, and Aadhaar/pension documents.",
        "Do not sign any new property or bank papers without independent review by a trusted DLSA advocate (15100).",
      ],
      relatedRightsTopicId: "property-rights",
      recommendedResourceIds: ["elderline-14567", "nalsa-15100", "wh-181", "tele-law"],
      whyByResourceId: {
        "elderline-14567": "Dedicated national toll-free helpline for senior citizens facing neglect, abuse, or property disputes.",
        "nalsa-15100": "Free legal assistance for drafting Tribunal applications and challenging coerced property documents.",
        "wh-181": "Immediate local support if an elderly woman faces abuse or unsafe living conditions at home.",
        "tele-law": "Connects citizens directly with panel lawyers for pre-litigation guidance.",
      },
    };
  }

  if (primary === "Property, inheritance or Streedhan") {
    return {
      overview:
        "Women in India have independent rights to inherit ancestral/family property, keep their Streedhan exclusively, and seek legal protection against coerced signatures.",
      relevantLaws: [
        {
          lawName: "Hindu Succession Act, 1956 (as amended in 2005)",
          sectionsOrProvisions: "Sections 6 & 14 (Equal birthright of daughters & absolute ownership of female property)",
          verificationStatus: "Requires Legal Verification",
          verificationNote:
            "Hindu Succession Act applies to Hindus, Buddhists, Jains, and Sikhs; succession rules under Christian, Muslim, or Parsi personal laws differ and must be verified with a lawyer.",
          simpleExplanation:
            "Recognises daughters as equal coparceners in ancestral/HUF property regardless of marital status, and confirms that a woman's Streedhan and self-acquired property belong solely to her.",
        },
        {
          lawName: "Protection of Women from Domestic Violence Act, 2005",
          sectionsOrProvisions: "Section 17 (Right to reside) & economic abuse provisions",
          verificationStatus: "Verified Core Statute",
          verificationNote:
            "Applies where a domestic relationship exists; confirm specific civil reliefs with a DLSA lawyer.",
          simpleExplanation:
            "Helps protect against withholding of Streedhan, forced eviction from a shared household, or financial coercion by family members.",
        },
      ],
      possibleRemedies: [
        "Seeking free legal review before signing any release/relinquishment deed or property waiver.",
        "Applying for partition, declaration, or recovery of Streedhan through civil/family legal channels.",
        "Using free mediation or Lok Adalat services through Legal Services Authorities where safe and appropriate.",
      ],
      whereToApproach: [
        "NALSA Free Legal Aid Helpline (15100) / District Legal Services Authority (DLSA)",
        "Tele-Law (tele-law.in) for early consultation with a panel advocate",
        "Women Helpline (181) if family pressure involves threats or abuse",
      ],
      practicalNextSteps: [
        "Do not sign any release deed, gift deed, or blank document under family pressure.",
        "Collect copies of property documents, tax receipts, or lists/receipts of Streedhan if safely accessible.",
        "Consult a free DLSA lawyer (15100) to confirm which personal law and state land rules apply to your family.",
      ],
      relatedRightsTopicId: "property-rights",
      recommendedResourceIds: ["nalsa-15100", "tele-law", "wh-181"],
      whyByResourceId: {
        "nalsa-15100": "Every woman in India qualifies for free legal advice and advocate representation regardless of income.",
        "tele-law": "Quick pre-litigation guidance from panel lawyers on property, inheritance, and documentation.",
        "wh-181": "Support and counselling if property disagreements escalate into domestic hostility or threats.",
      },
    };
  }

  if (primary === "Stalking or threats") {
    return {
      overview:
        "Repeated following, unwanted contact, monitoring, or threats to your safety or reputation are serious offences. Your physical safety and preserving evidence safely come first.",
      relevantLaws: [
        {
          lawName: "Bharatiya Nyaya Sanhita (BNS), 2023",
          sectionsOrProvisions: "Sections 78 (Stalking) & Criminal Intimidation provisions",
          verificationStatus: "Verified Core Statute",
          verificationNote:
            "BNS Section 78 covers both physical and online stalking; exact sections for criminal intimidation/threats should be confirmed with police or a DLSA advocate.",
          simpleExplanation:
            "Makes following a woman, attempting repeated personal contact despite clear disinterest, or monitoring her online activity a punishable crime.",
        },
        {
          lawName: "Zero FIR Safeguard (BNSS, 2023)",
          sectionsOrProvisions: "FIR registration at any police station regardless of jurisdiction",
          verificationStatus: "Verified Core Statute",
          verificationNote:
            "Police are required to register a cognizable offence without refusing on territorial grounds.",
          simpleExplanation:
            "You can approach any nearby police station to file a complaint—they cannot turn you away saying the incident occurred in another area.",
        },
      ],
      possibleRemedies: [
        "Immediate police dispatch via 112 or Police Women Helpline 1091.",
        "Filing a police complaint / Zero FIR with call logs, screenshots, or witness/CCTV details.",
        "Safety planning and shelter/counselling support via Women Helpline 181.",
      ],
      whereToApproach: [
        "Emergency Response (112) & Police Women Helpline (1091)",
        "Women Helpline (181) & nearest Sakhi One Stop Centre",
        "Cybercrime Portal (cybercrime.gov.in) if stalking happens online",
        "NALSA Free Legal Aid (15100)",
      ],
      practicalNextSteps: [
        "Move to a well-lit public place or trusted person's home if someone is following you; avoid confronting them directly.",
        "Call 112 or 1091 immediately if you feel physically threatened.",
        "Keep screenshots of unwanted calls/messages and note times, locations, or nearby CCTV cameras.",
      ],
      relatedRightsTopicId: "constitutional-rights",
      relatedDigitalTopicId: "online-harassment",
      recommendedResourceIds: ["erss-112", "police-1091", "wh-181", "nalsa-15100"],
      whyByResourceId: {
        "erss-112": "24x7 pan-India emergency response for immediate physical threats or active stalking.",
        "police-1091": "Dedicated police women helpline for street harassment and stalking incidents.",
        "wh-181": "Connects you to local Sakhi support and safety planning assistance.",
        "nalsa-15100": "Free legal guidance on filing complaints or seeking restraining/protection orders.",
      },
    };
  }

  if (primary === "Child-related concerns") {
    return {
      overview:
        "Children and teenagers under 18 have strong statutory protection against abuse, neglect, forced marriage, and unsafe custody disputes, with child welfare prioritised by courts.",
      relevantLaws: [
        {
          lawName: "Protection of Children from Sexual Offences (POCSO) Act, 2012 / Juvenile Justice Act, 2015",
          sectionsOrProvisions: "Child protection, safe reporting & Child Welfare Committee (CWC) mechanisms",
          verificationStatus: "Requires Legal Verification",
          verificationNote:
            "Exact Act and sections depend on whether the concern involves custody, neglect, child marriage, or abuse—confirm with CHILDLINE 1098 or a DLSA advocate.",
          simpleExplanation:
            "Provides child-friendly protection, emergency rescue, and mandatory support for anyone under 18 facing harm, neglect, or exploitation.",
        },
        {
          lawName: "Guardians and Wards / Custody & Maintenance Laws",
          sectionsOrProvisions: "Welfare of the child standard & PWDVA Section 21 (temporary custody)",
          verificationStatus: "Requires Legal Verification",
          verificationNote:
            "Personal laws and family court rules vary; a DLSA advocate can guide you on custody or maintenance petitions.",
          simpleExplanation:
            "Courts decide custody based on the child's best welfare, and mothers facing domestic abuse can also request temporary custody orders under the Domestic Violence Act.",
        },
      ],
      possibleRemedies: [
        "24x7 intervention and emergency protection via CHILDLINE 1098.",
        "Child custody, visitation, or child maintenance applications through Family Court or PWDVA.",
        "Free legal representation via NALSA / DLSA (15100).",
      ],
      whereToApproach: [
        "CHILDLINE India (1098) — 24x7 toll-free",
        "Emergency 112 & Women Helpline 181",
        "District Child Welfare Committee (CWC) & District Legal Services Authority (15100)",
      ],
      practicalNextSteps: [
        "If a child or teenager is in immediate danger or facing abuse/forced marriage, call 1098 or 112 immediately.",
        "Speak with a free DLSA lawyer (15100) for custody or child maintenance advice.",
      ],
      relatedRightsTopicId: "free-legal-aid",
      recommendedResourceIds: ["childline-1098", "wh-181", "nalsa-15100", "erss-112"],
      whyByResourceId: {
        "childline-1098": "Dedicated 24x7 emergency helpline for anyone under 18 needing protection or intervention.",
        "wh-181": "Supports mothers and families navigating custody, domestic safety, and Sakhi shelter services.",
        "nalsa-15100": "Free legal representation for child custody, guardianship, and maintenance matters.",
        "erss-112": "Immediate emergency dispatch if a child is at physical risk right now.",
      },
    };
  }

  if (primary === "Discrimination" || primary === "Marriage, divorce or maintenance") {
    const isDiscrimination = primary === "Discrimination";
    return {
      overview: isDiscrimination
        ? "India's Constitution prohibits gender discrimination, and workplace/maternity laws protect women against unfair dismissal or denial of maternity benefits."
        : "Whether you are considering separation, facing abandonment, or seeking monthly financial maintenance, Indian law provides free legal aid and structured family-court options.",
      relevantLaws: isDiscrimination
        ? [
            {
              lawName: "Constitution of India & Maternity Benefit (Amendment) Act, 2017",
              sectionsOrProvisions: "Articles 14 & 15; 26 weeks paid maternity leave in covered establishments",
              verificationStatus: "Verified Core Statute",
              verificationNote:
                "Maternity Benefit Act eligibility depends on establishment size (10+ workers) and tenure; confirm specific facts with an advocate or Labour Commissioner.",
              simpleExplanation:
                "Protects equal treatment and guards eligible women employees against dismissal or unfair demotion due to pregnancy or maternity.",
            },
            {
              lawName: "Code on Wages / Equal Remuneration Principles",
              sectionsOrProvisions: "Equal pay for equal work — requires verification for sector-specific rules",
              verificationStatus: "Requires Legal Verification",
              verificationNote:
                "Specific labour forum remedies depend on your employment type (private, public, contract); confirm with DLSA.",
              simpleExplanation:
                "Prohibits paying women less than men for the same work or discriminating in recruitment and promotions on grounds of gender.",
            },
          ]
        : [
            {
              lawName: "Bharatiya Nagarik Suraksha Sanhita (BNSS), 2023 & Personal Marriage Laws",
              sectionsOrProvisions: "BNSS Section 144 (Maintenance); marriage/divorce remedies vary by personal law",
              verificationStatus: "Requires Legal Verification",
              verificationNote:
                "Divorce grounds and procedures depend on the law under which the marriage was registered (Hindu, Muslim, Christian, Special Marriage Act, etc.) and should be verified with a family lawyer or DLSA.",
              simpleExplanation:
                "Allows a wife unable to maintain herself to seek monthly financial maintenance even without filing for divorce, alongside structured mediation or divorce options.",
            },
          ],
      possibleRemedies: isDiscrimination
        ? [
            "Requesting written reasons from HR or approaching the Labour Commissioner / State Women's Commission.",
            "Seeking free pre-litigation guidance through NALSA (15100) or Tele-Law.",
          ]
        : [
            "Applying for monthly maintenance for yourself and dependent children.",
            "Exploring Family Court mediation or free legal representation through DLSA (15100).",
            "Seeking Domestic Violence Act protection if abuse or Streedhan withholding is also present.",
          ],
      whereToApproach: [
        "NALSA Free Legal Aid Helpline (15100) & District Legal Services Authority (DLSA)",
        "Tele-Law (tele-law.in)",
        "Women Helpline (181) & National / State Commission for Women",
      ],
      practicalNextSteps: [
        "Gather key records safely (appointment letters, pay slips, marriage certificate, or written HR emails).",
        "Call NALSA (15100) for a free confidential legal consultation tailored to your exact facts.",
      ],
      relatedRightsTopicId: isDiscrimination ? "workplace-posh" : "domestic-violence",
      recommendedResourceIds: ["nalsa-15100", "tele-law", "wh-181", "ncw-helpline"],
      whyByResourceId: {
        "nalsa-15100": "Provides free legal aid and advocate support for every woman in India regardless of income.",
        "tele-law": "Connects you with panel lawyers to understand documentation and procedural steps.",
        "wh-181": "Offers supportive guidance and connects you to local women's support centres.",
        "ncw-helpline": "Handles women's rights grievances and coordinates with relevant state authorities.",
      },
    };
  }

  // Fallback for "Other legal or personal concerns"
  return {
    overview:
      "Even when a situation feels complicated or hard to label, you can speak confidentially with trained counsellors and free legal aid advocates to understand your options safely.",
    relevantLaws: [
      {
        lawName: "Legal Services Authorities Act, 1987",
        sectionsOrProvisions: "Section 12(c) (Free legal services for every woman in India)",
        verificationStatus: "Verified Core Statute",
        verificationNote:
          "Verified statutory entitlement; exact laws applying to your specific situation require legal review once more details are shared with an advocate.",
        simpleExplanation:
          "Guarantees every woman in India free legal advice, drafting support, and representation through District Legal Services Authorities without any income limit.",
      },
      {
        lawName: "Subject-Specific Laws (To Be Confirmed With Legal Counsel)",
        sectionsOrProvisions: "Requires Legal Verification",
        verificationStatus: "Requires Legal Verification",
        verificationNote:
          "Because your description covers a broad or unique situation, specific statutory sections should be verified directly with a qualified lawyer or DLSA panel advocate.",
        simpleExplanation:
          "A panel lawyer can listen to your facts confidentially and tell you which exact civil, family, labour, or criminal protections apply.",
      },
    ],
    possibleRemedies: [
      "Speaking confidentially with a free DLSA lawyer (15100) or Tele-Law advocate before taking formal action.",
      "Reaching out to 181 (Women Helpline) or Tele-MANAS (14416) / iCall for emotional and practical support.",
    ],
    whereToApproach: [
      "NALSA Free Legal Aid (15100)",
      "Women Helpline (181) & Tele-MANAS (14416)",
      "Tele-Law (tele-law.in)",
    ],
    practicalNextSteps: [
      "Share a little more context using the follow-up questions above or speak directly with 15100 / 181.",
      "Keep any relevant letters, messages, or documents in a safe place.",
    ],
    relatedRightsTopicId: "free-legal-aid",
    recommendedResourceIds: ["wh-181", "nalsa-15100", "tele-manas", "ngo-icall"],
    whyByResourceId: {
      "wh-181": "Confidential 24x7 women's helpline to talk through any concern and find local assistance.",
      "nalsa-15100": "Free legal consultation with an advocate to clarify which Indian laws apply to your issue.",
      "tele-manas": "Free 24x7 multilingual mental health and emotional crisis counselling.",
      "ngo-icall": "Confidential telephone and email counselling by TISS.",
    },
  };
}

export function analyzeProblemRuleBased(
  description: string,
  location?: string
): ProblemAnalysisResult {
  const cleanText = description.trim();
  const scores: CategoryScore[] = CATEGORY_PATTERNS.map(({ category, keywords, weight = 1 }) => {
    const hits = keywords.reduce((acc, regex) => (regex.test(cleanText) ? acc + weight : acc), 0);
    return { category, score: hits };
  }).sort((a, b) => b.score - a.score);

  const nonZero = scores.filter((s) => s.score > 0);
  const primaryCategory: ProblemConcernCategory =
    nonZero.length > 0 ? nonZero[0].category : "Other legal or personal concerns";

  const secondaryConcerns = nonZero
    .slice(1, 3)
    .map((s) => s.category)
    .filter((c) => c !== primaryCategory);

  // Add subtle cross-concern nuance for domestic money harassment
  if (
    primaryCategory === "Dowry harassment" &&
    !secondaryConcerns.includes("Domestic violence or family abuse")
  ) {
    secondaryConcerns.unshift("Domestic violence or family abuse");
  }
  if (
    primaryCategory === "Domestic violence or family abuse" &&
    /\b(money|cash|dowry|gold|jewel|streedhan|stridhan)\b/i.test(cleanText) &&
    !secondaryConcerns.includes("Dowry harassment")
  ) {
    secondaryConcerns.unshift("Dowry harassment");
  }

  const danger = detectDanger(cleanText);
  const domainData = getLawsAndStepsForCategory(primaryCategory, secondaryConcerns, cleanText);

  const followUpQuestions: string[] = [];
  if (cleanText.length < 75) {
    followUpQuestions.push(
      "Could you share a little more about who is involved (for example, family member, employer, or stranger) and whether this has happened repeatedly?"
    );
  }
  if (
    (primaryCategory === "Dowry harassment" ||
      primaryCategory === "Domestic violence or family abuse") &&
    !/\b(physical|hit|beat|kick|slap)\b/i.test(cleanText)
  ) {
    followUpQuestions.push(
      "Are you currently in a safe place to stay tonight, or do you need temporary shelter / Sakhi One Stop Centre support?"
    );
  }
  if (primaryCategory === "Workplace sexual harassment") {
    followUpQuestions.push(
      "Does your organisation have 10 or more employees (which requires an Internal Committee), or is the concern with a smaller workplace or the employer directly?"
    );
  }
  if (primaryCategory === "Cybercrime or online harassment" && !/\b(upi|money|bank|paid)\b/i.test(cleanText)) {
    followUpQuestions.push(
      "Have any financial transactions occurred yet, and do you still have screenshots or profile URLs saved?"
    );
  }

  const plainExplanationMap: Record<ProblemConcernCategory, string> = {
    "Dowry harassment":
      "What you are describing sounds like ongoing harassment for money by your spouse or in-laws, paired with fear about your safety at home. In India, persistent financial demands and intimidation in marriage are recognised as serious forms of domestic abuse and dowry harassment—not something you are expected to tolerate.",
    "Domestic violence or family abuse":
      "What you are experiencing may involve domestic abuse—which includes not only physical violence, but also emotional fear, verbal intimidation, threats, or controlling money. Feeling afraid to return home is an important sign to prioritise your safety and explore protective support.",
    "Workplace sexual harassment":
      "Unwanted personal messages, advances, or pressure linked to your job appraisal can constitute workplace sexual harassment and retaliation. You have the right to a safe, respectful workplace without risking your career.",
    "Cybercrime or online harassment":
      "Using your photos without consent, impersonating you, or threatening to share edited images for money is online harassment and extortion. You are not at fault, and paying demands rarely stops threats.",
    "Stalking or threats":
      "Repeatedly following, watching, or intimidating you—whether in person or through calls and messages—is stalking and threatens your right to move and live safely.",
    "Property, inheritance or Streedhan":
      "Pressure to give up family property rights or withholding your personal wedding gifts and assets (Streedhan) may violate your statutory property rights.",
    "Marriage, divorce or maintenance":
      "Navigating separation, abandonment, or financial support in marriage can feel overwhelming, and Indian law gives women clear paths to claim maintenance and free legal guidance.",
    "Child-related concerns":
      "Concerns affecting a minor's safety, care, or custody are treated with priority in Indian law, with child safety and welfare placed first.",
    "Financial fraud or exploitation":
      "Deceptive calls, unauthorised UPI/bank debits, or coerced loans are forms of financial fraud or exploitation where quick reporting helps protect your accounts.",
    "Senior citizen abuse":
      "Refusing care after taking property signatures or mistreating an older woman at home may constitute senior citizen neglect or financial exploitation.",
    Discrimination:
      "Being treated unfairly, denied maternity protection, or paid unequally because of gender or pregnancy may violate equality and labour protections.",
    "Other legal or personal concerns":
      "Thank you for sharing what you are going through. Even if your concern spans multiple areas or feels hard to name right now, confidential guidance and free legal advice are available.",
  };

  const telanganaMatched = isTelanganaLocation(location);
  const locationNote = location?.trim()
    ? telanganaMatched
      ? `Tailored with pan-India verified helplines plus Telangana State Commission for Women (TGSCW) details for "${location.trim()}".`
      : `Showing verified pan-India helplines and statutory services relevant to "${location.trim()}". Call 181 or 15100 to be connected directly to your local district Sakhi One Stop Centre or District Legal Services Authority.`
    : "Showing verified pan-India helplines and portals. You can optionally enter your State or City below if you would like state-specific guidance (for example, Telangana / Hyderabad).";

  return {
    concern: {
      primaryCategory,
      secondaryConcerns: secondaryConcerns.slice(0, 3),
      immediateDanger: danger.immediateDanger,
      dangerAssessment: danger.reason,
      plainExplanation: plainExplanationMap[primaryCategory],
      followUpQuestions: followUpQuestions.slice(0, 3),
    },
    safetyGuidance: buildSafetyGuidance(danger.immediateDanger),
    legalOptions: {
      overview: domainData.overview,
      relevantLaws: domainData.relevantLaws,
      possibleRemedies: domainData.possibleRemedies,
      whereToApproach: domainData.whereToApproach,
      practicalNextSteps: domainData.practicalNextSteps,
      disclaimer:
        "Important Note: This summary provides general legal information for awareness—not formal legal advice or a final legal conclusion. Specific laws and sections depend on exact facts and dates and should be confirmed with a qualified lawyer or a free District Legal Services Authority (DLSA) advocate.",
      relatedRightsTopicId: domainData.relatedRightsTopicId,
      relatedDigitalTopicId: domainData.relatedDigitalTopicId,
      suggestConsentClarity: domainData.suggestConsentClarity,
    },
    support: {
      locationNote,
      recommendedResourceIds: domainData.recommendedResourceIds,
      whyByResourceId: domainData.whyByResourceId,
      includeTelanganaScw: telanganaMatched,
      telanganaScwReason: telanganaMatched
        ? "Statutory state commission for women in Telangana assisting with domestic violence, dowry harassment, and workplace complaints."
        : undefined,
    },
  };
}
