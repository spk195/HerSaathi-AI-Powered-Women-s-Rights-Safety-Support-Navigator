import { useState, useMemo } from "react";
import { Search, ExternalLink, BookOpen, CheckCircle2 } from "lucide-react";
import { RIGHTS_TOPICS } from "../data/rightsData";
import { SectionId } from "../types/hersaathi";

interface KnowRightsSectionProps {
  selectedTopicId: string;
  onSelectTopic: (topicId: string) => void;
  onNavigate: (section: SectionId) => void;
}

export default function KnowRightsSection({
  selectedTopicId,
  onSelectTopic,
  onNavigate,
}: KnowRightsSectionProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredTopics = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return RIGHTS_TOPICS;
    return RIGHTS_TOPICS.filter(
      (topic) =>
        topic.title.toLowerCase().includes(q) ||
        topic.categoryLabel.toLowerCase().includes(q) ||
        topic.plainSummary.toLowerCase().includes(q) ||
        topic.keyLaws.some((law) => law.toLowerCase().includes(q)) ||
        topic.whatItMeansForYou.some((point) => point.toLowerCase().includes(q))
    );
  }, [searchQuery]);

  const activeTopic =
    filteredTopics.find((t) => t.id === selectedTopicId) ??
    filteredTopics[0] ??
    RIGHTS_TOPICS[0];

  return (
    <section aria-labelledby="rights-heading" className="py-8 sm:py-10 space-y-10">
      {/* Header Split with Editorial Image */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch border-b border-[#48143D]/12 pb-8">
        <div className="lg:col-span-7 flex flex-col justify-center space-y-4">
          <div className="text-xs font-medium text-[#654C5C]">
            Module 02 · Plain-English Indian Legal Literacy
          </div>
          <h1
            id="rights-heading"
            className="font-display text-3xl sm:text-4xl font-semibold text-[#48143D]"
          >
            Know My Rights
          </h1>
          <p className="text-sm sm:text-base text-[#654C5C] leading-relaxed max-w-2xl">
            Laws can feel intimidating when written in dense legal language. Here is a clear,
            accurate overview of key protections available to women in India, paired with official
            government references.
          </p>

          <div className="relative max-w-md pt-1">
            <Search
              className="w-4 h-4 text-[#654C5C] absolute left-3.5 top-1/2 -translate-y-1/2 mt-0.5 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search laws, POSH, Streedhan, 15100, cyber..."
              aria-label="Search legal rights topics"
              className="w-full pl-10 pr-16 py-2.5 rounded-xl border border-[#48143D]/20 bg-white text-sm text-[#48143D] placeholder:text-[#654C5C]/70 focus:outline-none focus:border-[#902860]"
            />
            {searchQuery.length > 0 && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 mt-0.5 text-xs font-semibold text-[#902860] hover:text-[#48143D] cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="h-full rounded-2xl overflow-hidden border border-[#48143D]/12 bg-[#FAF0EC]">
            <img
              src="/src/assets/images/regenerated_image_1796146247472.png"
              alt="Know My Rights illustration highlighting Workplace Rights (POSH), Safety at Home (Domestic Violence), Digital Rights & Privacy, Free Legal Aid & Access to Justice, Constitutional Rights & Police Safeguards, and Property, Inheritance, Streedhan"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Main Content Layout: Topic Index + Reading Canvas */}
      {filteredTopics.length === 0 ? (
        <div className="rounded-2xl border border-[#48143D]/12 bg-white p-8 text-center space-y-3">
          <p className="text-base font-medium text-[#48143D]">
            No legal topics matched &ldquo;{searchQuery}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => setSearchQuery("")}
            className="px-4 py-2 rounded-lg bg-[#902860] text-white text-xs font-semibold hover:bg-[#48143D] transition-colors cursor-pointer"
          >
            Show All Rights Topics
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Rail Topic List */}
          <aside className="lg:col-span-4 space-y-2" aria-label="Legal rights topics">
            {filteredTopics.map((topic, index) => {
              const isSelected = topic.id === activeTopic.id;
              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => onSelectTopic(topic.id)}
                  aria-current={isSelected ? "true" : undefined}
                  className={`w-full text-left px-4 py-3.5 rounded-xl border transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-[#48143D] text-white border-[#48143D]"
                      : "bg-white text-[#48143D] border-[#48143D]/12 hover:border-[#902860]/45"
                  }`}
                >
                  <div
                    className={`text-xs font-medium tabular-nums mb-0.5 ${
                      isSelected ? "text-[#F8D8E8]" : "text-[#654C5C]"
                    }`}
                  >
                    0{index + 1} · {topic.categoryLabel}
                  </div>
                  <div className="font-display text-base font-semibold leading-snug">
                    {topic.title}
                  </div>
                </button>
              );
            })}
          </aside>

          {/* Right Detailed Reading Pane */}
          <article className="lg:col-span-8 rounded-2xl border border-[#48143D]/12 bg-white p-6 sm:p-8 space-y-7">
            <div className="space-y-3 border-b border-[#48143D]/10 pb-5">
              <div className="flex items-center gap-2 text-xs font-medium text-[#654C5C]">
                <BookOpen className="w-3.5 h-3.5 text-[#902860]" aria-hidden="true" />
                <span>{activeTopic.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span>Indian Statutory Overview</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#48143D]">
                {activeTopic.title}
              </h2>
              <p className="text-sm sm:text-base text-[#48143D]/90 leading-relaxed">
                {activeTopic.plainSummary}
              </p>
            </div>

            {/* Key Indian Laws */}
            <div className="space-y-2.5">
              <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#654C5C]">
                Relevant Indian Laws
              </h3>
              <ul className="space-y-1.5 text-sm text-[#48143D] bg-[#FAF0EC] rounded-xl p-4 border border-[#48143D]/10">
                {activeTopic.keyLaws.map((law) => (
                  <li key={law} className="leading-relaxed">
                    {law}
                  </li>
                ))}
              </ul>
            </div>

            {/* What It Means For You */}
            <div className="space-y-3">
              <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#654C5C]">
                What This Means in Simple Terms
              </h3>
              <ul className="space-y-3">
                {activeTopic.whatItMeansForYou.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#48143D]/90">
                    <CheckCircle2
                      className="w-4 h-4 text-[#902860] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Practical First Steps */}
            <div className="space-y-2.5 rounded-xl bg-[#8A9A68]/10 border border-[#8A9A68]/30 p-5">
              <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#3F4A29]">
                Practical First Steps
              </h3>
              <ol className="space-y-2 list-decimal pl-5 text-sm text-[#48143D] leading-relaxed">
                {activeTopic.practicalFirstSteps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </div>

            {/* Official Government Sources */}
            <div className="pt-4 border-t border-[#48143D]/10 space-y-3">
              <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#654C5C]">
                Official Government Sources
              </h3>
              <div className="flex flex-wrap gap-3">
                {activeTopic.officialSources.map((src) => (
                  <a
                    key={src.url}
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#48143D]/20 bg-[#FDF3EF] hover:border-[#902860] text-xs font-semibold text-[#48143D] hover:text-[#902860] transition-colors"
                  >
                    <span>{src.label}</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </a>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-3 text-xs text-[#654C5C]">
                <span>
                  Educational information only — for formal legal advice, contact NALSA (15100).
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate("support")}
                  className="font-semibold text-[#902860] hover:text-[#48143D] underline underline-offset-4 cursor-pointer"
                >
                  Find Support Contacts
                </button>
              </div>
            </div>
          </article>
        </div>
      )}
    </section>
  );
}
