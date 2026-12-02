import { ArrowRight, ShieldCheck, BookOpen, Compass, PhoneCall, FileSearch } from "lucide-react";
import { SectionId } from "../types/hersaathi";

interface HomeSectionProps {
  onNavigate: (section: SectionId) => void;
}

const MODULE_CARDS: {
  number: string;
  id: SectionId;
  title: string;
  subtitle: string;
  description: string;
  actionLabel: string;
  icon: typeof Compass;
}[] = [
  {
    number: "01",
    id: "identify",
    title: "Identify My Problem",
    subtitle: "Guided starting point",
    description:
      "Unsure where to begin? Select your concern across family, workplace, property, senior care, cybercrime, or personal safety to receive calm next steps.",
    actionLabel: "Find Starting Point",
    icon: Compass,
  },
  {
    number: "02",
    id: "rights",
    title: "Know My Rights",
    subtitle: "Plain-English Indian laws",
    description:
      "Understand domestic violence protections, POSH workplace safeguards, constitutional guarantees, property & Streedhan rights, cyber laws, and free legal aid.",
    actionLabel: "Read Rights Guide",
    icon: BookOpen,
  },
  {
    number: "03",
    id: "support",
    title: "Find My Support",
    subtitle: "Verified directory",
    description:
      "Search verified women's helplines, NALSA legal aid, cybercrime portals, Sakhi One Stop Centres, emergency services, and trusted NGOs.",
    actionLabel: "Search Directory",
    icon: PhoneCall,
  },
  {
    number: "04",
    id: "protect",
    title: "DigitalRaksha — Protect Myself",
    subtitle: "Practical cyber safety",
    description:
      "Step-by-step checklists for handling online harassment, preventing UPI or loan fraud, securing accounts, and locking digital identity.",
    actionLabel: "Open Safety Guide",
    icon: ShieldCheck,
  },
  {
    number: "05",
    id: "consentclarity",
    title: "ConsentClarity",
    subtitle: "AI privacy & permission analyser",
    description:
      "Paste any app privacy policy or consent prompt to see what data is collected, shared, or unclear—and check if requested permissions fit the app's purpose.",
    actionLabel: "Analyse a Policy",
    icon: FileSearch,
  },
];

const QUICK_NUMBERS = [
  { number: "112", label: "National Emergency (Police / Fire / Medical)" },
  { number: "181", label: "Women Helpline & Sakhi One Stop Centres" },
  { number: "1930", label: "National Cyber Crime Helpline" },
  { number: "15100", label: "NALSA Free Legal Aid (Toll-Free)" },
];

export default function HomeSection({ onNavigate }: HomeSectionProps) {
  return (
    <div className="space-y-14 sm:space-y-16">
      {/* Hero Split */}
      <section className="pt-8 sm:pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <div className="text-xs font-medium text-[#654C5C] tracking-wide">
              HerSaathi — Your Rights. Your Safety. Your Support.
            </div>

            <h1
              className="font-display font-semibold text-[#48143D] leading-[1.12] tracking-tight max-w-2xl"
              style={{
                fontSize: "clamp(2.25rem, 4vw, 3.4rem)",
                textWrap: "balance",
              }}
            >
              You deserve to know. You deserve support.
            </h1>

            <p className="text-base sm:text-lg text-[#48143D]/85 leading-relaxed max-w-xl">
              You don&apos;t have to know where to begin. HerSaathi helps you find answers,
              understand your options, discover support, and take steps towards safety and
              confidence.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={() => onNavigate("identify")}
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-[#902860] hover:bg-[#48143D] text-white text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#902860] whitespace-nowrap shrink-0"
              >
                <span>Identify My Problem</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate("consentclarity")}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[#48143D]/25 bg-white/70 hover:bg-[#F8D8E8]/45 text-[#48143D] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Try ConsentClarity AI</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <figure className="flex flex-col">
              <div className="rounded-2xl overflow-hidden border border-[#48143D]/12 bg-[#FCE8F0]">
                <img
                  src="/assets/aistudio/hero_women_6e09048c.png"
                  alt="Inclusive illustration of women across generations and backgrounds—a young girl with a backpack, a professional woman, a confident woman in a saree, a senior woman with glasses, and a woman wearing a hijab—standing together against a soft golden sunrise"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-cover object-top block"
                />
              </div>
              <figcaption className="mt-2.5 text-xs text-[#654C5C] leading-snug">
                Calm, accessible guidance built for students, working professionals, homemakers, and
                senior women across India.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Full-Width 4-Column Operational Utility Strip */}
      <section aria-label="Essential verified national helplines">
        <div className="rounded-2xl bg-gradient-to-r from-[#48143D] to-[#6B1D55] text-white p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-4 border-b border-white/15">
            <p className="text-sm font-medium text-[#F8D8E8]">
              Verified 24x7 National Helplines — No sign-up required
            </p>
            <button
              type="button"
              onClick={() => onNavigate("support")}
              className="text-xs font-semibold text-white underline underline-offset-4 hover:text-[#F8D8E8] self-start sm:self-auto cursor-pointer whitespace-nowrap"
            >
              View full support directory
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {QUICK_NUMBERS.map((item) => (
              <a
                key={item.number}
                href={`tel:${item.number}`}
                className="group block space-y-1 rounded-xl p-2 -m-2 hover:bg-white/10 transition-colors focus-visible:outline-2 focus-visible:outline-white"
              >
                <div className="font-display text-2xl sm:text-3xl font-bold tabular-nums tracking-tight text-white group-hover:text-[#F8D8E8] transition-colors">
                  {item.number}
                </div>
                <div className="text-xs text-[#F8D8E8]/90 leading-snug">{item.label}</div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Navigation to All Modules */}
      <section aria-labelledby="modules-heading" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#48143D]/12 pb-4">
          <div className="space-y-1">
            <h2
              id="modules-heading"
              className="font-display text-2xl sm:text-3xl font-semibold text-[#48143D]"
            >
              Navigate HerSaathi Modules
            </h2>
            <p className="text-sm text-[#654C5C]">
              Choose a module below based on what you need right now.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MODULE_CARDS.map((card, index) => {
            const Icon = card.icon;
            const isFeatured = index === 4;
            return (
              <article
                key={card.id}
                className={`rounded-2xl border border-[#48143D]/12 p-6 flex flex-col justify-between transition-colors ${
                  isFeatured
                    ? "md:col-span-2 lg:col-span-2 bg-gradient-to-br from-[#F8D8E8]/45 via-white to-[#FDF3EF]"
                    : "bg-white hover:border-[#902860]/40"
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-medium text-[#654C5C] tabular-nums">
                      {card.number} · {card.subtitle}
                    </span>
                    <Icon className="w-4 h-4 text-[#902860] shrink-0" aria-hidden="true" />
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#48143D]">
                    {card.title}
                  </h3>

                  <p className="text-sm text-[#654C5C] leading-relaxed">{card.description}</p>
                </div>

                <div className="pt-5 mt-5 border-t border-[#48143D]/8">
                  <button
                    type="button"
                    onClick={() => onNavigate(card.id)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#902860] hover:text-[#48143D] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>{card.actionLabel}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Educational & Privacy Trust Note */}
      <section className="rounded-2xl border border-[#8A9A68]/35 bg-[#8A9A68]/10 p-6 sm:p-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-8 space-y-2">
            <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#48143D]">
              Safe, private, and educational by design
            </h2>
            <p className="text-sm text-[#48143D]/85 leading-relaxed">
              HerSaathi does not ask for your name, phone number, Aadhaar, or location. All legal
              summaries are written in plain English from official Indian statutes and government
              portals for educational awareness—not as formal legal representation.
            </p>
          </div>
          <div className="md:col-span-4 flex md:justify-end">
            <button
              type="button"
              onClick={() => onNavigate("rights")}
              className="px-5 py-2.5 rounded-xl bg-white border border-[#48143D]/20 text-sm font-semibold text-[#48143D] hover:border-[#902860] hover:text-[#902860] transition-colors cursor-pointer whitespace-nowrap"
            >
              Explore Legal Sources
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
