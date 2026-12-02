import { useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  HeartHandshake,
  HelpCircle,
  Lock,
  MapPin,
  PhoneCall,
  RefreshCw,
  RotateCcw,
  Scale,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import { isTelanganaLocation, resolveVerifiedSupportSuggestions } from "../data/supportData";
import {
  ProblemAnalysisResult,
  ProblemAnalyzerMode,
  SectionId,
  SupportCategory,
} from "../types/hersaathi";
import {
  SAMPLE_PROBLEM_SCENARIOS,
  analyzeProblemRuleBased,
} from "../utils/ruleBasedProblemAnalyzer";

interface IdentifyProblemSectionProps {
  onOpenRightsTopic: (topicId: string) => void;
  onOpenSupportCategory: (category: SupportCategory | "All") => void;
  onOpenDigitalSection: (topicId?: string) => void;
  onNavigate: (section: SectionId) => void;
}

type ResultStep = 1 | 2 | 3;

export default function IdentifyProblemSection({
  onOpenRightsTopic,
  onOpenSupportCategory,
  onOpenDigitalSection,
  onNavigate,
}: IdentifyProblemSectionProps) {
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [followUpNotes, setFollowUpNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [fallbackNotice, setFallbackNotice] = useState<string | null>(null);
  const [mode, setMode] = useState<ProblemAnalyzerMode>("live");
  const [geminiConfigured, setGeminiConfigured] = useState<boolean | null>(null);
  const [analysis, setAnalysis] = useState<ProblemAnalysisResult | null>(null);
  const [activeStep, setActiveStep] = useState<ResultStep>(1);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const resultsRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/consent-clarity/status")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { configured?: boolean } | null) => {
        if (active && data && typeof data.configured === "boolean") {
          setGeminiConfigured(data.configured);
        }
      })
      .catch(() => {
        if (active) setGeminiConfigured(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const scrollToResults = () => {
    window.setTimeout(() => {
      resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  };

  const runAnalysis = async (options?: {
    overrideDescription?: string;
    overrideLocation?: string;
    includeFollowUp?: boolean;
    forceDemo?: boolean;
  }) => {
    const textToAnalyze = (options?.overrideDescription ?? description).trim();
    const locToAnalyze = (options?.overrideLocation ?? location).trim();
    const extraFollowUp = options?.includeFollowUp ? followUpNotes.trim() : "";

    if (textToAnalyze.length < 15) {
      setValidationError(
        "Please share a few words about what you are experiencing (at least 15 characters) so we can guide you."
      );
      inputRef.current?.focus();
      return;
    }

    setValidationError(null);
    setFallbackNotice(null);
    setLoading(true);

    if (options?.forceDemo || geminiConfigured === false) {
      const demoResult = analyzeProblemRuleBased(
        extraFollowUp ? `${textToAnalyze}\n\nAdditional details: ${extraFollowUp}` : textToAnalyze,
        locToAnalyze
      );
      setMode("demo");
      setAnalysis(demoResult);
      setActiveStep(1);
      setLoading(false);
      setFallbackNotice(
        geminiConfigured === false
          ? "Live AI is not configured in this environment, so Demo Mode (Rule-Based Guidance) is active. Your description is never stored."
          : "Showing Demo Mode (Rule-Based Guidance). Your description is preserved and never stored."
      );
      scrollToResults();
      return;
    }

    try {
      const response = await fetch("/api/identify-problem/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          description: textToAnalyze,
          location: locToAnalyze || undefined,
          followUpContext: extraFollowUp || undefined,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        const message =
          typeof data?.error === "string"
            ? data.error
            : "Live AI could not respond right now. Switched cleanly to Demo Mode.";
        throw new Error(message);
      }

      setMode("live");
      setAnalysis(data as ProblemAnalysisResult);
      setActiveStep(1);
      scrollToResults();
    } catch (err) {
      // Preserve user's input and gracefully fall back to clearly-labelled Demo Mode
      const reason =
        err instanceof Error && err.message
          ? err.message
          : "Live AI is currently unavailable.";
      const demoResult = analyzeProblemRuleBased(
        extraFollowUp ? `${textToAnalyze}\n\nAdditional details: ${extraFollowUp}` : textToAnalyze,
        locToAnalyze
      );
      setMode("demo");
      setAnalysis(demoResult);
      setActiveStep(1);
      setFallbackNotice(
        `${reason} Your text has been preserved and analysed using Demo Mode (offline rule-based guidance).`
      );
      scrollToResults();
    } finally {
      setLoading(false);
    }
  };

  const handleLoadSample = (sampleDescription: string, sampleLocation?: string) => {
    setDescription(sampleDescription);
    if (sampleLocation !== undefined) {
      setLocation(sampleLocation);
    }
    setFollowUpNotes("");
    setValidationError(null);
    inputRef.current?.focus();
  };

  const handleStartAgain = () => {
    setDescription("");
    setLocation("");
    setFollowUpNotes("");
    setValidationError(null);
    setFallbackNotice(null);
    setAnalysis(null);
    setActiveStep(1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleStepChange = (step: ResultStep) => {
    setActiveStep(step);
    scrollToResults();
  };

  const handleCopy = async (id: string, value: string) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(value);
      } else {
        const temp = document.createElement("textarea");
        temp.value = value;
        temp.style.position = "fixed";
        temp.style.left = "-9999px";
        document.body.appendChild(temp);
        temp.focus();
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
      }
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
    } catch {
      // Ignore copy failure in restricted iframe contexts
    }
  };

  const tailoredSupport = analysis
    ? resolveVerifiedSupportSuggestions({
        recommendedResourceIds: analysis.support.recommendedResourceIds,
        whyByResourceId: analysis.support.whyByResourceId,
        immediateDanger: analysis.concern.immediateDanger,
        location,
        includeTelanganaScw: analysis.support.includeTelanganaScw,
        telanganaScwReason: analysis.support.telanganaScwReason,
      })
    : [];

  return (
    <section aria-labelledby="identify-heading" className="py-8 sm:py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#48143D]/12 pb-6">
        <div className="space-y-2 max-w-2xl">
          <div className="text-xs font-medium text-[#654C5C]">
            Module 01 · AI-Guided Problem Navigator
          </div>
          <h1
            id="identify-heading"
            className="font-display text-3xl sm:text-4xl font-semibold text-[#48143D]"
          >
            Identify My Problem
          </h1>
          <p className="text-sm sm:text-base text-[#654C5C] leading-relaxed">
            Describe what you are facing in your own words. HerSaathi will help identify your concern,
            explain your Indian legal options in simple language, and connect you with verified support.
          </p>
        </div>

        <button
          type="button"
          onClick={handleStartAgain}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#48143D]/20 text-xs font-semibold text-[#48143D] hover:bg-[#F8D8E8]/40 transition-colors self-start md:self-auto cursor-pointer whitespace-nowrap"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Start Again</span>
        </button>
      </div>

      {/* Privacy Notice Banner */}
      <div
        role="note"
        className="rounded-2xl border border-[#8A9A68]/40 bg-[#8A9A68]/10 px-5 py-4 flex items-start gap-3"
      >
        <Lock className="w-4 h-4 text-[#4A5633] shrink-0 mt-0.5" aria-hidden="true" />
        <p className="text-xs sm:text-sm text-[#48143D] leading-relaxed font-medium">
          You do not need to share your name, phone number, address, or other identifying details.
          Share only what you feel comfortable sharing.
        </p>
      </div>

      {/* Free-Text Input Card */}
      <div className="rounded-2xl border border-[#48143D]/14 bg-white p-6 sm:p-8 shadow-sm space-y-6">
        <div className="space-y-1.5">
          <label
            htmlFor="problem-description"
            className="block font-display text-xl sm:text-2xl font-semibold text-[#48143D]"
          >
            Tell us what is happening, in simple words
          </label>
          <p className="text-xs sm:text-sm text-[#654C5C]">
            You do not need to know legal terms or choose a category beforehand. Write freely as if
            talking to a trusted guide.
          </p>
        </div>

        {/* Sample Prompts */}
        <div className="space-y-2">
          <div className="text-xs font-semibold text-[#654C5C]">
            Try an example scenario (optional):
          </div>
          <div className="flex flex-wrap gap-2">
            {SAMPLE_PROBLEM_SCENARIOS.map((sample) => (
              <button
                key={sample.id}
                type="button"
                onClick={() => handleLoadSample(sample.description, sample.location)}
                className="text-left px-3 py-1.5 rounded-lg border border-[#48143D]/15 bg-[#FDF3EF]/80 hover:border-[#902860] hover:bg-[#F8D8E8]/35 text-xs font-medium text-[#48143D] transition-colors cursor-pointer"
              >
                {sample.label}
              </button>
            ))}
          </div>
        </div>

        {/* Textarea */}
        <div className="space-y-2">
          <textarea
            ref={inputRef}
            id="problem-description"
            rows={4}
            maxLength={5000}
            value={description}
            onChange={(e) => {
              setDescription(e.target.value);
              if (validationError) setValidationError(null);
            }}
            placeholder='Example: "I am married and my husband and in-laws are constantly harassing me for money. I am scared to go home."'
            className="w-full rounded-xl border border-[#48143D]/20 bg-[#FDF3EF]/45 px-4 py-3.5 text-sm sm:text-base text-[#2A1624] placeholder:text-[#654C5C]/65 focus:outline-none focus:ring-2 focus:ring-[#902860]/35 focus:border-[#902860] leading-relaxed"
          />
          {validationError && (
            <p role="alert" className="text-xs font-medium text-[#902860]">
              {validationError}
            </p>
          )}
        </div>

        {/* Optional Location Input */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
          <div className="md:col-span-7 space-y-1.5">
            <label
              htmlFor="problem-location"
              className="flex items-center gap-1.5 text-xs font-semibold text-[#48143D]"
            >
              <MapPin className="w-3.5 h-3.5 text-[#902860]" aria-hidden="true" />
              <span>State or City (Optional)</span>
            </label>
            <input
              id="problem-location"
              type="text"
              maxLength={120}
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g., Hyderabad, Telangana (never enter your street address)"
              className="w-full rounded-xl border border-[#48143D]/20 bg-[#FDF3EF]/45 px-4 py-2.5 text-sm text-[#2A1624] placeholder:text-[#654C5C]/65 focus:outline-none focus:ring-2 focus:ring-[#902860]/35 focus:border-[#902860]"
            />
          </div>

          <div className="md:col-span-5 flex flex-wrap sm:flex-nowrap items-center justify-end gap-2.5">
            <button
              type="button"
              disabled={loading}
              onClick={() => runAnalysis({ includeFollowUp: false })}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#902860] hover:bg-[#48143D] disabled:opacity-60 text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" aria-hidden="true" />
                  <span>Analysing Concern...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                  <span>Analyse My Concern</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Results Area */}
      {analysis && (
        <div ref={resultsRef} className="space-y-6 pt-2">
          {/* Mode / Fallback Banner */}
          {fallbackNotice && (
            <div className="rounded-xl border border-[#902860]/25 bg-[#F8D8E8]/45 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="text-xs sm:text-sm text-[#48143D] leading-relaxed">
                <span className="font-bold">Demo Mode (Fallback Active): </span>
                {fallbackNotice}
              </div>
              {geminiConfigured !== false && (
                <button
                  type="button"
                  disabled={loading}
                  onClick={() => runAnalysis({ includeFollowUp: Boolean(followUpNotes.trim()) })}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#48143D]/20 text-xs font-semibold text-[#48143D] hover:border-[#902860] cursor-pointer whitespace-nowrap self-start sm:self-auto"
                >
                  <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Retry Live AI</span>
                </button>
              )}
            </div>
          )}

          {/* Immediate Danger Alert (Prominent whenever triggered) */}
          {analysis.concern.immediateDanger && analysis.safetyGuidance && (
            <div
              role="alert"
              className="rounded-2xl border-2 border-[#902860] bg-gradient-to-br from-[#F8D8E8]/85 via-[#FDF3EF] to-white p-6 space-y-4 shadow-sm"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-xl bg-[#902860] text-white shrink-0">
                    <ShieldAlert className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="space-y-1">
                    <div className="text-xs font-bold uppercase tracking-wider text-[#902860]">
                      Urgent Safety Guidance
                    </div>
                    <h2 className="font-display text-xl font-semibold text-[#48143D]">
                      {analysis.safetyGuidance.headline}
                    </h2>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 shrink-0">
                  <a
                    href="tel:112"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#902860] hover:bg-[#48143D] text-white text-xs font-bold transition-colors whitespace-nowrap"
                  >
                    <PhoneCall className="w-3.5 h-3.5" aria-hidden="true" />
                    <span className="tabular-nums">Call 112 (Emergency)</span>
                  </a>
                  <a
                    href="tel:181"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-[#902860] text-[#48143D] hover:bg-[#F8D8E8]/50 text-xs font-bold transition-colors whitespace-nowrap"
                  >
                    <PhoneCall className="w-3.5 h-3.5 text-[#902860]" aria-hidden="true" />
                    <span className="tabular-nums">Call 181 (Women Helpline)</span>
                  </a>
                </div>
              </div>

              <ul className="space-y-2 pt-1">
                {analysis.safetyGuidance.steps.map((step) => (
                  <li key={step} className="flex items-start gap-2.5 text-sm text-[#48143D]">
                    <AlertTriangle
                      className="w-4 h-4 text-[#902860] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Three-Step Navigator Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div
              role="tablist"
              aria-label="Guidance steps"
              className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 flex-1"
            >
              {[
                { step: 1 as const, label: "STEP 1 — Your Concern" },
                { step: 2 as const, label: "STEP 2 — Your Legal Options" },
                { step: 3 as const, label: "STEP 3 — Find Support" },
              ].map((tab) => {
                const isActive = activeStep === tab.step;
                return (
                  <button
                    key={tab.step}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleStepChange(tab.step)}
                    className={`px-4 py-3 rounded-xl border text-left text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                      isActive
                        ? "bg-[#48143D] text-white border-[#48143D]"
                        : "bg-white text-[#48143D] border-[#48143D]/15 hover:border-[#902860]/50"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="text-xs font-medium text-[#654C5C] px-3 py-1.5 rounded-lg bg-white border border-[#48143D]/12 self-start sm:self-auto whitespace-nowrap">
              {mode === "live" ? "Live AI Analysis" : "Demo Mode (Rule-Based)"}
            </div>
          </div>

          {/* STEP 1 — Your Concern */}
          {activeStep === 1 && (
            <div
              role="tabpanel"
              className="rounded-2xl border border-[#48143D]/15 bg-white p-6 sm:p-8 space-y-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-[#48143D]/10 pb-5">
                <div className="space-y-1.5">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#902860]">
                    STEP 1 — Your Concern
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#48143D]">
                    {analysis.concern.primaryCategory}
                  </h2>
                </div>

                <div
                  className={`px-3.5 py-1.5 rounded-lg border text-xs font-semibold self-start whitespace-nowrap ${
                    analysis.concern.immediateDanger
                      ? "bg-[#F8D8E8] border-[#902860]/40 text-[#48143D]"
                      : "bg-[#8A9A68]/15 border-[#8A9A68]/40 text-[#4A5633]"
                  }`}
                >
                  {analysis.concern.immediateDanger
                    ? "Safety Check: Possible Immediate Risk"
                    : "Safety Check: No Immediate Emergency Mentioned"}
                </div>
              </div>

              {analysis.concern.secondaryConcerns.length > 0 && (
                <div className="space-y-2">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#654C5C]">
                    Possible Overlapping / Secondary Concerns
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {analysis.concern.secondaryConcerns.map((item) => (
                      <span
                        key={item}
                        className="px-3 py-1.5 rounded-lg bg-[#FDF3EF] border border-[#48143D]/15 text-xs font-medium text-[#48143D]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="space-y-2">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#654C5C]">
                  What You May Be Experiencing
                </h3>
                <p className="text-sm sm:text-base text-[#2A1624] leading-relaxed">
                  {analysis.concern.plainExplanation}
                </p>
              </div>

              <div className="rounded-xl border border-[#48143D]/12 bg-[#FDF3EF]/75 p-4 space-y-1">
                <div className="text-xs font-semibold text-[#48143D]">Safety Assessment</div>
                <p className="text-xs sm:text-sm text-[#654C5C] leading-relaxed">
                  {analysis.concern.dangerAssessment}
                </p>
              </div>

              {analysis.concern.followUpQuestions.length > 0 && (
                <div className="rounded-xl border border-[#48143D]/14 bg-[#FDF3EF]/50 p-5 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#48143D]">
                    <HelpCircle className="w-4 h-4 text-[#902860]" aria-hidden="true" />
                    <span>Helpful Questions to Consider (Optional)</span>
                  </div>
                  <ul className="space-y-1.5 text-sm text-[#48143D]/90 list-disc pl-5">
                    {analysis.concern.followUpQuestions.map((q) => (
                      <li key={q} className="leading-relaxed">
                        {q}
                      </li>
                    ))}
                  </ul>
                  <div className="pt-2 space-y-2">
                    <label
                      htmlFor="followup-notes"
                      className="block text-xs font-medium text-[#654C5C]"
                    >
                      If you wish, add brief context here to refine your options (still anonymous):
                    </label>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        id="followup-notes"
                        type="text"
                        maxLength={600}
                        value={followUpNotes}
                        onChange={(e) => setFollowUpNotes(e.target.value)}
                        placeholder="Optional extra context..."
                        className="flex-1 rounded-xl border border-[#48143D]/20 bg-white px-3.5 py-2 text-sm text-[#2A1624] focus:outline-none focus:ring-2 focus:ring-[#902860]/30"
                      />
                      <button
                        type="button"
                        disabled={loading || !followUpNotes.trim()}
                        onClick={() => runAnalysis({ includeFollowUp: true })}
                        className="px-4 py-2 rounded-xl border border-[#48143D]/25 bg-white hover:bg-[#F8D8E8]/40 disabled:opacity-50 text-xs font-semibold text-[#48143D] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Refine Analysis
                      </button>
                    </div>
                  </div>
                </div>
              )}

              <div className="pt-4 border-t border-[#48143D]/10 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={handleStartAgain}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#48143D]/20 text-xs sm:text-sm font-semibold text-[#48143D] hover:bg-[#FDF3EF] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  <span>Start Again</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleStepChange(2)}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#902860] hover:bg-[#48143D] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Explore Legal Options</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2 — Your Legal Options */}
          {activeStep === 2 && (
            <div
              role="tabpanel"
              className="rounded-2xl border border-[#48143D]/15 bg-white p-6 sm:p-8 space-y-6"
            >
              <div className="space-y-1.5 border-b border-[#48143D]/10 pb-5">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#902860]">
                  STEP 2 — Your Legal Options
                </div>
                <div className="flex items-center gap-2.5">
                  <Scale className="w-6 h-6 text-[#902860] shrink-0" aria-hidden="true" />
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#48143D]">
                    Understanding Your Legal Options
                  </h2>
                </div>
                <p className="text-sm sm:text-base text-[#654C5C] leading-relaxed pt-1">
                  {analysis.legalOptions.overview}
                </p>
              </div>

              {/* Relevant Indian Laws */}
              <div className="space-y-3">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#654C5C]">
                  Relevant Indian Laws & Provisions
                </h3>
                <div className="space-y-3">
                  {analysis.legalOptions.relevantLaws.map((law) => {
                    const verified = law.verificationStatus === "Verified Core Statute";
                    return (
                      <div
                        key={`${law.lawName}-${law.sectionsOrProvisions}`}
                        className="rounded-xl border border-[#48143D]/14 bg-[#FDF3EF]/60 p-4 sm:p-5 space-y-2"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <div className="font-display text-lg font-semibold text-[#48143D]">
                            {law.lawName}
                          </div>
                          <span
                            className={`text-xs font-semibold px-2.5 py-1 rounded-md border self-start sm:self-auto whitespace-nowrap ${
                              verified
                                ? "bg-[#8A9A68]/15 border-[#8A9A68]/40 text-[#4A5633]"
                                : "bg-[#F8D8E8]/60 border-[#902860]/35 text-[#48143D]"
                            }`}
                          >
                            {law.verificationStatus}
                          </span>
                        </div>
                        <div className="text-xs font-semibold text-[#902860]">
                          {law.sectionsOrProvisions}
                        </div>
                        <p className="text-sm text-[#2A1624] leading-relaxed">
                          {law.simpleExplanation}
                        </p>
                        <p className="text-xs text-[#654C5C] italic">{law.verificationNote}</p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Remedies + Where to Approach */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="rounded-xl border border-[#48143D]/12 bg-[#FDF3EF]/50 p-5 space-y-3">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#48143D]">
                    Possible Legal Remedies & Options
                  </h3>
                  <ul className="space-y-2">
                    {analysis.legalOptions.possibleRemedies.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#2A1624] leading-relaxed"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-[#4A5633] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-[#48143D]/12 bg-[#FDF3EF]/50 p-5 space-y-3">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#48143D]">
                    Where You May Approach for Assistance
                  </h3>
                  <ul className="space-y-2">
                    {analysis.legalOptions.whereToApproach.map((place) => (
                      <li
                        key={place}
                        className="flex items-start gap-2.5 text-sm text-[#2A1624] leading-relaxed"
                      >
                        <ArrowRight
                          className="w-4 h-4 text-[#902860] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{place}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Practical Next Steps */}
              <div className="space-y-3">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#654C5C]">
                  Practical Next Steps
                </h3>
                <ul className="space-y-2.5">
                  {analysis.legalOptions.practicalNextSteps.map((step) => (
                    <li
                      key={step}
                      className="flex items-start gap-2.5 text-sm text-[#48143D] leading-relaxed"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-[#902860] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Legal Information vs Advice Disclaimer */}
              <div className="rounded-xl border border-[#48143D]/15 bg-[#F8D8E8]/35 px-4 py-3.5 text-xs sm:text-sm text-[#48143D] leading-relaxed">
                {analysis.legalOptions.disclaimer}
              </div>

              {/* Cross-module Links + Step Navigation */}
              <div className="pt-4 border-t border-[#48143D]/10 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => onOpenRightsTopic(analysis.legalOptions.relatedRightsTopicId)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#48143D]/20 bg-white hover:bg-[#F8D8E8]/40 text-xs sm:text-sm font-semibold text-[#48143D] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Read Full Guide in Know Rights</span>
                  </button>

                  {analysis.legalOptions.relatedDigitalTopicId && (
                    <button
                      type="button"
                      onClick={() =>
                        onOpenDigitalSection(analysis.legalOptions.relatedDigitalTopicId)
                      }
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#8A9A68]/50 bg-[#8A9A68]/15 hover:bg-[#8A9A68]/25 text-xs sm:text-sm font-semibold text-[#48143D] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>Open DigitalRaksha Checklist</span>
                    </button>
                  )}

                  {analysis.legalOptions.suggestConsentClarity && (
                    <button
                      type="button"
                      onClick={() => onNavigate("consentclarity")}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#48143D]/20 bg-white hover:border-[#902860] text-xs sm:text-sm font-semibold text-[#48143D] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>Check App Privacy in ConsentClarity</span>
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => handleStepChange(3)}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#902860] hover:bg-[#48143D] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Find Support</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3 — Find Support */}
          {activeStep === 3 && (
            <div
              role="tabpanel"
              className="rounded-2xl border border-[#48143D]/15 bg-white p-6 sm:p-8 space-y-6"
            >
              <div className="space-y-1.5 border-b border-[#48143D]/10 pb-5">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#902860]">
                  STEP 3 — Find Support
                </div>
                <div className="flex items-center gap-2.5">
                  <HeartHandshake className="w-6 h-6 text-[#902860] shrink-0" aria-hidden="true" />
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#48143D]">
                    Verified Support Channels for You
                  </h2>
                </div>
                <p className="text-xs sm:text-sm text-[#654C5C] leading-relaxed pt-1">
                  {location.trim()
                    ? isTelanganaLocation(location)
                      ? `Showing verified pan-India helplines plus Telangana State Commission for Women (TGSCW) details for "${location.trim()}".`
                      : `Showing verified pan-India helplines and statutory services relevant to "${location.trim()}". Dial 181 or 15100 to connect with your local district centre or DLSA.`
                    : analysis.support.locationNote}
                </p>
              </div>

              {/* Optional State/City Tailor Inside Step 3 */}
              <div className="rounded-xl border border-[#48143D]/12 bg-[#FDF3EF]/70 p-4 flex flex-col sm:flex-row sm:items-center gap-3">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#48143D] shrink-0">
                  <MapPin className="w-4 h-4 text-[#902860]" aria-hidden="true" />
                  <span>Filter by State / City (Optional):</span>
                </div>
                <input
                  type="text"
                  maxLength={120}
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g., Hyderabad, Telangana"
                  aria-label="Optional state or city to tailor support options"
                  className="flex-1 rounded-lg border border-[#48143D]/20 bg-white px-3 py-2 text-xs sm:text-sm text-[#2A1624] focus:outline-none focus:ring-2 focus:ring-[#902860]/30"
                />
              </div>

              {/* Support Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {tailoredSupport.map((item) => (
                  <article
                    key={item.id}
                    className="rounded-2xl border border-[#48143D]/14 bg-[#FDF3EF]/55 p-5 flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#902860]">
                          {item.verifiedType}
                        </span>
                        <span className="text-[11px] text-[#654C5C]">{item.coverage}</span>
                      </div>

                      <h3 className="font-display text-lg font-semibold text-[#48143D] leading-snug">
                        {item.name}
                      </h3>

                      <p className="text-xs sm:text-sm text-[#2A1624] leading-relaxed">
                        <strong className="font-semibold text-[#48143D]">Why it helps: </strong>
                        {item.whyItHelps}
                      </p>

                      <div className="text-xs text-[#654C5C] space-y-0.5">
                        <div>Hours: {item.hours}</div>
                        {item.email && (
                          <div>
                            Email:{" "}
                            <a
                              href={`mailto:${item.email}`}
                              className="text-[#902860] underline hover:text-[#48143D]"
                            >
                              {item.email}
                            </a>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-[#48143D]/10 flex flex-wrap items-center gap-2">
                      {item.phone && (
                        <>
                          <a
                            href={`tel:${item.phone.replace(/[^0-9+]/g, "")}`}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#902860] hover:bg-[#48143D] text-white text-xs font-semibold transition-colors whitespace-nowrap"
                          >
                            <PhoneCall className="w-3.5 h-3.5" aria-hidden="true" />
                            <span className="tabular-nums">Call {item.phone}</span>
                          </a>

                          <button
                            type="button"
                            onClick={() => handleCopy(item.id, item.phone!)}
                            className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-[#48143D]/20 bg-white hover:border-[#902860] text-xs font-medium text-[#48143D] transition-colors cursor-pointer whitespace-nowrap"
                          >
                            {copiedId === item.id ? (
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
                        </>
                      )}

                      {item.officialUrl && (
                        <a
                          href={item.officialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-[#48143D]/20 bg-white hover:border-[#902860] text-xs font-semibold text-[#48143D] transition-colors whitespace-nowrap"
                        >
                          <span>{item.urlLabel || "Official Portal"}</span>
                          <ExternalLink className="w-3 h-3" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </article>
                ))}
              </div>

              <div className="pt-4 border-t border-[#48143D]/10 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => onOpenSupportCategory("All")}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#48143D]/25 bg-white hover:bg-[#F8D8E8]/40 text-xs sm:text-sm font-semibold text-[#48143D] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Browse Full Support Directory</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={handleStartAgain}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#48143D] hover:bg-[#902860] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  <span>Start Again</span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
