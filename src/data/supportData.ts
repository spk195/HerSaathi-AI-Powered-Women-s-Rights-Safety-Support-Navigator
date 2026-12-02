import { ProblemSupportSuggestion, SupportResource } from "../types/hersaathi";

export const SUPPORT_RESOURCES: SupportResource[] = [
  {
    id: "erss-112",
    name: "Emergency Response Support System (ERSS)",
    category: "Emergency Services",
    phone: "112",
    hours: "24x7 · Toll-free",
    coverage: "Pan-India (Police, Fire, Medical)",
    description:
      "Single national emergency helpline for immediate police dispatch, physical danger, stalking, or medical crisis across all Indian states and union territories.",
    officialUrl: "https://112.gov.in",
    urlLabel: "112.gov.in",
    verifiedType: "National Helpline",
  },
  {
    id: "wh-181",
    name: "Women Helpline (WHL) & Sakhi One Stop Centres",
    category: "Women Helplines",
    phone: "181",
    hours: "24x7 · Toll-free",
    coverage: "Pan-India (State & District Centres)",
    description:
      "Ministry of Women & Child Development helpline connecting women facing violence or distress to Sakhi One Stop Centres for shelter, medical aid, counselling, and legal help.",
    officialUrl: "https://wcd.gov.in",
    urlLabel: "wcd.gov.in",
    verifiedType: "National Helpline",
  },
  {
    id: "police-1091",
    name: "Police Women Helpline",
    category: "Women Helplines",
    phone: "1091",
    hours: "24x7 · Toll-free",
    coverage: "State & City Police Control Rooms",
    description:
      "Dedicated police helpline for women experiencing street harassment, stalking, domestic threats, or urgent safety concerns during travel.",
    officialUrl: "https://www.mha.gov.in",
    urlLabel: "mha.gov.in",
    verifiedType: "National Helpline",
  },
  {
    id: "ncw-helpline",
    name: "National Commission for Women (NCW) Helpline",
    category: "Women Helplines",
    phone: "7827170170",
    hours: "24x7",
    coverage: "Pan-India",
    description:
      "Round-the-clock helpline operated by the statutory National Commission for Women to coordinate police response, shelter, and complaint registration.",
    officialUrl: "https://www.ncw.gov.in",
    urlLabel: "ncw.gov.in",
    verifiedType: "Statutory Body",
  },
  {
    id: "shebox-portal",
    name: "SHe-Box (Workplace Sexual Harassment Portal)",
    category: "Women Helplines",
    hours: "Online 24x7",
    coverage: "Pan-India (Public & Private Workplaces)",
    description:
      "Official Ministry of Women & Child Development portal allowing women employees in formal or informal sectors to file and track POSH complaints.",
    officialUrl: "https://shebox.wcd.gov.in",
    urlLabel: "shebox.wcd.gov.in",
    verifiedType: "Government Portal",
  },
  {
    id: "nalsa-15100",
    name: "NALSA Free Legal Aid Helpline",
    category: "Legal Aid",
    phone: "15100",
    hours: "Toll-free National Legal Aid",
    coverage: "Pan-India (SLSA & District DLSA)",
    description:
      "Free legal advice, advocate assignment, and court fee support guaranteed to every woman in India under Section 12(c) of the Legal Services Authorities Act, 1987.",
    officialUrl: "https://nalsa.gov.in",
    urlLabel: "nalsa.gov.in",
    verifiedType: "Statutory Body",
  },
  {
    id: "tele-law",
    name: "Tele-Law & Nyaya Bandhu (Dept. of Justice)",
    category: "Legal Aid",
    hours: "Online & CSC Centres",
    coverage: "Pan-India (Rural & Urban)",
    description:
      "Connects citizens—with priority access for women and marginalised communities—to panel lawyers and pro bono advocates before approaching courts.",
    officialUrl: "https://www.tele-law.in",
    urlLabel: "tele-law.in",
    verifiedType: "Government Portal",
  },
  {
    id: "cyber-1930",
    name: "National Cyber Crime Helpline & Portal",
    category: "Cybercrime Support",
    phone: "1930",
    hours: "24x7 · Toll-free",
    coverage: "Pan-India (MHA / I4C)",
    description:
      "Immediate helpline for UPI/banking cyber fraud (call 1930 quickly to freeze stolen funds) and online portal for reporting cyberbullying, stalking, and image abuse.",
    officialUrl: "https://cybercrime.gov.in",
    urlLabel: "cybercrime.gov.in",
    verifiedType: "Government Portal",
  },
  {
    id: "sanchar-saathi",
    name: "Sanchar Saathi & Chakshu Fraud Reporting",
    category: "Cybercrime Support",
    hours: "Online 24x7",
    coverage: "Pan-India (Dept. of Telecommunications)",
    description:
      "Official portal to block lost or stolen mobile phones (CEIR), check mobile connections issued in your name, and report suspected fraud calls or SMS.",
    officialUrl: "https://sancharsaathi.gov.in",
    urlLabel: "sancharsaathi.gov.in",
    verifiedType: "Government Portal",
  },
  {
    id: "tele-manas",
    name: "Tele-MANAS (Mental Health Helpline)",
    category: "Emergency Services",
    phone: "14416",
    hours: "24x7 · Multilingual · Toll-free",
    coverage: "Pan-India (Ministry of Health & Family Welfare)",
    description:
      "Free, confidential mental health counselling and crisis support available in multiple Indian languages (alternate toll-free: 1800-89-14416).",
    officialUrl: "https://telemanas.mohfw.gov.in",
    urlLabel: "telemanas.mohfw.gov.in",
    verifiedType: "National Helpline",
  },
  {
    id: "childline-1098",
    name: "CHILDLINE India (Child & Adolescent Protection)",
    category: "Emergency Services",
    phone: "1098",
    hours: "24x7 · Toll-free",
    coverage: "Pan-India",
    description:
      "Emergency helpline for girls and children under 18 facing abuse, trafficking, child marriage pressure, or needing urgent protection.",
    officialUrl: "https://www.childlineindia.org",
    urlLabel: "childlineindia.org",
    verifiedType: "National Helpline",
  },
  {
    id: "elderline-14567",
    name: "Elder Line (National Helpline for Senior Citizens)",
    category: "NGOs & Community",
    phone: "14567",
    hours: "Daily 8:00 AM – 8:00 PM · Toll-free",
    coverage: "Pan-India",
    description:
      "Ministry of Social Justice & Empowerment helpline providing emotional support, legal referrals, pension guidance, and elder abuse intervention.",
    officialUrl: "https://elderline.dosje.gov.in",
    urlLabel: "elderline.dosje.gov.in",
    verifiedType: "National Helpline",
  },
  {
    id: "ngo-jagori",
    name: "Jagori (Women's Resource & Helpline Support)",
    category: "NGOs & Community",
    hours: "Check official portal for timings",
    coverage: "Delhi NCR & National Training",
    description:
      "Established feminist resource organisation offering crisis support, legal accompaniment, and women's safety resources.",
    officialUrl: "https://www.jagori.org",
    urlLabel: "jagori.org",
    verifiedType: "NGO / Support",
  },
  {
    id: "ngo-majlis",
    name: "Majlis Legal Centre",
    category: "NGOs & Community",
    hours: "Check official portal for intake",
    coverage: "Mumbai / Maharashtra & Legal Literacy",
    description:
      "All-women team of lawyers and social activists providing legal representation and support to survivors of domestic and sexual violence.",
    officialUrl: "https://majlislaw.com",
    urlLabel: "majlislaw.com",
    verifiedType: "NGO / Support",
  },
  {
    id: "ngo-sneha",
    name: "SNEHA (Society for Nutrition, Education & Health Action)",
    category: "NGOs & Community",
    hours: "Community Centres & Referrals",
    coverage: "Mumbai Urban Communities",
    description:
      "Non-profit operating crisis intervention centres, counselling, and hospital-linked support for women and children experiencing violence.",
    officialUrl: "https://snehamumbai.org",
    urlLabel: "snehamumbai.org",
    verifiedType: "NGO / Support",
  },
  {
    id: "ngo-icall",
    name: "iCall Psychosocial Helpline (TISS)",
    category: "NGOs & Community",
    hours: "Mon–Sat · Multilingual",
    coverage: "Pan-India (Phone & Email Counselling)",
    description:
      "Free, confidential telephone and email psychosocial counselling initiative by Tata Institute of Social Sciences for individuals in distress.",
    officialUrl: "https://icallhelpline.org",
    urlLabel: "icallhelpline.org",
    verifiedType: "NGO / Support",
  },
];

export const TELANGANA_SCW_RESOURCE = {
  id: "tgscw",
  name: "Telangana State Commission for Women (TGSCW)",
  phone: "040-27540415",
  hours: "Mon–Fri, 10:30 AM – 5:30 PM · Alt: 040-27542017 · WhatsApp: 9490555533",
  coverage: "Telangana (Buddha Bhavan, Ranigunj, Secunderabad)",
  email: "tgscw@telangana.gov.in",
  description:
    "Statutory State Commission for Women in Telangana assisting women with complaints of domestic violence, dowry harassment, workplace issues, and rights grievances across Telangana.",
  verifiedType: "Statutory Body",
};

export function isTelanganaLocation(location?: string): boolean {
  if (!location) return false;
  const normalized = location.toLowerCase();
  return /\b(telangana|hyderabad|secunderabad|warangal|nizamabad|karimnagar|khammam|nalgonda|rangareddy|medchal|cyberabad)\b/i.test(
    normalized
  );
}

export function resolveVerifiedSupportSuggestions(params: {
  recommendedResourceIds: string[];
  whyByResourceId: Record<string, string>;
  immediateDanger: boolean;
  location?: string;
  includeTelanganaScw?: boolean;
  telanganaScwReason?: string;
}): ProblemSupportSuggestion[] {
  const orderedIds = Array.from(
    new Set([
      ...(params.immediateDanger ? ["erss-112", "wh-181"] : []),
      ...params.recommendedResourceIds,
    ])
  );

  const suggestions: ProblemSupportSuggestion[] = [];

  for (const id of orderedIds) {
    const res = SUPPORT_RESOURCES.find((item) => item.id === id);
    if (!res) continue;
    suggestions.push({
      id: res.id,
      name: res.name,
      whyItHelps: params.whyByResourceId[id] || res.description,
      phone: res.phone,
      hours: res.hours,
      coverage: res.coverage,
      officialUrl: res.officialUrl,
      urlLabel: res.urlLabel,
      verifiedType: res.verifiedType,
    });
  }

  if (params.includeTelanganaScw || isTelanganaLocation(params.location)) {
    suggestions.push({
      id: TELANGANA_SCW_RESOURCE.id,
      name: TELANGANA_SCW_RESOURCE.name,
      whyItHelps:
        params.telanganaScwReason ||
        "Since you mentioned a location in Telangana, you can approach the Telangana State Commission for Women for state-level complaint intervention and guidance alongside 181.",
      phone: TELANGANA_SCW_RESOURCE.phone,
      hours: TELANGANA_SCW_RESOURCE.hours,
      coverage: TELANGANA_SCW_RESOURCE.coverage,
      email: TELANGANA_SCW_RESOURCE.email,
      verifiedType: TELANGANA_SCW_RESOURCE.verifiedType,
    });
  }

  return suggestions;
}

