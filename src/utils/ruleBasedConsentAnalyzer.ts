import {
  ConsentAnalysisResult,
  PermissionVerdict,
  StandalonePermissionResult,
} from "../types/hersaathi";

function splitSentences(text: string): string[] {
  return text
    .split(/(?<=[.!?])\s+|\n+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
}

function findMatchingSentences(sentences: string[], patterns: RegExp[]): string[] {
  return sentences.filter((s) => patterns.some((rx) => rx.test(s)));
}

interface DataMatchRule {
  label: string;
  regex: RegExp;
  permissionName?: string;
}

const DATA_RULES: DataMatchRule[] = [
  { label: "Contacts / phonebook", regex: /\b(contacts?|phonebook|address\s*book)\b/i, permissionName: "Contacts / Phonebook" },
  { label: "SMS / text messages", regex: /\b(sms|text\s*messages?|inbox)\b/i, permissionName: "SMS / Text Messages" },
  { label: "Call logs / call history", regex: /\b(call\s*logs?|call\s*history)\b/i, permissionName: "Call Logs" },
  { label: "Background or continuous GPS location", regex: /\b(background\s*(gps\s*)?location|continuous\s*location|always\s*location|remain\s*active.*location|track(ing)?\s*location)\b/i, permissionName: "Background Location (Always)" },
  { label: "Precise or approximate GPS location", regex: /\b(gps|location|coordinates?|geolocation)\b/i, permissionName: "Precise GPS Location" },
  { label: "Camera / selfies / photos", regex: /\b(camera|selfie|photos?|images?|gallery)\b/i, permissionName: "Camera / Photos" },
  { label: "Microphone / audio recordings", regex: /\b(microphone|audio|voice\s*recording)\b/i, permissionName: "Microphone" },
  { label: "Installed apps list", regex: /\b(installed\s*apps?|applications?\s*list)\b/i, permissionName: "Installed Apps List" },
  { label: "Device identifiers (IMEI, IP address, device ID)", regex: /\b(imei|ip\s*address|device\s*id|device\s*identifiers?|usage\s*patterns?)\b/i },
  { label: "Identity / contact details (name, email, phone, employee ID, age)", regex: /\b(email|name|age|phone\s*number|employee\s*id|aadhaar|pan\b)\b/i },
  { label: "Health, menstrual cycle, or symptom logs", regex: /\b(menstrual|cycle|symptom|mood|health\s*(data|logs?))\b/i, permissionName: "Health & Cycle Logs" },
  { label: "Financial, bank, or credit records", regex: /\b(bank|upi|creditworthiness|loan|financial|income|salary)\b/i },
];

const PURPOSE_RULES: { label: string; regex: RegExp }[] = [
  { label: "Core service delivery (predictions, attendance, or account access)", regex: /\b(provide|predictions?|reminders?|attendance|clock-in|clock-out|delivery|verify|verification)\b/i },
  { label: "Credit scoring, lending, or debt recovery", regex: /\b(creditworthiness|loan|debt\s*recovery|collection|repayment)\b/i },
  { label: "Fraud prevention and security", regex: /\b(fraud\s*prevention|security|authenticate)\b/i },
  { label: "Marketing, promotions, or targeted advertising", regex: /\b(marketing|advertising|ads\b|promotional|offers?|relevant\s*health\s*products)\b/i },
  { label: "Analytics, usage profiling, or external research", regex: /\b(analytics|research|usage\s*patterns?|insights?)\b/i },
];

function evaluateSinglePermission(
  permission: string,
  appPurpose: string
): { verdict: "Necessary" | "Optional" | "Red Flag"; reason: string; tip: string } {
  const perm = permission.toLowerCase();
  const purpose = appPurpose.toLowerCase();

  const isUtility = /(calculator|torch|flashlight|notes|calendar|clock|wallpapers?|utility)/.test(purpose);
  const isLoan = /(loan|credit|lending|finance)/.test(purpose);
  const isDeliveryOrCab = /(delivery|food|grocery|cab|ride|transport|navigation|maps)/.test(purpose);
  const isHealth = /(health|period|menstrual|cycle|wellness|fitness)/.test(purpose);
  const isBanking = /(bank|upi|payment|wallet)/.test(purpose);
  const isWorkplace = /(workplace|hr|attendance|employee|shift)/.test(purpose);
  const isSocialOrPhoto = /(social|messaging|chat|photo|collage|camera|video)/.test(purpose);

  if (perm.includes("contact") || perm.includes("phonebook")) {
    if (isSocialOrPhoto && /(messaging|chat|social)/.test(purpose)) {
      return {
        verdict: "Optional",
        reason: "Messaging apps may ask for contacts to help find friends, though you can still use them without uploading your full phonebook.",
        tip: "Deny Contacts access unless you specifically want friend-discovery.",
      };
    }
    return {
      verdict: "Red Flag",
      reason: isLoan
        ? "Lending apps do not need your friends' and family members' phone numbers to assess eligibility; contact scraping is a major harassment risk."
        : `An app focused on "${appPurpose || "general services"}" does not need access to your entire personal address book.`,
      tip: "Deny Contacts permission in your phone settings.",
    };
  }

  if (perm.includes("sms") || perm.includes("text message") || perm.includes("call log")) {
    return {
      verdict: "Red Flag",
      reason:
        "Full SMS inbox or call-log access exposes private conversations, bank alerts, and OTPs far beyond what a typical service requires.",
      tip: "Deny SMS and Call Logs permissions; enter OTPs manually when needed.",
    };
  }

  if (perm.includes("installed apps")) {
    return {
      verdict: "Red Flag",
      reason:
        "Reading every app installed on your phone reveals personal health, banking, and lifestyle habits unrelated to the stated purpose.",
      tip: "Avoid apps that require an inventory of your installed applications.",
    };
  }

  if (perm.includes("background location") || perm.includes("always")) {
    if (isDeliveryOrCab && /(cab|ride|navigation)/.test(purpose)) {
      return {
        verdict: "Optional",
        reason: "Live ride navigation can use background location during an active trip, but does not need 24x7 tracking when idle.",
        tip: "Switch location access to 'Only while using the app'.",
      };
    }
    return {
      verdict: "Red Flag",
      reason: `Continuous background GPS tracking is excessive for "${appPurpose || "this service"}" and creates personal safety risks.`,
      tip: "Never grant 'Always allow' location; choose 'Only while using the app' or deny.",
    };
  }

  if (perm.includes("location") || perm.includes("gps")) {
    if (isUtility || isHealth) {
      return {
        verdict: "Red Flag",
        reason: `A ${appPurpose || "utility/health"} tool works locally without tracking your physical location.`,
        tip: "Deny location access.",
      };
    }
    if (isDeliveryOrCab || isWorkplace) {
      return {
        verdict: "Optional",
        reason: "Location may be helpful during checkout, delivery pinpointing, or on-site shift check-in.",
        tip: "Allow only while using the app, or type your address manually.",
      };
    }
    return {
      verdict: "Optional",
      reason: "Location is rarely essential unless the core feature depends on nearby maps or delivery.",
      tip: "Allow only while using the app or deny if manual entry is available.",
    };
  }

  if (perm.includes("camera") || perm.includes("photo") || perm.includes("media")) {
    if (isUtility) {
      return {
        verdict: "Red Flag",
        reason: `A basic ${appPurpose} does not require camera or personal photo gallery access.`,
        tip: "Deny camera and photo library access.",
      };
    }
    if (isWorkplace || isLoan || isBanking || isSocialOrPhoto) {
      return {
        verdict: "Optional",
        reason: "Camera or selected-photo access can be needed for KYC selfies, QR scanning, or uploading an image.",
        tip: "Choose 'Ask every time' or 'Selected photos only' rather than full gallery access.",
      };
    }
    return {
      verdict: "Optional",
      reason: "Only necessary if you actively choose to take or upload a photo inside the app.",
      tip: "Grant 'Only while using the app' or select individual photos.",
    };
  }

  if (perm.includes("microphone")) {
    if (isSocialOrPhoto && /(chat|messaging|video|social)/.test(purpose)) {
      return {
        verdict: "Optional",
        reason: "Only needed if you place voice calls or record voice notes inside the app.",
        tip: "Keep Microphone set to 'Ask every time' or 'While using the app'.",
      };
    }
    return {
      verdict: "Red Flag",
      reason: `Microphone access is unrelated to "${appPurpose || "this app's core function"}".`,
      tip: "Deny Microphone permission.",
    };
  }

  if (perm.includes("notification")) {
    return {
      verdict: "Optional",
      reason: "Notifications can deliver reminders or order alerts, though the app still works without them.",
      tip: "Allow only if alerts are useful to you; disable promotional notifications.",
    };
  }

  if (perm.includes("health") || perm.includes("cycle")) {
    if (isHealth) {
      return {
        verdict: "Necessary",
        reason: "Cycle and symptom entries you type in are needed to generate predictions.",
        tip: "Check whether the app shares health insights with ad partners before logging sensitive notes.",
      };
    }
    return {
      verdict: "Red Flag",
      reason: `Health and cycle logs are sensitive data unrelated to "${appPurpose || "this app"}".`,
      tip: "Do not enter health details in non-health apps.",
    };
  }

  return {
    verdict: "Optional",
    reason: `Verify whether "${permission}" is genuinely required for "${appPurpose || "the stated feature"}" before allowing it.`,
    tip: "Prefer 'Ask every time' or deny if the app still functions without it.",
  };
}

export function analyzePrivacyNoticeRuleBased(
  noticeText: string,
  appPurpose?: string
): ConsentAnalysisResult {
  const sentences = splitSentences(noticeText);
  const effectivePurpose =
    appPurpose && appPurpose.trim().length > 0 ? appPurpose.trim() : "General digital app / service";

  // 1. Personal Data Collection
  const matchedDataRules = DATA_RULES.filter((rule) => rule.regex.test(noticeText));
  const whatPoints =
    matchedDataRules.length > 0
      ? matchedDataRules.map((r) => `Mentions collecting or accessing: ${r.label}.`)
      : [
          "No standard personal-data keywords (such as contacts, SMS, location, or email) were explicitly matched in the text.",
        ];

  // 2. Purpose
  const matchedPurposes = PURPOSE_RULES.filter((r) => r.regex.test(noticeText));
  const whyPoints =
    matchedPurposes.length > 0
      ? matchedPurposes.map((p) => `Stated purpose detected: ${p.label}.`)
      : [
          "No explicit purpose clause (such as service delivery, analytics, or verification) was detected in the pasted excerpt.",
        ];

  // 3. How Used
  const usageSentences = findMatchingSentences(sentences, [
    /\b(collect|use|used|process|store|stored|encrypted|analyze|profile|track|display|show|assess|outreach|verify)\b/i,
  ]).slice(0, 4);
  const howPoints =
    usageSentences.length > 0
      ? usageSentences.map((s) => `Notice states: "${s}"`)
      : ["The excerpt does not explain step-by-step how collected data is processed or stored."];

  // 4. Third-party sharing
  const noSellOrShare = /\b(never\s+sell|do\s+not\s+sell|do\s+not\s+share|not\s+shared)\b/i.test(
    noticeText
  );
  const sharingMentions = findMatchingSentences(sentences, [
    /\b(share|shared|sharing|third[\s-]*part(y|ies)|partners?|affiliates?|vendors?|agencies|nbfc|advertising\s*networks?|research\s*partners?|cloud\s*hosting|accessible\s*to|abroad|overseas)\b/i,
  ]);

  const isSharedSummary = noSellOrShare
    ? "The text mentions limits on selling or sharing data, though exact exceptions should be checked."
    : sharingMentions.length > 0
      ? "Yes — the notice indicates data is shared or made accessible to external parties."
      : "Unclear — the excerpt does not explicitly state whether data is shared with third parties.";

  const sharingPoints: string[] = [];
  if (sharingMentions.length > 0) {
    sharingMentions.slice(0, 3).forEach((s) => sharingPoints.push(`Sharing clause: "${s}"`));
  }
  if (/\b(abroad|overseas|outside\s+india|international)\b/i.test(noticeText)) {
    sharingPoints.push("Mentions cross-border or overseas transfer of data.");
  }
  if (/\b(partners?|affiliates?|vendors?|networks?)\b/i.test(noticeText)) {
    sharingPoints.push(
      "Uses broad category labels (like 'partners', 'affiliates', or 'vendors') without naming specific companies."
    );
  }
  if (sharingPoints.length === 0) {
    sharingPoints.push("No explicit third-party recipient list was found in this excerpt.");
  }

  // 5. Retention, Deletion & Withdrawal of Consent
  const mentionsRetention =
    /\b(retain|retained|retention|indefinite|days?|months?|years?|archive|archives)\b/i.test(
      noticeText
    );
  const mentionsIndefinite = /\b(indefinite|forever|perpetual)\b/i.test(noticeText);
  const mentionsDeletion = /\b(delete|deletion|erase|erasure|remove|export)\b/i.test(noticeText);
  const mentionsWithdrawal =
    /\b(withdraw|withdrawal|opt[\s-]*out|revoke|unsubscribe|turn\s+off)\b/i.test(noticeText);
  const mentionsIrrevocable = /\b(irrevocable|cannot\s+withdraw|future\s+policy\s+updates)\b/i.test(
    noticeText
  );
  const mentionsGrievance =
    /\b(grievance|data\s*protection\s*officer|dpo|privacy\s*officer|contact\s*(hr|support))\b/i.test(
      noticeText
    );

  const choicePoints: string[] = [];
  if (mentionsDeletion) {
    choicePoints.push("Mentions deletion or data export options (check whether backups remain).");
  } else {
    choicePoints.push("No clear deletion or data-erasure request process is mentioned.");
  }
  if (mentionsWithdrawal && !mentionsIrrevocable) {
    choicePoints.push("Mentions consent withdrawal or opt-out options.");
  } else if (mentionsIrrevocable) {
    choicePoints.push(
      "Warning: Text includes 'irrevocable consent' or automatic agreement to future updates."
    );
  } else {
    choicePoints.push("No clear way to withdraw consent or opt out of non-essential uses is stated.");
  }
  if (mentionsRetention) {
    choicePoints.push(
      mentionsIndefinite
        ? "States an indefinite retention period rather than a fixed deletion timeline."
        : "Includes a retention or archive duration reference."
    );
  }

  const userChoicesSummary =
    mentionsDeletion || (mentionsWithdrawal && !mentionsIrrevocable)
      ? "Some user control terms were detected, though limits or conditions may apply."
      : "Limited or unclear user choices—deletion or easy consent withdrawal is missing or restricted.";

  // 6. Unclear or Missing Information
  const missingPoints: string[] = [];
  if (!mentionsRetention || mentionsIndefinite) {
    missingPoints.push(
      mentionsIndefinite
        ? "Retention timeline is indefinite—does not specify when personal data will be deleted."
        : "Data retention duration is missing (how long records are stored)."
    );
  }
  if (!mentionsDeletion) {
    missingPoints.push("Account and personal data deletion instructions are missing.");
  }
  if (!mentionsWithdrawal || mentionsIrrevocable) {
    missingPoints.push(
      mentionsIrrevocable
        ? "Consent withdrawal is restricted or marked 'irrevocable'."
        : "Clear instructions to withdraw consent or opt out of marketing/analytics are missing."
    );
  }
  if (!mentionsGrievance) {
    missingPoints.push("No named Grievance Officer or Data Protection Officer contact is shown.");
  }
  if (/\b(partners?|affiliates?|vendors?|networks?)\b/i.test(noticeText)) {
    missingPoints.push("Specific names of third-party partners or advertising networks are omitted.");
  }
  if (missingPoints.length === 0) {
    missingPoints.push(
      "Basic retention, deletion, and contact keywords appear present; read the full policy for exact timelines."
    );
  }

  // Embedded Permission vs Purpose Checks
  const rawPermissions = Array.from(
    new Set(
      matchedDataRules
        .map((r) => r.permissionName)
        .filter((p): p is string => Boolean(p))
    )
  );
  const detectedPermissions = rawPermissions.includes("Background Location (Always)")
    ? rawPermissions.filter((p) => p !== "Precise GPS Location")
    : rawPermissions;

  const permissionChecks: PermissionVerdict[] = detectedPermissions.map((perm) => {
    const evalResult = evaluateSinglePermission(perm, effectivePurpose);
    return {
      permission: perm,
      verdict: evalResult.verdict,
      reason: evalResult.reason,
      actionTip: evalResult.tip,
    };
  });

  const redFlagCount = permissionChecks.filter((p) => p.verdict === "Red Flag").length;
  const summary = `Rule-based scan found ${matchedDataRules.length} data-collection category match(es), ${sharingMentions.length > 0 ? "third-party sharing language" : "unclear sharing details"}, and ${missingPoints.length} potential transparency gap(s)${redFlagCount > 0 ? `—including ${redFlagCount} permission red flag(s) for "${effectivePurpose}"` : ""}.`;

  return {
    summary,
    whatCollected: {
      summary:
        matchedDataRules.length > 0
          ? `Detected ${matchedDataRules.length} personal data category mention(s) in the text.`
          : "No standard personal-data categories were explicitly detected.",
      points: whatPoints,
    },
    whyCollected: {
      summary:
        matchedPurposes.length > 0
          ? `Detected ${matchedPurposes.length} stated purpose pattern(s).`
          : "No explicit purpose phrasing was matched in this text.",
      points: whyPoints,
    },
    howUsed: {
      summary:
        usageSentences.length > 0
          ? "Extracted key processing statements describing how data is handled."
          : "Processing details are sparse in the pasted text.",
      points: howPoints,
    },
    isShared: {
      summary: isSharedSummary,
      points: sharingPoints,
    },
    userChoices: {
      summary: userChoicesSummary,
      points: choicePoints,
    },
    unclearOrMissing: {
      summary: `Flagged ${missingPoints.length} unclear or missing disclosure item(s).`,
      points: missingPoints,
    },
    permissionChecks,
    indiaContextNote:
      "Rule-based educational reminder: India's Digital Personal Data Protection (DPDP) Act, 2023 requires clear, itemised consent notices, purpose limitation, easy withdrawal of consent, and a Grievance Officer contact. This preview was produced locally using deterministic keyword & rule matching—not by AI.",
  };
}

export function evaluatePermissionsRuleBased(
  appPurpose: string,
  permissions: string[]
): StandalonePermissionResult {
  const checks = permissions.map((perm) => {
    const res = evaluateSinglePermission(perm, appPurpose);
    return {
      permission: perm,
      verdict: res.verdict,
      explanation: res.reason,
      recommendation: res.tip,
    };
  });

  const redFlags = checks.filter((c) => c.verdict === "Red Flag").length;
  const optional = checks.filter((c) => c.verdict === "Optional").length;
  const necessary = checks.filter((c) => c.verdict === "Necessary").length;

  return {
    overallAssessment: `Rule-based comparison for "${appPurpose}": ${redFlags} Red Flag(s), ${optional} Optional/Situational, and ${necessary} Necessary permission(s). Review Red Flag items carefully before tapping Allow.`,
    checks,
  };
}
