import { ConsentAnalysisResult, StandalonePermissionResult } from "../types/hersaathi";

export interface ConsentSample {
  id: string;
  label: string;
  appPurpose: string;
  permissions: string[];
  noticeText: string;
}

export const CONSENT_SAMPLES: ConsentSample[] = [
  {
    id: "loan-app",
    label: "Instant Loan App Notice",
    appPurpose: "Personal micro-loan application",
    permissions: ["Contacts", "SMS & Call Logs", "Precise Location", "Camera & Photos"],
    noticeText:
      "By tapping Accept & Continue, you grant QuickRupee Finance and its partner agencies continuous access to your device phonebook contacts, SMS inbox, call logs, installed applications list, device IMEI, and background GPS location for creditworthiness assessment, fraud prevention, marketing offers, and debt recovery outreach. Your data may be shared with third-party NBFC partners, analytics vendors, and collection affiliates across India and abroad. Data is retained for an indefinite period unless prohibited by law. Continued usage constitutes irrevocable consent to all future policy updates.",
  },
  {
    id: "wellness-app",
    label: "Period & Health Tracker Policy",
    appPurpose: "Menstrual cycle & daily wellness tracking",
    permissions: ["Health & Cycle Logs", "Notifications", "Location (Approximate)"],
    noticeText:
      "HerCare Cycle Tracker collects your email address, age, menstrual dates, mood notes, and symptom entries to provide cycle predictions and reminders. We also automatically collect device identifiers, IP address, and usage patterns. Information is stored on encrypted cloud servers. Anonymised and aggregated insights may be shared with research partners and advertising networks to show relevant health products. You can export your diary or request account deletion by emailing support, though backup copies may remain in archives for up to 180 days.",
  },
  {
    id: "workplace-app",
    label: "Workplace Attendance & HR App",
    appPurpose: "Employee shift check-in and leave management",
    permissions: ["Precise Location", "Camera", "Storage / Files"],
    noticeText:
      "WorkPulse HR collects your employee ID, selfie check-in photo, and GPS coordinates during shift clock-in and clock-out to verify workplace attendance. Location tracking may remain active during scheduled work hours if field-duty mode is enabled by your employer. Data is accessible to your employer's HR administrator and our cloud hosting provider. Employees may contact their HR department regarding corrections; withdrawal of mandatory attendance permissions may affect mark-in functionality.",
  },
];

export const COMMON_APP_PURPOSES = [
  "Calculator / Torch / Utility",
  "Food or Grocery Delivery",
  "Menstrual Cycle & Health Tracker",
  "Banking / UPI Payments",
  "Instant Loan / Credit App",
  "Online Shopping / Fashion",
  "Social Media / Messaging",
  "Cab / Ride Booking",
];

export const COMMON_PERMISSIONS = [
  "Precise GPS Location",
  "Background Location (Always)",
  "Contacts / Phonebook",
  "SMS / Text Messages",
  "Call Logs",
  "Camera",
  "Microphone",
  "Photos & Media Files",
  "Installed Apps List",
  "Notifications",
];

/**
 * Static reference previews used ONLY when GEMINI_API_KEY is not configured
 * (explicitly labeled as Demo Mode — never represented as live AI output).
 */
export const DEMO_SAMPLE_ANALYSES: Record<string, ConsentAnalysisResult> = {
  "loan-app": {
    summary:
      "This sample notice asks for continuous access to your contacts, SMS messages, call logs, installed apps, and background GPS location, and states your consent is irrevocable.",
    whatCollected: {
      summary: "Broad personal and phone activity data beyond basic KYC.",
      points: [
        "Entire phonebook contacts list",
        "SMS inbox and call logs",
        "Installed apps list, device IMEI, and continuous background GPS location",
      ],
    },
    whyCollected: {
      summary: "Stated for credit checks, fraud prevention, marketing, and debt recovery.",
      points: [
        "Creditworthiness assessment",
        "Promotional marketing offers",
        "Debt recovery outreach using collected data",
      ],
    },
    howUsed: {
      summary: "Used internally and shared externally, including for recovery outreach.",
      points: [
        "Profiling financial and social behaviour",
        "Contacting individuals or sending marketing communications",
      ],
    },
    isShared: {
      summary: "Yes — shared widely across partner networks in India and abroad.",
      points: [
        "Third-party NBFC partners",
        "Analytics vendors and external collection affiliates",
      ],
    },
    userChoices: {
      summary: "Very limited user control described in the text.",
      points: [
        "Claims continued use equals 'irrevocable consent' to future changes",
        "No simple opt-out or withdrawal mechanism is explained",
      ],
    },
    unclearOrMissing: {
      summary: "Critical retention, security, and grievance details are missing.",
      points: [
        "Indefinite data retention period without clear deletion timelines",
        "No named Data Protection Officer or Grievance Officer contact",
        "No clarity on which overseas countries receive data",
      ],
    },
    permissionChecks: [
      {
        permission: "Contacts / Phonebook",
        verdict: "Red Flag",
        reason:
          "A legitimate loan app verifies your identity via KYC—it does not need access to your family and friends' phone numbers.",
        actionTip: "Deny Contacts access; avoid apps that force contact scraping.",
      },
      {
        permission: "SMS & Call Logs",
        verdict: "Red Flag",
        reason:
          "Full inbox and call history access exposes private messages, OTPs, and personal conversations.",
        actionTip: "Deny SMS and Call Log permissions.",
      },
      {
        permission: "Background GPS Location",
        verdict: "Red Flag",
        reason:
          "Continuous 24x7 tracking is unnecessary for processing a loan application.",
        actionTip: "Restrict location to 'While using the app' or deny it.",
      },
    ],
    indiaContextNote:
      "Under India's DPDP Act, 2023 and RBI Digital Lending Guidelines, consent should be free, specific, and revocable—and regulated lenders are barred from accessing phonebook contacts or call logs.",
  },
  "wellness-app": {
    summary:
      "This sample health app collects sensitive menstrual cycle and symptom logs alongside device tracking data, and shares anonymised insights with advertising networks.",
    whatCollected: {
      summary: "Account details, intimate health logs, and technical device identifiers.",
      points: [
        "Email address and age",
        "Menstrual dates, symptom entries, and mood notes",
        "Device IDs, IP address, and usage patterns",
      ],
    },
    whyCollected: {
      summary: "To generate cycle predictions, reminders, research insights, and targeted ads.",
      points: [
        "Core cycle tracking and reminders",
        "Sharing anonymised trends with research and ad partners",
      ],
    },
    howUsed: {
      summary: "Stored in encrypted cloud servers for predictions and product recommendations.",
      points: [
        "Calculating cycle forecasts",
        "Showing relevant health product ads",
      ],
    },
    isShared: {
      summary: "Yes — aggregated/anonymised data is shared with researchers and ad networks.",
      points: [
        "Research partners",
        "Advertising networks",
      ],
    },
    userChoices: {
      summary: "Provides export and email-based deletion options.",
      points: [
        "Users can export diary entries",
        "Account deletion can be requested via support email",
      ],
    },
    unclearOrMissing: {
      summary: "Ad-network opt-out and strong anonymisation standards are not detailed.",
      points: [
        "No toggle mentioned to opt out of advertising-network sharing",
        "Backup archives persist for up to 180 days after deletion",
        "No named Grievance Officer listed",
      ],
    },
    permissionChecks: [
      {
        permission: "Health & Cycle Logs",
        verdict: "Necessary",
        reason: "Core menstrual prediction features require the dates and symptoms you choose to log.",
        actionTip: "Log only what you feel comfortable sharing and check ad-sharing opt-outs.",
      },
      {
        permission: "Notifications",
        verdict: "Optional",
        reason: "Helpful for cycle reminders, though the app can still function without alerts.",
        actionTip: "Enable only if you want reminders on your lock screen.",
      },
    ],
    indiaContextNote:
      "Health and intimate cycle information deserves extra care; under the DPDP Act, 2023, platforms must clearly separate essential service processing from optional advertising uses.",
  },
  "workplace-app": {
    summary:
      "This sample workplace app collects employee IDs, check-in selfies, and GPS coordinates during shifts, and may track location throughout work hours in field mode.",
    whatCollected: {
      summary: "Employee identification, facial check-in photo, and GPS location.",
      points: [
        "Employee ID and attendance timestamps",
        "Selfie photo at clock-in and clock-out",
        "GPS coordinates (potentially throughout work hours in field mode)",
      ],
    },
    whyCollected: {
      summary: "To verify shift attendance and manage workplace leave.",
      points: ["Confirming check-in location and employee identity"],
    },
    howUsed: {
      summary: "Reviewed by employer HR administrators for attendance tracking.",
      points: ["Shift verification and attendance logs"],
    },
    isShared: {
      summary: "Shared with your employer's HR team and the app's cloud hosting provider.",
      points: ["Employer HR administrator", "Cloud infrastructure provider"],
    },
    userChoices: {
      summary: "Corrections can be requested via HR, though attendance features require permissions.",
      points: [
        "Contact HR for data corrections",
        "Withdrawing permissions may stop attendance check-in from working",
      ],
    },
    unclearOrMissing: {
      summary: "Retention duration for selfie photos and field-tracking boundaries are unclear.",
      points: [
        "Does not state how long selfie photos and GPS logs are stored",
        "Does not clarify whether employees receive an indicator when field tracking is active",
      ],
    },
    permissionChecks: [
      {
        permission: "Precise Location",
        verdict: "Optional",
        reason:
          "Needed only at check-in if geo-fenced attendance is required, not outside working hours.",
        actionTip: "Set location permission to 'Only while using the app' unless field policy states otherwise.",
      },
      {
        permission: "Camera",
        verdict: "Necessary",
        reason: "Required during check-in if your employer requires photo verification.",
        actionTip: "Allow only while using the app.",
      },
    ],
    indiaContextNote:
      "Even in employment contexts, India's DPDP Act, 2023 encourages collecting only data strictly necessary for the specified employment purpose and keeping retention transparent.",
  },
};

export const DEMO_PERMISSION_FALLBACK: StandalonePermissionResult = {
  overallAssessment:
    "Demo Mode preview: Live Gemini AI evaluation requires GEMINI_API_KEY configuration on the server. Below is an example showing how Permission vs Purpose evaluation classifies common permissions.",
  checks: [
    {
      permission: "Contacts / Phonebook",
      verdict: "Red Flag",
      explanation:
        "Most utility, shopping, delivery, or loan apps do not need your entire personal address book to function.",
      recommendation: "Deny Contacts permission unless you explicitly want to pick a friend for a transfer.",
    },
    {
      permission: "SMS / Text Messages",
      verdict: "Red Flag",
      explanation:
        "Full SMS read access exposes banking alerts, OTPs, and private messages.",
      recommendation: "Deny full SMS access and enter OTPs manually or via one-tap OS autofill.",
    },
    {
      permission: "Precise GPS Location",
      verdict: "Optional",
      explanation:
        "Only appropriate when the app actively needs your address (like cab booking or delivery).",
      recommendation: "Choose 'Only while using the app' instead of 'Always allow'.",
    },
  ],
};
