import { DigitalSafetyTopic } from "../types/hersaathi";

export const DIGITAL_RAKSHA_TOPICS: DigitalSafetyTopic[] = [
  {
    id: "online-harassment",
    title: "Online Harassment & Image Abuse",
    subtitle: "Cyberstalking, impersonation, doxxing & blackmail",
    overview:
      "If someone threatens to share private images, creates fake accounts in your name, or repeatedly harasses you online, act calmly and preserve evidence before blocking.",
    keyRisks: [
      "Deleting chats removes timestamps and sender IDs needed for police or platform action.",
      "Paying extortion or blackmail demands almost always leads to repeated demands.",
      "Unsecured social profiles can expose workplace, family, or home locations.",
    ],
    checklist: [
      {
        id: "harass-1",
        text: "Capture clear screenshots showing profile URLs, phone numbers, and timestamps before blocking.",
        tip: "Save copies in a password-protected cloud folder or email them to a secondary account.",
      },
      {
        id: "harass-2",
        text: "Report non-consensual intimate image threats on StopNCII.org to block hashes across major platforms.",
        tip: "Your photo never leaves your device; only a digital fingerprint (hash) is shared.",
      },
      {
        id: "harass-3",
        text: "Set Instagram, Facebook, and X privacy controls so strangers cannot tag, message, or download media.",
        tip: "Turn off 'Allow search by phone number/email' in privacy settings.",
      },
      {
        id: "harass-4",
        text: "Submit a formal complaint on cybercrime.gov.in under 'Report Crime Related to Women/Children'.",
        tip: "You may choose the 'Report Anonymously' option for sensitive non-consensual content.",
      },
    ],
    reportingSteps: [
      {
        label: "National Cyber Crime Portal (Women & Children section)",
        detail: "Upload screenshots, URLs, and account handles; track complaint status online.",
        url: "https://cybercrime.gov.in",
      },
      {
        label: "StopNCII.org (Non-Consensual Intimate Image Protection)",
        detail: "Free international tool supported by major platforms to prevent image uploads.",
        url: "https://stopncii.org",
      },
    ],
  },
  {
    id: "cyber-fraud",
    title: "Cyber Fraud & Financial Scams",
    subtitle: "UPI scams, predatory loan apps & fake KYC calls",
    overview:
      "Scammers rely on urgency—pretending to be bank staff, courier agents, or police officers ('digital arrest' scams). Legitimate authorities never demand immediate transfers or remote phone access.",
    keyRisks: [
      "Entering your UPI PIN receives/approves outgoing money—you NEVER enter a PIN to receive money.",
      "Screen-sharing apps (AnyDesk, TeamViewer) let scammers read banking OTPs.",
      "Unverified instant loan apps often scrape contacts and photo galleries to harass borrowers.",
    ],
    checklist: [
      {
        id: "fraud-1",
        text: "Call 1930 within the first hour if money is debited fraudulently so banks can place a hold.",
        tip: "Keep your transaction reference (UTR), bank name, and date/time handy.",
      },
      {
        id: "fraud-2",
        text: "Report suspicious fraud calls, SMS, or WhatsApp numbers on Chakshu (Sanchar Saathi).",
        tip: "Helps telecom authorities disconnect scammer numbers quickly.",
      },
      {
        id: "fraud-3",
        text: "Install financial or loan apps only from official app stores and verify RBI registration first.",
        tip: "Check RBI Sachet or bank lists before sharing Aadhaar/PAN with any lending app.",
      },
      {
        id: "fraud-4",
        text: "Enable transaction alerts and set sensible daily UPI/card spending limits in your bank app.",
        tip: "Separate savings accounts from your daily UPI wallet account if possible.",
      },
    ],
    reportingSteps: [
      {
        label: "Dial 1930 + cybercrime.gov.in (Financial Cyber Fraud)",
        detail: "Immediate golden-hour reporting freezes fraudulent fund movement.",
        url: "https://cybercrime.gov.in",
      },
      {
        label: "Sanchar Saathi — Chakshu & CEIR",
        detail: "Report suspected fraud communications or block stolen mobile phones.",
        url: "https://sancharsaathi.gov.in",
      },
      {
        label: "RBI Sachet Portal",
        detail: "Report illegal loan apps or unauthorised financial entities.",
        url: "https://sachet.rbi.org.in",
      },
    ],
  },
  {
    id: "account-security",
    title: "Account & Device Security",
    subtitle: "Passwords, 2-step verification & linked sessions",
    overview:
      "Many breaches happen not through hacking, but through shared passwords, an ex-partner knowing recovery details, or forgotten logged-in devices.",
    keyRisks: [
      "Reusing one password across email, shopping, and banking exposes all accounts at once.",
      "Shared WhatsApp Web or Google Account sessions allow silent message reading.",
    ],
    checklist: [
      {
        id: "acct-1",
        text: "Review WhatsApp 'Linked Devices' and Google/Apple 'Your Devices' and log out unrecognised sessions.",
        tip: "Check this once a month or immediately after ending an unsafe relationship.",
      },
      {
        id: "acct-2",
        text: "Turn on Two-Factor Authentication (2FA) on email, WhatsApp, and social accounts.",
        tip: "Set WhatsApp's 6-digit Two-Step Verification PIN so no one can re-register your number.",
      },
      {
        id: "acct-3",
        text: "Use unique 12+ character passphrases for your primary email and banking apps.",
        tip: "Your primary email controls password resets for everything else—protect it first.",
      },
      {
        id: "acct-4",
        text: "Check SIM lock and ensure recovery phone/email belong solely to you.",
        tip: "Remove shared family emails from personal banking and social recovery settings.",
      },
    ],
    reportingSteps: [
      {
        label: "Sanchar Saathi — Know Your Mobile Connections (TAFCOP)",
        detail: "Verify that no unknown SIM cards have been issued using your ID.",
        url: "https://sancharsaathi.gov.in",
      },
    ],
  },
  {
    id: "privacy-identity",
    title: "Location Privacy & Digital Identity",
    subtitle: "App permissions, Aadhaar lock & location sharing",
    overview:
      "Protecting your digital footprint means controlling who sees your live location, locking biometric identity misuse, and auditing what mobile apps access silently.",
    keyRisks: [
      "Background location sharing (Google Maps, Snap Map, Find My) can reveal daily routines.",
      "Unmasked Aadhaar copies shared freely can risk unauthorised KYC misuse.",
    ],
    checklist: [
      {
        id: "priv-1",
        text: "Audit Google Maps 'Location Sharing', Apple 'Find My', and Snapchat Map to remove unwanted viewers.",
        tip: "Change app location access from 'Always' to 'Only while using the app'.",
      },
      {
        id: "priv-2",
        text: "Lock your Aadhaar biometrics via myAadhaar when not actively completing e-KYC.",
        tip: "You can unlock temporarily in seconds whenever needed for genuine verification.",
      },
      {
        id: "priv-3",
        text: "Use Masked Aadhaar (hiding the first 8 digits) for hotel check-ins or routine verifications.",
        tip: "Download Masked Aadhaar directly from myaadhaar.uidai.gov.in.",
      },
      {
        id: "priv-4",
        text: "Audit app permissions (Contacts, SMS, Microphone, Camera) or check notices with ConsentClarity.",
        tip: "If a simple utility app demands Contacts or SMS access, uninstall it immediately.",
      },
    ],
    reportingSteps: [
      {
        label: "UIDAI myAadhaar Portal (Lock/Unlock Biometrics & Masked Aadhaar)",
        detail: "Official government portal to safeguard Aadhaar authentication.",
        url: "https://myaadhaar.uidai.gov.in",
      },
      {
        label: "CERT-In (Indian Computer Emergency Response Team)",
        detail: "Official cybersecurity advisories and incident reporting.",
        url: "https://www.cert-in.org.in",
      },
    ],
  },
];
