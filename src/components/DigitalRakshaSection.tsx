import { CheckSquare, Square, ExternalLink, AlertCircle, RotateCcw, ArrowRight } from "lucide-react";
import { DIGITAL_RAKSHA_TOPICS } from "../data/digitalRakshaData";
import { SectionId } from "../types/hersaathi";

interface DigitalRakshaSectionProps {
  selectedTopicId: string;
  onSelectTopic: (id: string) => void;
  checkedItems: Record<string, boolean>;
  onToggleItem: (id: string) => void;
  onResetChecklist: () => void;
  onNavigate: (section: SectionId) => void;
}

export default function DigitalRakshaSection({
  selectedTopicId,
  onSelectTopic,
  checkedItems,
  onToggleItem,
  onResetChecklist,
  onNavigate,
}: DigitalRakshaSectionProps) {
  const activeTopic =
    DIGITAL_RAKSHA_TOPICS.find((t) => t.id === selectedTopicId) ?? DIGITAL_RAKSHA_TOPICS[0];

  const totalItems = DIGITAL_RAKSHA_TOPICS.reduce((sum, t) => sum + t.checklist.length, 0);
  const completedCount = Object.values(checkedItems).filter(Boolean).length;

  const toggleItem = onToggleItem;
  const resetChecklist = onResetChecklist;

  return (
    <section aria-labelledby="digital-heading" className="py-8 sm:py-10 space-y-10">
      {/* Header Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch border-b border-[#48143D]/12 pb-8">
        <div className="lg:col-span-7 flex flex-col justify-center space-y-4">
          <div className="text-xs font-medium text-[#654C5C]">
            Module 04 · DigitalRaksha Cyber Safety Hub
          </div>
          <h1
            id="digital-heading"
            className="font-display text-3xl sm:text-4xl font-semibold text-[#48143D]"
          >
            DigitalRaksha — Protect Myself
          </h1>
          <p className="text-sm sm:text-base text-[#654C5C] leading-relaxed max-w-2xl">
            Practical, calm digital safety actions for handling online harassment, preventing UPI
            and loan app scams, locking down phone privacy, and safeguarding your digital identity.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <div className="text-xs font-semibold text-[#48143D] tabular-nums">
              Safety checklist progress: {completedCount} of {totalItems} steps reviewed
            </div>
            {completedCount > 0 && (
              <button
                type="button"
                onClick={resetChecklist}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#902860] hover:text-[#48143D] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Clear checks</span>
              </button>
            )}
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="h-full rounded-2xl overflow-hidden border border-[#48143D]/12 bg-[#FAF0EC]">
            <img
              src="/src/assets/images/regenerated_image_1796144896286.png"
              alt="Digital Safety illustration highlighting Protect Your Data, Safe Browsing, Stop Online Harassment, Understand Consent, Beware of Scams, and Secure Your Account"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Topic Selector Tabs */}
      <div
        role="tablist"
        aria-label="DigitalRaksha safety topics"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
      >
        {DIGITAL_RAKSHA_TOPICS.map((topic, idx) => {
          const isSelected = topic.id === activeTopic.id;
          const doneInTopic = topic.checklist.filter((item) => checkedItems[item.id]).length;
          return (
            <button
              key={topic.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => onSelectTopic(topic.id)}
              className={`text-left rounded-xl p-4 border transition-colors cursor-pointer ${
                isSelected
                  ? "bg-[#48143D] text-white border-[#48143D]"
                  : "bg-white text-[#48143D] border-[#48143D]/12 hover:border-[#902860]/50"
              }`}
            >
              <div
                className={`text-xs font-medium tabular-nums mb-1 ${
                  isSelected ? "text-[#F8D8E8]" : "text-[#654C5C]"
                }`}
              >
                0{idx + 1} · {doneInTopic}/{topic.checklist.length} checked
              </div>
              <div className="font-display text-base font-semibold leading-snug">
                {topic.title}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Topic Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Overview & Interactive Checklist */}
        <div className="lg:col-span-7 rounded-2xl border border-[#48143D]/12 bg-white p-6 sm:p-8 space-y-6">
          <div className="space-y-2 border-b border-[#48143D]/10 pb-5">
            <div className="text-xs font-medium text-[#902860]">{activeTopic.subtitle}</div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#48143D]">
              {activeTopic.title}
            </h2>
            <p className="text-sm sm:text-base text-[#48143D]/90 leading-relaxed">
              {activeTopic.overview}
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#654C5C]">
              Actionable Safety Checklist (Saved in current session only)
            </h3>
            <div className="space-y-3">
              {activeTopic.checklist.map((item) => {
                const isChecked = Boolean(checkedItems[item.id]);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-pressed={isChecked}
                    className={`w-full text-left rounded-xl border p-4 transition-colors flex items-start gap-3 cursor-pointer ${
                      isChecked
                        ? "bg-[#8A9A68]/12 border-[#8A9A68]/45"
                        : "bg-[#FDF3EF]/60 border-[#48143D]/12 hover:border-[#902860]/40"
                    }`}
                  >
                    {isChecked ? (
                      <CheckSquare
                        className="w-5 h-5 text-[#4A5633] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    ) : (
                      <Square
                        className="w-5 h-5 text-[#902860] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    )}
                    <div className="space-y-1">
                      <div
                        className={`text-sm font-semibold leading-snug ${
                          isChecked ? "text-[#48143D]/75 line-through" : "text-[#48143D]"
                        }`}
                      >
                        {item.text}
                      </div>
                      <div className="text-xs text-[#654C5C] leading-relaxed">{item.tip}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Risks & Official Reporting Resources */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl border border-[#48143D]/12 bg-[#FAF0EC] p-6 space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#48143D]">
              <AlertCircle className="w-4 h-4 text-[#902860]" aria-hidden="true" />
              <span>Common Pitfalls to Avoid</span>
            </div>
            <ul className="space-y-2.5 text-sm text-[#48143D]/90 list-disc pl-4 leading-relaxed">
              {activeTopic.keyRisks.map((risk) => (
                <li key={risk}>{risk}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#48143D]/12 bg-white p-6 space-y-4">
            <h3 className="font-display text-xl font-semibold text-[#48143D]">
              Official Reporting Resources
            </h3>
            <div className="space-y-3">
              {activeTopic.reportingSteps.map((step) => (
                <div
                  key={step.label}
                  className="rounded-xl border border-[#48143D]/10 bg-[#FDF3EF]/60 p-4 space-y-1.5"
                >
                  <div className="text-sm font-semibold text-[#48143D]">{step.label}</div>
                  <p className="text-xs text-[#654C5C] leading-relaxed">{step.detail}</p>
                  {step.url && (
                    <a
                      href={step.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 pt-1 text-xs font-semibold text-[#902860] hover:text-[#48143D]"
                    >
                      <span>Open official portal</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-[#48143D]/10">
              <button
                type="button"
                onClick={() => onNavigate("consentclarity")}
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#902860] hover:text-[#48143D] cursor-pointer"
              >
                <span>Unsure about an app&apos;s permissions? Check it in ConsentClarity</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
