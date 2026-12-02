import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomeSection from "./components/HomeSection";
import IdentifyProblemSection from "./components/IdentifyProblemSection";
import KnowRightsSection from "./components/KnowRightsSection";
import FindSupportSection from "./components/FindSupportSection";
import DigitalRakshaSection from "./components/DigitalRakshaSection";
import ConsentClaritySection from "./components/ConsentClaritySection";
import EmergencyModal from "./components/EmergencyModal";
import { RIGHTS_TOPICS } from "./data/rightsData";
import { DIGITAL_RAKSHA_TOPICS } from "./data/digitalRakshaData";
import { SectionId, SupportCategory } from "./types/hersaathi";

const VALID_SECTIONS: SectionId[] = [
  "home",
  "identify",
  "rights",
  "support",
  "protect",
  "consentclarity",
];

function getInitialSection(): SectionId {
  const hash = window.location.hash.replace("#", "") as SectionId;
  return VALID_SECTIONS.includes(hash) ? hash : "home";
}

const DIGITAL_STORAGE_KEY = "hersaathi_digital_checklist_v1";

function loadInitialChecklist(): Record<string, boolean> {
  try {
    const raw = window.sessionStorage.getItem(DIGITAL_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    return parsed && typeof parsed === "object" ? (parsed as Record<string, boolean>) : {};
  } catch {
    return {};
  }
}

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>(getInitialSection);
  const [selectedRightsTopicId, setSelectedRightsTopicId] = useState<string>(RIGHTS_TOPICS[0].id);
  const [selectedSupportCategory, setSelectedSupportCategory] = useState<SupportCategory | "All">(
    "All"
  );
  const [selectedDigitalTopicId, setSelectedDigitalTopicId] = useState<string>(
    DIGITAL_RAKSHA_TOPICS[0].id
  );
  const [digitalCheckedItems, setDigitalCheckedItems] =
    useState<Record<string, boolean>>(loadInitialChecklist);
  const [emergencyOpen, setEmergencyOpen] = useState(false);

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace("#", "") as SectionId;
      if (VALID_SECTIONS.includes(hash)) {
        setActiveSection(hash);
      } else if (!hash) {
        setActiveSection("home");
      }
    };
    window.addEventListener("hashchange", syncFromHash);
    window.addEventListener("popstate", syncFromHash);
    return () => {
      window.removeEventListener("hashchange", syncFromHash);
      window.removeEventListener("popstate", syncFromHash);
    };
  }, []);

  useEffect(() => {
    try {
      window.sessionStorage.setItem(DIGITAL_STORAGE_KEY, JSON.stringify(digitalCheckedItems));
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [digitalCheckedItems]);

  const toggleDigitalItem = (id: string) => {
    setDigitalCheckedItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const resetDigitalChecklist = () => {
    setDigitalCheckedItems({});
  };

  const navigateTo = (section: SectionId) => {
    setActiveSection(section);
    if (window.location.hash !== `#${section}`) {
      window.history.pushState(null, "", `#${section}`);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleOpenRightsTopic = (topicId: string) => {
    setSelectedRightsTopicId(topicId);
    navigateTo("rights");
  };

  const handleOpenSupportCategory = (category: SupportCategory | "All") => {
    setSelectedSupportCategory(category);
    navigateTo("support");
  };

  const handleOpenDigitalSection = (topicId?: string) => {
    if (topicId) {
      setSelectedDigitalTopicId(topicId);
    }
    navigateTo("protect");
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FDF3EF] text-[#2A1624]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#48143D] focus:text-white focus:text-sm"
      >
        Skip to main content
      </a>

      <Navbar
        activeSection={activeSection}
        onNavigate={navigateTo}
        onOpenEmergency={() => setEmergencyOpen(true)}
      />

      <main id="main-content" className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8">
        {activeSection === "home" && <HomeSection onNavigate={navigateTo} />}

        {activeSection === "identify" && (
          <IdentifyProblemSection
            onOpenRightsTopic={handleOpenRightsTopic}
            onOpenSupportCategory={handleOpenSupportCategory}
            onOpenDigitalSection={handleOpenDigitalSection}
            onNavigate={navigateTo}
          />
        )}

        {activeSection === "rights" && (
          <KnowRightsSection
            selectedTopicId={selectedRightsTopicId}
            onSelectTopic={setSelectedRightsTopicId}
            onNavigate={navigateTo}
          />
        )}

        {activeSection === "support" && (
          <FindSupportSection
            selectedCategory={selectedSupportCategory}
            onSelectCategory={setSelectedSupportCategory}
          />
        )}

        {activeSection === "protect" && (
          <DigitalRakshaSection
            selectedTopicId={selectedDigitalTopicId}
            onSelectTopic={setSelectedDigitalTopicId}
            checkedItems={digitalCheckedItems}
            onToggleItem={toggleDigitalItem}
            onResetChecklist={resetDigitalChecklist}
            onNavigate={navigateTo}
          />
        )}

        {activeSection === "consentclarity" && <ConsentClaritySection />}
      </main>

      <Footer onNavigate={navigateTo} />

      <EmergencyModal
        open={emergencyOpen}
        onClose={() => setEmergencyOpen(false)}
        onGoToSupport={() => handleOpenSupportCategory("Emergency Services")}
      />
    </div>
  );
}
