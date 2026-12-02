import { useState, useMemo } from "react";
import { Search, Copy, Check, ExternalLink, Phone } from "lucide-react";
import { SUPPORT_RESOURCES } from "../data/supportData";
import { SupportCategory } from "../types/hersaathi";

interface FindSupportSectionProps {
  selectedCategory: SupportCategory | "All";
  onSelectCategory: (cat: SupportCategory | "All") => void;
}

const CATEGORIES: (SupportCategory | "All")[] = [
  "All",
  "Women Helplines",
  "Legal Aid",
  "Cybercrime Support",
  "NGOs & Community",
  "Emergency Services",
];

export default function FindSupportSection({
  selectedCategory,
  onSelectCategory,
}: FindSupportSectionProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredResources = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SUPPORT_RESOURCES.filter((item) => {
      const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.coverage.toLowerCase().includes(q) ||
        (item.phone && item.phone.toLowerCase().includes(q)) ||
        item.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  const handleCopy = async (id: string, phone: string) => {
    let copied = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(phone);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied) {
      try {
        const textarea = document.createElement("textarea");
        textarea.value = phone;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        copied = document.execCommand("copy");
        document.body.removeChild(textarea);
      } catch {
        copied = false;
      }
    }

    if (copied) {
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
    }
  };

  return (
    <section aria-labelledby="support-heading" className="py-8 sm:py-10 space-y-8">
      {/* Header */}
      <div className="space-y-3 border-b border-[#48143D]/12 pb-6">
        <div className="text-xs font-medium text-[#654C5C]">
          Module 03 · Verified Support Directory
        </div>
        <h1
          id="support-heading"
          className="font-display text-3xl sm:text-4xl font-semibold text-[#48143D]"
        >
          Find My Support
        </h1>
        <p className="text-sm sm:text-base text-[#654C5C] leading-relaxed max-w-2xl">
          Verified government helplines, statutory commissions, free legal aid authorities,
          cybercrime portals, and established women&apos;s support organisations across India.
        </p>
      </div>

      {/* Search + Segmented Category Filter */}
      <div className="space-y-4">
        <div className="flex flex-col md:flex-row gap-4 md:items-center justify-between">
          <div className="relative w-full md:max-w-md">
            <Search
              className="w-4 h-4 text-[#654C5C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search helpline, 181, legal aid, cybercrime, NGO..."
              aria-label="Search support directory"
              className="w-full pl-10 pr-16 py-2.5 rounded-xl border border-[#48143D]/20 bg-white text-sm text-[#48143D] placeholder:text-[#654C5C]/70 focus:outline-none focus:border-[#902860]"
            />
            {searchQuery.length > 0 && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#902860] hover:text-[#48143D] cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>

          <div className="text-xs font-medium text-[#654C5C] tabular-nums">
            Showing {filteredResources.length} of {SUPPORT_RESOURCES.length} verified listings
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Filter support resources by category"
          className="flex flex-wrap gap-2"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectCategory(category)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? "bg-[#902860] text-white"
                    : "bg-white border border-[#48143D]/15 text-[#48143D] hover:border-[#902860]/50"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Directory Grid */}
      {filteredResources.length === 0 ? (
        <div className="rounded-2xl border border-[#48143D]/12 bg-white p-8 text-center space-y-3">
          <p className="text-base font-medium text-[#48143D]">
            No support listings matched your search.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              onSelectCategory("All");
            }}
            className="px-4 py-2 rounded-lg bg-[#902860] text-white text-xs font-semibold hover:bg-[#48143D] transition-colors cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredResources.map((item) => {
            const isCopied = copiedId === item.id;
            return (
              <article
                key={item.id}
                className="rounded-2xl border border-[#48143D]/12 bg-white p-6 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#654C5C]">
                    <span className="font-medium text-[#902860]">{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.verifiedType}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.hours}</span>
                  </div>

                  <h2 className="font-display text-xl font-semibold text-[#48143D] leading-snug">
                    {item.name}
                  </h2>

                  <p className="text-sm text-[#654C5C] leading-relaxed">{item.description}</p>

                  <div className="text-xs text-[#48143D]/80">
                    Coverage: <span className="font-medium">{item.coverage}</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#48143D]/10 flex flex-wrap items-center justify-between gap-3">
                  {item.phone ? (
                    <div className="flex items-center gap-2">
                      <a
                        href={`tel:${item.phone}`}
                        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#48143D] hover:bg-[#902860] text-white text-xs font-semibold tabular-nums transition-colors whitespace-nowrap"
                      >
                        <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>Call {item.phone}</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => handleCopy(item.id, item.phone!)}
                        aria-label={`Copy ${item.phone}`}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#48143D]/20 bg-[#FDF3EF] hover:border-[#902860] text-xs font-medium text-[#48143D] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        {isCopied ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#4A5633]" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  ) : (
                    <span className="text-xs font-medium text-[#654C5C]">
                      Online portal &amp; intake
                    </span>
                  )}

                  <a
                    href={item.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#902860] hover:text-[#48143D] transition-colors whitespace-nowrap"
                  >
                    <span>{item.urlLabel}</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
