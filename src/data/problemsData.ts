import { ProblemCategory } from "../types/hersaathi";

export const PROBLEM_CATEGORIES: ProblemCategory[] = [
  {
    id: "family",
    title: "Family and Domestic Concerns",
    shortLabel: "Family & Domestic",
    description:
      "Emotional, verbal, physical, or economic abuse at home, dowry harassment, denial of residence, or child custody and maintenance questions.",
    examples: [
      "Controlling access to money, bank accounts, or documents",
      "Threats, isolation, or violence by a spouse or in-laws",
      "Questions about maintenance, Streedhan, or living safely",
    ],
    subOptions: [
      {
        id: "family-violence",
        label: "Physical, emotional, or economic abuse at home",
        immediateAdvice:
          "Your physical safety comes first. If you are in immediate danger, call 112 (Emergency) or 181 (Women Helpline) to connect with a nearby Sakhi One Stop Centre.",
        recommendedSteps: [
          "Move to a safe room or trusted neighbour's home if there is immediate danger.",
          "Keep essential documents (Aadhaar, PAN, bank passbook, marriage proof) or photos of them in a safe digital folder.",
          "Contact a Protection Officer or Sakhi One Stop Centre via 181 for free shelter, medical aid, and legal assistance.",
          "You have the legal right to reside in the shared household under Section 17 of the PWDVA, 2005.",
        ],
        rightsTopicId: "domestic-violence",
        supportCategory: "Women Helplines",
      },
      {
        id: "family-maintenance",
        label: "Financial neglect, maintenance, or Streedhan recovery",
        immediateAdvice:
          "A wife, children, and dependent parents can seek monthly financial support without waiting for divorce proceedings.",
        recommendedSteps: [
          "List household income, expenses, and gifts/jewellery received during marriage (Streedhan).",
          "Speak with a free District Legal Services Authority (DLSA) advocate by calling NALSA at 15100.",
          "File for monetary relief under the Domestic Violence Act, 2005 or maintenance under Section 144 of BNSS, 2023.",
        ],
        rightsTopicId: "domestic-violence",
        supportCategory: "Legal Aid",
      },
    ],
  },
  {
    id: "workplace",
    title: "Workplace Issues",
    shortLabel: "Workplace Issues",
    description:
      "Sexual harassment at work, hostile environments, unfair pay, maternity benefit denial, or retaliation in formal and informal workplaces.",
    examples: [
      "Unwelcome comments, messages, or advances at work",
      "No Internal Committee (IC) or fear of retaliation",
      "Denial of maternity leave or unequal wages",
    ],
    subOptions: [
      {
        id: "workplace-posh",
        label: "Sexual harassment or hostile behaviour at work",
        immediateAdvice:
          "Every workplace with 10 or more employees must have an Internal Committee (IC). Smaller workplaces and domestic workers can approach the District Local Committee (LC).",
        recommendedSteps: [
          "Save screenshots, emails, messages, meeting dates, and names of any witnesses.",
          "Check your organisation's POSH policy or file a written complaint within 3 months of the incident.",
          "If your employer has no IC or the complaint is against the employer, file directly on the Government of India's SHe-Box portal or with the District Local Committee.",
        ],
        rightsTopicId: "workplace-posh",
        supportCategory: "Women Helplines",
      },
      {
        id: "workplace-maternity",
        label: "Maternity leave denial, termination, or pay discrimination",
        immediateAdvice:
          "Eligible women employees in covered establishments are entitled to 26 weeks of paid maternity leave and protection against dismissal during maternity leave.",
        recommendedSteps: [
          "Request written reasons from HR for any leave denial or role change.",
          "Review your appointment letter and salary slips.",
          "Consult a free legal aid lawyer via NALSA (15100) or approach the Labour Commissioner in your state.",
        ],
        rightsTopicId: "workplace-posh",
        supportCategory: "Legal Aid",
      },
    ],
  },
  {
    id: "property",
    title: "Property and Financial Concerns",
    shortLabel: "Property & Finance",
    description:
      "Ancestral property inheritance, matrimonial home rights, Streedhan ownership, or joint account and loan disputes.",
    examples: [
      "Being told daughters cannot inherit family property",
      "Coerced signatures on loan documents or property waivers",
      "Disputes over Stridhan or jointly owned assets",
    ],
    subOptions: [
      {
        id: "property-inheritance",
        label: "Parental or ancestral property inheritance dispute",
        immediateAdvice:
          "Under the Hindu Succession (Amendment) Act, 2005, daughters have an equal birthright as coparceners in ancestral/HUF property regardless of marital status.",
        recommendedSteps: [
          "Gather family property records, mutation details, or municipal tax receipts if available.",
          "Do not sign any 'release deed' or relinquishment document without independent legal review.",
          "Request free legal consultation through NALSA (15100) or your District Legal Services Authority.",
        ],
        rightsTopicId: "property-rights",
        supportCategory: "Legal Aid",
      },
      {
        id: "property-financial-coercion",
        label: "Joint loan pressure, Streedhan, or financial control",
        immediateAdvice:
          "Jewellery, gifts, and assets given to you before, during, or after marriage are your exclusive Streedhan—not joint family property.",
        recommendedSteps: [
          "Keep personal bank passwords, UPI PINs, and Aadhaar OTPs strictly private.",
          "Check your credit report if you suspect loans were taken in your name without consent.",
          "Seek civil and protective remedies through legal aid (15100) or Women Helpline (181).",
        ],
        rightsTopicId: "property-rights",
        supportCategory: "Legal Aid",
      },
    ],
  },
  {
    id: "senior",
    title: "Senior Citizen Concerns",
    shortLabel: "Senior Citizens",
    description:
      "Neglect, emotional or financial mistreatment of older women, property takeover by relatives, or difficulty accessing pension and care.",
    examples: [
      "Children refusing care after taking property ownership",
      "Isolation, threats, or financial exploitation of elders",
      "Need for accessible pension, health, or legal guidance",
    ],
    subOptions: [
      {
        id: "senior-care",
        label: "Neglect, property pressure, or lack of maintenance",
        immediateAdvice:
          "Under the Maintenance and Welfare of Parents and Senior Citizens Act, 2007, senior citizens can apply to a Maintenance Tribunal for monthly support and revoke conditional property transfers.",
        recommendedSteps: [
          "Call Elder Line at 14567 (toll-free across India) for guided support and legal referrals.",
          "Keep original property deeds, bank passbooks, and pension documents in your personal custody.",
          "If property was gifted on condition of care and care was denied, Section 23 allows applying to the Tribunal to declare the transfer void.",
        ],
        rightsTopicId: "property-rights",
        supportCategory: "NGOs & Community",
      },
      {
        id: "senior-cyber",
        label: "Phone scams, KYC fraud, or suspicious calls targeting elders",
        immediateAdvice:
          "No bank, police officer, or government department asks for OTPs, screen-sharing apps, or immediate 'digital arrest' transfers over video calls.",
        recommendedSteps: [
          "Disconnect suspicious calls immediately and never install remote-access apps.",
          "If money was transferred fraudulently, call 1930 immediately to freeze the transaction trail.",
          "Explore our DigitalRaksha Cyber Fraud guide for step-by-step phone safety.",
        ],
        rightsTopicId: "cybercrime-rights",
        supportCategory: "Cybercrime Support",
        digitalSectionId: "cyber-fraud",
      },
    ],
  },
  {
    id: "cybercrime",
    title: "Cybercrime and Online Safety",
    shortLabel: "Cybercrime & Safety",
    description:
      "Online harassment, non-consensual sharing of images, cyberstalking, UPI/loan scams, impersonation, or suspicious app permissions.",
    examples: [
      "Fake profiles, blackmail, or morphing of photos",
      "UPI fraud, phishing links, or predatory loan apps",
      "Someone tracking your location or reading messages",
    ],
    subOptions: [
      {
        id: "cyber-harassment",
        label: "Online harassment, blackmail, or non-consensual photos",
        immediateAdvice:
          "Do not delete messages or pay blackmailers. Preserve screenshots and URLs first, then report immediately on cybercrime.gov.in (you can also report anonymously for women/child content).",
        recommendedSteps: [
          "Take clear screenshots showing timestamps, handles, and profile URLs before blocking.",
          "If intimate images are threatened or shared, generate a protective digital hash via StopNCII.org.",
          "File a report at cybercrime.gov.in or call 1930 / 112 for urgent blackmail.",
        ],
        rightsTopicId: "cybercrime-rights",
        supportCategory: "Cybercrime Support",
        digitalSectionId: "online-harassment",
      },
      {
        id: "cyber-fraud",
        label: "Financial fraud, fake apps, or compromised accounts",
        immediateAdvice:
          "In financial cyber fraud, the first 1–2 hours are critical. Call 1930 immediately to alert banks and freeze suspicious recipient accounts.",
        recommendedSteps: [
          "Call 1930 and submit transaction details on cybercrime.gov.in immediately.",
          "Inform your bank to block affected cards, UPI IDs, or net banking.",
          "Use ConsentClarity to inspect suspicious app privacy notices and permissions before installing.",
        ],
        rightsTopicId: "cybercrime-rights",
        supportCategory: "Cybercrime Support",
        digitalSectionId: "cyber-fraud",
      },
    ],
  },
  {
    id: "safety",
    title: "Personal Safety and Other Concerns",
    shortLabel: "Personal Safety",
    description:
      "Street harassment, stalking, mental distress, unsafe transit or hostel situations, or needing confidential guidance on where to start.",
    examples: [
      "Being followed or threatened in public or near home",
      "Feeling overwhelmed and needing confidential counselling",
      "Unsure which helpline or legal option applies",
    ],
    subOptions: [
      {
        id: "safety-urgent",
        label: "Immediate physical threat, stalking, or public harassment",
        immediateAdvice:
          "Call 112 (Pan-India Emergency) or 1091 (Women Police Helpline) right away. Move toward a well-lit public area, shop, or trusted person.",
        recommendedSteps: [
          "Call 112 for immediate police dispatch and location assistance.",
          "Note vehicle numbers, landmarks, or CCTV cameras nearby if safe to do so.",
          "Remember: under Zero FIR rules, any police station can register a cognizable offence regardless of where it occurred.",
        ],
        rightsTopicId: "constitutional-rights",
        supportCategory: "Emergency Services",
      },
      {
        id: "safety-emotional",
        label: "Emotional distress or needing someone safe to talk to",
        immediateAdvice:
          "You do not have to carry heavy situations alone. Free, confidential mental health and crisis support is available 24x7 across India.",
        recommendedSteps: [
          "Call Tele-MANAS at 14416 or 1800-89-14416 (24x7 government mental health helpline in multiple Indian languages).",
          "Call 181 for supportive counselling and connection to local women's support centres.",
          "Browse verified NGOs in Find My Support for specialised psychosocial care.",
        ],
        rightsTopicId: "free-legal-aid",
        supportCategory: "NGOs & Community",
      },
    ],
  },
];
