import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { SectionId } from "../types/hersaathi";

interface NavbarProps {
  activeSection: SectionId;
  onNavigate: (section: SectionId) => void;
  onOpenEmergency: () => void;
}

const NAV_ITEMS: { id: SectionId; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "identify", label: "Identify" },
  { id: "rights", label: "Know Rights" },
  { id: "support", label: "Find Support" },
  { id: "protect", label: "DigitalRaksha" },
  { id: "consentclarity", label: "ConsentClarity" },
];

export default function Navbar({
  activeSection,
  onNavigate,
  onOpenEmergency,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (section: SectionId) => {
    onNavigate(section);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FDF3EF]/95 backdrop-blur-sm border-b border-[#48143D]/12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-6">
        {/* Zone 1: Static HerSaathi shield icon + wordmark */}
        <div className="inline-flex items-center gap-2.5 shrink-0 whitespace-nowrap select-none">
          <img
            src="/assets/aistudio/HerSaathi_Icon_9e71b987.png"
            alt="HerSaathi logo"
            className="h-8 sm:h-[40px] w-auto object-contain block shrink-0"
          />
          <span className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#48143D] leading-none">
            HerSaathi
          </span>
        </div>

        {/* Zone 2: Concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-6"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                aria-current={isActive ? "page" : undefined}
                className={`relative py-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#902860] ${
                  isActive
                    ? "text-[#902860] font-semibold"
                    : "text-[#48143D]/80 hover:text-[#48143D]"
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#902860] rounded-full"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action + mobile menu toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenEmergency}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#902860] hover:bg-[#48143D] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#902860]"
          >
            <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Emergency 112</span>
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#48143D] hover:bg-[#F8D8E8]/50 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-[#48143D]/10 bg-[#FDF3EF] px-4 py-3 space-y-1"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                aria-current={isActive ? "page" : undefined}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  isActive
                    ? "bg-[#F8D8E8]/60 text-[#48143D] font-semibold"
                    : "text-[#48143D]/85 hover:bg-[#F8D8E8]/30"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
}
