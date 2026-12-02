import { SectionId } from "../types/hersaathi";

interface FooterProps {
  onNavigate: (section: SectionId) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-[#48143D]/12 bg-[#FAF0EC] mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-[#48143D]/10">
          <div className="md:col-span-5 space-y-3">
            <button
              type="button"
              onClick={() => onNavigate("home")}
              className="font-display text-2xl font-bold text-[#48143D] hover:text-[#902860] transition-colors cursor-pointer"
            >
              HerSaathi
            </button>
            <p className="text-sm text-[#654C5C] leading-relaxed max-w-md">
              Women&apos;s Rights, Safety &amp; Support Navigator — an AICW Fellowship project built
              to help women across India understand their legal protections, locate verified support,
              and navigate digital spaces safely.
            </p>
            <p className="text-xs text-[#654C5C] leading-relaxed">
              Privacy commitment: HerSaathi does not require registration, accounts, or personal
              details to browse legal information or safety checklists.
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#48143D]/70">
              Modules
            </h2>
            <ul className="space-y-2 text-sm text-[#48143D]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate("identify")}
                  className="hover:text-[#902860] transition-colors cursor-pointer"
                >
                  Identify My Problem
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate("rights")}
                  className="hover:text-[#902860] transition-colors cursor-pointer"
                >
                  Know My Rights
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate("support")}
                  className="hover:text-[#902860] transition-colors cursor-pointer"
                >
                  Find My Support
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate("protect")}
                  className="hover:text-[#902860] transition-colors cursor-pointer"
                >
                  DigitalRaksha
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate("consentclarity")}
                  className="hover:text-[#902860] transition-colors cursor-pointer"
                >
                  ConsentClarity
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-2.5">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#48143D]/70">
              Verified National Helplines (India)
            </h2>
            <dl className="space-y-1.5 text-sm tabular-nums text-[#48143D]">
              <div className="flex justify-between gap-4 border-b border-[#48143D]/8 pb-1">
                <dt className="text-[#654C5C]">National Emergency (ERSS)</dt>
                <dd className="font-semibold">
                  <a href="tel:112" className="hover:text-[#902860] transition-colors">
                    112
                  </a>
                </dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-[#48143D]/8 pb-1">
                <dt className="text-[#654C5C]">Women Helpline (Sakhi OSC)</dt>
                <dd className="font-semibold">
                  <a href="tel:181" className="hover:text-[#902860] transition-colors">
                    181
                  </a>
                </dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-[#48143D]/8 pb-1">
                <dt className="text-[#654C5C]">Cyber Crime Helpline</dt>
                <dd className="font-semibold">
                  <a href="tel:1930" className="hover:text-[#902860] transition-colors">
                    1930
                  </a>
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#654C5C]">NALSA Free Legal Aid</dt>
                <dd className="font-semibold">
                  <a href="tel:15100" className="hover:text-[#902860] transition-colors">
                    15100
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="pt-6 space-y-2 text-xs text-[#654C5C] leading-relaxed">
          <p>
            <strong className="text-[#48143D]">Educational &amp; Legal Disclaimer:</strong> HerSaathi
            provides plain-language educational information about Indian legal provisions, verified
            support services, and digital safety practices. It does not constitute formal legal
            advice, establish an advocate-client relationship, or replace emergency dispatch. For
            case-specific legal guidance, please consult a qualified advocate or call NALSA at 15100
            for free statutory legal aid.
          </p>
        </div>
      </div>
    </footer>
  );
}
