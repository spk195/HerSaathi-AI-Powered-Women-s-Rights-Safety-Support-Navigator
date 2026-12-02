import { useEffect, useState } from "react";
import {
  FileSearch,
  ShieldAlert,
  CheckCircle2,
  AlertTriangle,
  HelpCircle,
  Loader2,
  Lock,
  Plus,
  RefreshCw,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import {
  COMMON_APP_PURPOSES,
  COMMON_PERMISSIONS,
  CONSENT_SAMPLES,
} from "../data/consentSamples";
import {
  ConsentAnalysisResult,
  StandalonePermissionResult,
} from "../types/hersaathi";
import {
  analyzePrivacyNoticeRuleBased,
  evaluatePermissionsRuleBased,
} from "../utils/ruleBasedConsentAnalyzer";

type ActiveTab = "policy" | "permissions";
type AnalysisMode = "live" | "demo";

const DEMO_MODE_LABEL = "Demonstration Mode – Rule-Based Analysis";

function VerdictBadge({ verdict }: { verdict: "Necessary" | "Optional" | "Red Flag" }) {
  if (verdict === "Necessary") {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3F4A29]">
        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>Necessary for purpose</span>
      </span>
    );
  }
  if (verdict === "Optional") {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#654C5C]">
        <HelpCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>Optional / Situational</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#902860]">
      <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <span>Red Flag / Excessive</span>
    </span>
  );
}

export default function ConsentClaritySection() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("policy");
  const [analysisMode, setAnalysisMode] = useState<AnalysisMode>("live");
  const [quotaExhaustedNotice, setQuotaExhaustedNotice] = useState(false);

  // Privacy Notice Analyser state (preserved across mode switches and errors)
  const [noticeText, setNoticeText] = useState("");
  const [policyPurpose, setPolicyPurpose] = useState("");
  const [loadedSampleId, setLoadedSampleId] = useState<string | null>(null);
  const [isAnalyzingPolicy, setIsAnalyzingPolicy] = useState(false);
  const [policyError, setPolicyError] = useState<string | null>(null);
  const [policyErrorCode, setPolicyErrorCode] = useState<string | null>(null);
  const [policyResult, setPolicyResult] = useState<ConsentAnalysisResult | null>(null);
  const [policyResultMode, setPolicyResultMode] = useState<AnalysisMode | null>(null);

  // Permission vs Purpose Checker state (preserved across mode switches and errors)
  const [checkerPurpose, setCheckerPurpose] = useState(COMMON_APP_PURPOSES[1]);
  const [customPurpose, setCustomPurpose] = useState("");
  const [availablePermissions, setAvailablePermissions] = useState<string[]>(COMMON_PERMISSIONS);
  const [customPermissionInput, setCustomPermissionInput] = useState("");
  const [selectedPermissions, setSelectedPermissions] = useState<string[]>([
    "Precise GPS Location",
    "Contacts / Phonebook",
    "SMS / Text Messages",
  ]);
  const [isCheckingPermissions, setIsCheckingPermissions] = useState(false);
  const [permissionError, setPermissionError] = useState<string | null>(null);
  const [permissionErrorCode, setPermissionErrorCode] = useState<string | null>(null);
  const [permissionResult, setPermissionResult] =
    useState<StandalonePermissionResult | null>(null);
  const [permissionResultMode, setPermissionResultMode] = useState<AnalysisMode | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/consent-clarity/status")
      .then((res) => res.json())
      .then((data: { configured?: boolean }) => {
        if (!active) return;
        if (!data.configured) {
          setAnalysisMode("demo");
        }
      })
      .catch(() => {
        // Keep default live mode; errors on submit will offer Rule-Based Demonstration
      });
    return () => {
      active = false;
    };
  }, []);

  const loadSample = (sampleId: string) => {
    const sample = CONSENT_SAMPLES.find((s) => s.id === sampleId);
    if (!sample) return;
    setNoticeText(sample.noticeText);
    setPolicyPurpose(sample.appPurpose);
    setLoadedSampleId(sample.id);
    setPolicyError(null);
    setPolicyErrorCode(null);
  };

  const runPolicyAnalysis = async (modeToUse: AnalysisMode) => {
    if (noticeText.trim().length < 25) {
      setPolicyError(
        "Please paste at least a short paragraph of a privacy policy, consent screen, or app permission notice (25+ characters)."
      );
      setPolicyErrorCode(null);
      return;
    }

    setPolicyError(null);
    setPolicyErrorCode(null);

    if (modeToUse === "demo") {
      const ruleResult = analyzePrivacyNoticeRuleBased(
        noticeText,
        policyPurpose.trim() || undefined
      );
      setPolicyResult(ruleResult);
      setPolicyResultMode("demo");
      return;
    }

    setIsAnalyzingPolicy(true);
    try {
      const response = await fetch("/api/consent-clarity/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          noticeText,
          appPurpose: policyPurpose.trim() || undefined,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        const code = typeof data.code === "string" ? data.code : null;
        setPolicyErrorCode(code);
        if (response.status === 429 || code === "RESOURCE_EXHAUSTED") {
          setQuotaExhaustedNotice(true);
          setPolicyError(
            data.error ||
              "Free-tier Gemini API quota is currently exhausted (HTTP 429). Your pasted text is preserved—you can retry Live AI or switch to Demonstration Mode – Rule-Based Analysis."
          );
          return;
        }
        if (response.status === 503 || code === "MISSING_API_KEY") {
          setPolicyError(
            data.error ||
              "No free-tier Gemini API key is configured on the server. Your input is preserved—switch to Demonstration Mode – Rule-Based Analysis to inspect this text locally."
          );
          return;
        }
        setPolicyError(data.error || "Unable to complete Live AI analysis right now.");
        return;
      }

      setQuotaExhaustedNotice(false);
      setPolicyResult(data as ConsentAnalysisResult);
      setPolicyResultMode("live");
    } catch {
      setPolicyErrorCode("NETWORK_ERROR");
      setPolicyError(
        "Could not reach the Live AI service. Your pasted text is preserved—you can retry or run Demonstration Mode – Rule-Based Analysis."
      );
    } finally {
      setIsAnalyzingPolicy(false);
    }
  };

  const handleAnalyzePolicy = async (e: React.FormEvent) => {
    e.preventDefault();
    await runPolicyAnalysis(analysisMode);
  };

  const togglePermission = (permission: string) => {
    setSelectedPermissions((prev) =>
      prev.includes(permission)
        ? prev.filter((item) => item !== permission)
        : [...prev, permission]
    );
  };

  const handleAddCustomPermission = () => {
    const cleaned = customPermissionInput.trim();
    if (!cleaned) return;
    if (!availablePermissions.includes(cleaned)) {
      setAvailablePermissions((prev) => [...prev, cleaned]);
    }
    if (!selectedPermissions.includes(cleaned)) {
      setSelectedPermissions((prev) => [...prev, cleaned]);
    }
    setCustomPermissionInput("");
  };

  const runPermissionCheck = async (modeToUse: AnalysisMode) => {
    const effectivePurpose =
      customPurpose.trim().length > 0 ? customPurpose.trim() : checkerPurpose;

    if (selectedPermissions.length === 0) {
      setPermissionError("Please select at least one permission to check.");
      setPermissionErrorCode(null);
      return;
    }

    setPermissionError(null);
    setPermissionErrorCode(null);

    if (modeToUse === "demo") {
      const ruleResult = evaluatePermissionsRuleBased(effectivePurpose, selectedPermissions);
      setPermissionResult(ruleResult);
      setPermissionResultMode("demo");
      return;
    }

    setIsCheckingPermissions(true);
    try {
      const response = await fetch("/api/consent-clarity/permissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          appPurpose: effectivePurpose,
          permissions: selectedPermissions,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        const code = typeof data.code === "string" ? data.code : null;
        setPermissionErrorCode(code);
        if (response.status === 429 || code === "RESOURCE_EXHAUSTED") {
          setQuotaExhaustedNotice(true);
          setPermissionError(
            data.error ||
              "Free-tier Gemini API quota is currently exhausted (HTTP 429). Your selected permissions are preserved—you can retry Live AI or switch to Demonstration Mode – Rule-Based Analysis."
          );
          return;
        }
        if (response.status === 503 || code === "MISSING_API_KEY") {
          setPermissionError(
            data.error ||
              "No free-tier Gemini API key is configured on the server. Your selections are preserved—switch to Demonstration Mode – Rule-Based Analysis."
          );
          return;
        }
        setPermissionError(data.error || "Unable to evaluate permissions right now.");
        return;
      }

      setQuotaExhaustedNotice(false);
      setPermissionResult(data as StandalonePermissionResult);
      setPermissionResultMode("live");
    } catch {
      setPermissionErrorCode("NETWORK_ERROR");
      setPermissionError(
        "Could not reach the Live AI service. Your selections are preserved—you can retry or run Demonstration Mode – Rule-Based Analysis."
      );
    } finally {
      setIsCheckingPermissions(false);
    }
  };

  const handleCheckPermissions = async (e: React.FormEvent) => {
    e.preventDefault();
    await runPermissionCheck(analysisMode);
  };

  const switchToDemoAndRun = async (tab: ActiveTab) => {
    setAnalysisMode("demo");
    if (tab === "policy") {
      await runPolicyAnalysis("demo");
    } else {
      await runPermissionCheck("demo");
    }
  };

  const sixQuestions = policyResult
    ? [
        { key: "a", title: "a. What information is collected?", data: policyResult.whatCollected },
        { key: "b", title: "b. Why is it collected?", data: policyResult.whyCollected },
        { key: "c", title: "c. How is it used?", data: policyResult.howUsed },
        { key: "d", title: "d. Is information shared?", data: policyResult.isShared },
        { key: "e", title: "e. What choices does the user have?", data: policyResult.userChoices },
        {
          key: "f",
          title: "f. What information is unclear or missing?",
          data: policyResult.unclearOrMissing,
        },
      ]
    : [];

  return (
    <section aria-labelledby="consent-heading" className="py-8 sm:py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#48143D]/12 pb-6">
        <div className="space-y-2 max-w-2xl">
          <div className="text-xs font-medium text-[#654C5C]">
            Module 05 · Privacy Notice &amp; Permission Analyser
          </div>
          <h1
            id="consent-heading"
            className="font-display text-3xl sm:text-4xl font-semibold text-[#48143D]"
          >
            ConsentClarity
          </h1>
          <p className="text-sm sm:text-base text-[#654C5C] leading-relaxed">
            Paste any app privacy policy, consent pop-up, or permission request to translate fine
            print into plain English—and verify whether an app is asking for more access than it
            truly needs.
          </p>
        </div>

        {/* Tool Tab Switcher */}
        <div
          role="tablist"
          aria-label="ConsentClarity tools"
          className="inline-flex p-1 rounded-xl bg-[#FAF0EC] border border-[#48143D]/12 self-start lg:self-auto"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "policy"}
            onClick={() => setActiveTab("policy")}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === "policy"
                ? "bg-[#902860] text-white"
                : "text-[#48143D] hover:bg-white/70"
            }`}
          >
            Privacy Notice Analyser
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "permissions"}
            onClick={() => setActiveTab("permissions")}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === "permissions"
                ? "bg-[#902860] text-white"
                : "text-[#48143D] hover:bg-white/70"
            }`}
          >
            Permission vs Purpose Checker
          </button>
        </div>
      </div>

      {/* Mode Indicator & Selector Bar */}
      <div className="rounded-2xl border border-[#48143D]/14 bg-white p-4 sm:p-5 space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#654C5C]">
              Active Analysis Mode
            </div>
            <div className="text-sm font-semibold text-[#48143D]">
              {analysisMode === "live"
                ? "Mode 1: Live AI Analysis (Free-tier Gemini API)"
                : `Mode 2: ${DEMO_MODE_LABEL}`}
            </div>
            <p className="text-xs text-[#654C5C] leading-relaxed">
              {analysisMode === "live"
                ? "Sends your pasted notice to Gemini on the server when free-tier quota is available. No paid plan required."
                : "Analyses your text locally in the browser using transparent keyword and disclosure rules—no API calls or AI generation."}
            </p>
          </div>

          <div
            role="group"
            aria-label="Select ConsentClarity analysis mode"
            className="inline-flex flex-wrap gap-2 shrink-0"
          >
            <button
              type="button"
              onClick={() => setAnalysisMode("live")}
              aria-pressed={analysisMode === "live"}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                analysisMode === "live"
                  ? "bg-[#48143D] text-white border-[#48143D]"
                  : "bg-[#FDF3EF] text-[#48143D] border-[#48143D]/18 hover:border-[#902860]"
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Live AI Analysis</span>
            </button>

            <button
              type="button"
              onClick={() => setAnalysisMode("demo")}
              aria-pressed={analysisMode === "demo"}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                analysisMode === "demo"
                  ? "bg-[#902860] text-white border-[#902860]"
                  : "bg-[#FDF3EF] text-[#48143D] border-[#48143D]/18 hover:border-[#902860]"
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Rule-Based Demonstration</span>
            </button>
          </div>
        </div>

        {quotaExhaustedNotice && (
          <div className="rounded-xl border border-[#902860]/30 bg-[#F8D8E8]/45 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-xs text-[#48143D] leading-relaxed">
              <strong>Free-tier Gemini quota reached:</strong> Free-tier daily or per-minute limits
              reset automatically over time—no paid billing is required. Use{" "}
              <strong>{DEMO_MODE_LABEL}</strong> right away, or retry Live AI later.
            </p>
            <button
              type="button"
              onClick={() => {
                setAnalysisMode("live");
                if (activeTab === "policy" && noticeText.trim().length >= 25) {
                  void runPolicyAnalysis("live");
                } else if (activeTab === "permissions" && selectedPermissions.length > 0) {
                  void runPermissionCheck("live");
                }
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#902860]/35 text-xs font-semibold text-[#902860] hover:bg-[#FDF3EF] cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-auto"
            >
              <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Retry Live AI</span>
            </button>
          </div>
        )}
      </div>

      {/* Privacy Safeguard Reminder */}
      <div className="rounded-xl border border-[#8A9A68]/35 bg-[#8A9A68]/10 px-4 py-3 flex items-start gap-3">
        <Lock className="w-4 h-4 text-[#4A5633] shrink-0 mt-0.5" aria-hidden="true" />
        <p className="text-xs text-[#48143D] leading-relaxed">
          <strong>Protect your privacy:</strong> Only paste public privacy policies, consent screen
          text, or app permission names. Never paste personal details such as your full name, phone
          number, Aadhaar, OTPs, or passwords.
        </p>
      </div>

      {activeTab === "policy" ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Input Column */}
          <form
            onSubmit={handleAnalyzePolicy}
            className="lg:col-span-5 rounded-2xl border border-[#48143D]/12 bg-white p-6 space-y-5"
          >
            <div className="space-y-2">
              <div className="text-xs font-semibold text-[#48143D]">
                Try a fictional sample consent notice:
              </div>
              <div className="flex flex-wrap gap-2">
                {CONSENT_SAMPLES.map((sample) => (
                  <button
                    key={sample.id}
                    type="button"
                    onClick={() => loadSample(sample.id)}
                    className={`px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      loadedSampleId === sample.id && noticeText.trim() === sample.noticeText.trim()
                        ? "border-[#902860] bg-[#F8D8E8]/50 text-[#48143D] font-semibold"
                        : "border-[#48143D]/18 bg-[#FDF3EF] hover:border-[#902860] text-[#48143D]"
                    }`}
                  >
                    {sample.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="policy-purpose"
                className="block text-xs font-semibold text-[#48143D]"
              >
                What does the app or service claim to do? (Optional)
              </label>
              <input
                id="policy-purpose"
                type="text"
                value={policyPurpose}
                onChange={(e) => setPolicyPurpose(e.target.value)}
                placeholder="e.g. Period tracker, micro-loan app, food delivery"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#48143D]/20 bg-[#FDF3EF]/50 text-sm text-[#48143D] placeholder:text-[#654C5C]/70 focus:outline-none focus:border-[#902860]"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="notice-text" className="block text-xs font-semibold text-[#48143D]">
                Paste privacy policy, app permissions, or consent text
              </label>
              <textarea
                id="notice-text"
                rows={9}
                value={noticeText}
                onChange={(e) => {
                  setNoticeText(e.target.value);
                  setLoadedSampleId(null);
                }}
                placeholder="Paste the privacy policy excerpt, Terms & Consent prompt, or permissions screen text here..."
                className="w-full px-3.5 py-3 rounded-xl border border-[#48143D]/20 bg-[#FDF3EF]/50 text-sm text-[#48143D] placeholder:text-[#654C5C]/70 focus:outline-none focus:border-[#902860] leading-relaxed"
              />
            </div>

            {policyError && (
              <div
                role="alert"
                className="rounded-xl border border-[#902860]/35 bg-[#F8D8E8]/55 p-4 text-xs text-[#48143D] leading-relaxed space-y-3"
              >
                <p>{policyError}</p>
                {(policyErrorCode === "RESOURCE_EXHAUSTED" ||
                  policyErrorCode === "MISSING_API_KEY" ||
                  policyErrorCode === "NETWORK_ERROR") && (
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => void runPolicyAnalysis("live")}
                      disabled={isAnalyzingPolicy}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#48143D]/25 text-xs font-semibold text-[#48143D] hover:border-[#902860] cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Retry Live AI</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => void switchToDemoAndRun("policy")}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#902860] text-white text-xs font-semibold hover:bg-[#48143D] cursor-pointer"
                    >
                      <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Run {DEMO_MODE_LABEL}</span>
                    </button>
                  </div>
                )}
              </div>
            )}

            <div className="flex items-center gap-3">
              <button
                type="submit"
                disabled={isAnalyzingPolicy}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#902860] hover:bg-[#48143D] disabled:opacity-60 text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                {isAnalyzingPolicy ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    <span>Running Live AI Analysis...</span>
                  </>
                ) : (
                  <>
                    <FileSearch className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {analysisMode === "live"
                        ? "Analyse with Live AI"
                        : "Analyse in Demonstration Mode"}
                    </span>
                  </>
                )}
              </button>

              {(noticeText.length > 0 || policyResult !== null) && (
                <button
                  type="button"
                  onClick={() => {
                    setNoticeText("");
                    setPolicyPurpose("");
                    setLoadedSampleId(null);
                    setPolicyResult(null);
                    setPolicyResultMode(null);
                    setPolicyError(null);
                    setPolicyErrorCode(null);
                  }}
                  className="px-4 py-3 rounded-xl border border-[#48143D]/20 text-xs font-semibold text-[#48143D] hover:bg-[#FAF0EC] transition-colors cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>
          </form>

          {/* Results Column */}
          <div className="lg:col-span-7 space-y-6">
            {!policyResult && !isAnalyzingPolicy && (
              <div className="rounded-2xl border border-[#48143D]/12 bg-white p-8 space-y-4">
                <h2 className="font-display text-2xl font-semibold text-[#48143D]">
                  What ConsentClarity explains for you
                </h2>
                <p className="text-sm text-[#654C5C] leading-relaxed">
                  Load one of the sample notices on the left or paste any privacy text, then choose{" "}
                  <strong>Live AI Analysis</strong> or{" "}
                  <strong>{DEMO_MODE_LABEL}</strong> to get a structured breakdown:
                </p>
                <ol className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#48143D] pt-1">
                  <li className="rounded-xl bg-[#FAF0EC] p-3.5">a. What information is collected?</li>
                  <li className="rounded-xl bg-[#FAF0EC] p-3.5">b. Why is it collected?</li>
                  <li className="rounded-xl bg-[#FAF0EC] p-3.5">c. How is it used?</li>
                  <li className="rounded-xl bg-[#FAF0EC] p-3.5">d. Is information shared?</li>
                  <li className="rounded-xl bg-[#FAF0EC] p-3.5">e. What choices do you have?</li>
                  <li className="rounded-xl bg-[#FAF0EC] p-3.5">
                    f. What is unclear or missing?
                  </li>
                </ol>
              </div>
            )}

            {isAnalyzingPolicy && (
              <div className="rounded-2xl border border-[#48143D]/12 bg-white p-10 text-center space-y-3">
                <Loader2
                  className="w-7 h-7 text-[#902860] animate-spin mx-auto"
                  aria-hidden="true"
                />
                <div className="font-display text-xl font-semibold text-[#48143D]">
                  Reading the notice with Gemini AI...
                </div>
                <p className="text-xs text-[#654C5C]">
                  Checking data collection, sharing clauses, user choices, and missing gaps.
                </p>
              </div>
            )}

            {policyResult && !isAnalyzingPolicy && (
              <div className="space-y-6">
                {/* Summary Banner with Explicit Mode Label */}
                <div className="rounded-2xl border border-[#48143D]/15 bg-gradient-to-br from-[#F8D8E8]/45 via-white to-[#FDF3EF] p-6 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#48143D]/10">
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#902860]">
                      Plain-English Overview
                    </div>
                    <div className="text-xs font-semibold text-[#48143D]">
                      {policyResultMode === "demo"
                        ? DEMO_MODE_LABEL
                        : "Live AI Analysis · Generated via Gemini"}
                    </div>
                  </div>

                  {policyResultMode === "demo" && (
                    <p className="text-xs text-[#654C5C]">
                      Local rule-based extraction of personal data, purposes, sharing, retention,
                      deletion, and consent-withdrawal disclosures — not generated by AI.
                    </p>
                  )}

                  <p className="text-base text-[#48143D] font-medium leading-relaxed">
                    {policyResult.summary}
                  </p>
                </div>

                {/* a through f Six-Question Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {sixQuestions.map((q) => (
                    <article
                      key={q.key}
                      className={`rounded-2xl border p-5 space-y-2.5 ${
                        q.key === "f"
                          ? "border-[#902860]/30 bg-[#F8D8E8]/25"
                          : "border-[#48143D]/12 bg-white"
                      }`}
                    >
                      <h3 className="font-display text-lg font-semibold text-[#48143D]">
                        {q.title}
                      </h3>
                      <p className="text-sm text-[#48143D]/90 leading-relaxed">{q.data.summary}</p>
                      {q.data.points.length > 0 && (
                        <ul className="space-y-1.5 text-xs text-[#654C5C] list-disc pl-4 leading-relaxed">
                          {q.data.points.map((pt, i) => (
                            <li key={`${q.key}-${i}`}>{pt}</li>
                          ))}
                        </ul>
                      )}
                    </article>
                  ))}
                </div>

                {/* Embedded Permission vs Purpose Findings */}
                {policyResult.permissionChecks.length > 0 && (
                  <div className="rounded-2xl border border-[#48143D]/12 bg-white p-6 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display text-xl font-semibold text-[#48143D]">
                        Permission vs Purpose Comparison
                      </h3>
                      <span className="text-xs text-[#654C5C]">
                        {policyResultMode === "demo" ? DEMO_MODE_LABEL : "Live AI Analysis"}
                      </span>
                    </div>
                    <div className="space-y-3">
                      {policyResult.permissionChecks.map((chk, idx) => (
                        <div
                          key={`${chk.permission}-${idx}`}
                          className="rounded-xl border border-[#48143D]/10 bg-[#FDF3EF]/60 p-4 space-y-1.5"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-sm font-semibold text-[#48143D]">
                              {chk.permission}
                            </span>
                            <VerdictBadge verdict={chk.verdict} />
                          </div>
                          <p className="text-xs text-[#48143D]/85 leading-relaxed">{chk.reason}</p>
                          <p className="text-xs font-medium text-[#654C5C]">
                            Suggested action: {chk.actionTip}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* DPDP Act Educational Note */}
                <div className="rounded-xl border border-[#8A9A68]/35 bg-[#8A9A68]/10 p-4 text-xs text-[#48143D] leading-relaxed">
                  <strong>India Digital Consent Context:</strong> {policyResult.indiaContextNote}
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Standalone Permission vs Purpose Checker Tab */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <form
            onSubmit={handleCheckPermissions}
            className="lg:col-span-5 rounded-2xl border border-[#48143D]/12 bg-white p-6 space-y-5"
          >
            <div className="space-y-1">
              <h2 className="font-display text-2xl font-semibold text-[#48143D]">
                Permission vs Purpose Checker
              </h2>
              <p className="text-xs text-[#654C5C] leading-relaxed">
                Tell us what the app is supposed to do and which phone permissions it is asking for.
              </p>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="app-purpose-select"
                className="block text-xs font-semibold text-[#48143D]"
              >
                1. Stated App Purpose
              </label>
              <select
                id="app-purpose-select"
                value={checkerPurpose}
                onChange={(e) => setCheckerPurpose(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#48143D]/20 bg-[#FDF3EF]/60 text-sm text-[#48143D] focus:outline-none focus:border-[#902860]"
              >
                {COMMON_APP_PURPOSES.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="custom-purpose"
                className="block text-xs font-semibold text-[#48143D]"
              >
                Or describe a custom app purpose (optional)
              </label>
              <input
                id="custom-purpose"
                type="text"
                value={customPurpose}
                onChange={(e) => setCustomPurpose(e.target.value)}
                placeholder="e.g. Photo collage editor"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#48143D]/20 bg-[#FDF3EF]/50 text-sm text-[#48143D] placeholder:text-[#654C5C]/70 focus:outline-none focus:border-[#902860]"
              />
            </div>

            <div className="space-y-2.5">
              <div className="text-xs font-semibold text-[#48143D]">
                2. Select Permissions Requested ({selectedPermissions.length} selected)
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {availablePermissions.map((perm) => {
                  const selected = selectedPermissions.includes(perm);
                  return (
                    <button
                      key={perm}
                      type="button"
                      onClick={() => togglePermission(perm)}
                      aria-pressed={selected}
                      className={`text-left px-3 py-2 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                        selected
                          ? "bg-[#48143D] text-white border-[#48143D]"
                          : "bg-[#FDF3EF]/60 text-[#48143D] border-[#48143D]/15 hover:border-[#902860]/50"
                      }`}
                    >
                      {perm}
                    </button>
                  );
                })}
              </div>

              <div className="flex gap-2 pt-1">
                <input
                  type="text"
                  value={customPermissionInput}
                  onChange={(e) => setCustomPermissionInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleAddCustomPermission();
                    }
                  }}
                  placeholder="Add another permission (e.g. Bluetooth)"
                  aria-label="Add custom permission"
                  className="flex-1 px-3 py-2 rounded-lg border border-[#48143D]/20 bg-[#FDF3EF]/50 text-xs text-[#48143D] placeholder:text-[#654C5C]/70 focus:outline-none focus:border-[#902860]"
                />
                <button
                  type="button"
                  onClick={handleAddCustomPermission}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-[#48143D]/20 bg-[#FDF3EF] hover:border-[#902860] text-xs font-semibold text-[#48143D] cursor-pointer whitespace-nowrap"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Add</span>
                </button>
              </div>
            </div>

            {permissionError && (
              <div
                role="alert"
                className="rounded-xl border border-[#902860]/35 bg-[#F8D8E8]/55 p-4 text-xs text-[#48143D] leading-relaxed space-y-3"
              >
                <p>{permissionError}</p>
                {(permissionErrorCode === "RESOURCE_EXHAUSTED" ||
                  permissionErrorCode === "MISSING_API_KEY" ||
                  permissionErrorCode === "NETWORK_ERROR") && (
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => void runPermissionCheck("live")}
                      disabled={isCheckingPermissions}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#48143D]/25 text-xs font-semibold text-[#48143D] hover:border-[#902860] cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Retry Live AI</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => void switchToDemoAndRun("permissions")}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#902860] text-white text-xs font-semibold hover:bg-[#48143D] cursor-pointer"
                    >
                      <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Run {DEMO_MODE_LABEL}</span>
                    </button>
                  </div>
                )}
              </div>
            )}

            <div className="flex items-center gap-3">
              <button
                type="submit"
                disabled={isCheckingPermissions}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#902860] hover:bg-[#48143D] disabled:opacity-60 text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                {isCheckingPermissions ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    <span>Evaluating with Live AI...</span>
                  </>
                ) : (
                  <>
                    <ShieldAlert className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {analysisMode === "live"
                        ? "Check Permissions with Live AI"
                        : "Check in Demonstration Mode"}
                    </span>
                  </>
                )}
              </button>

              {permissionResult && (
                <button
                  type="button"
                  onClick={() => {
                    setPermissionResult(null);
                    setPermissionResultMode(null);
                    setPermissionError(null);
                    setPermissionErrorCode(null);
                  }}
                  className="px-4 py-3 rounded-xl border border-[#48143D]/20 text-xs font-semibold text-[#48143D] hover:bg-[#FAF0EC] transition-colors cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>
          </form>

          <div className="lg:col-span-7 space-y-5">
            {!permissionResult && !isCheckingPermissions && (
              <div className="rounded-2xl border border-[#48143D]/12 bg-white p-8 space-y-3">
                <h3 className="font-display text-2xl font-semibold text-[#48143D]">
                  Spot excessive permission requests early
                </h3>
                <p className="text-sm text-[#654C5C] leading-relaxed">
                  Many unsafe or predatory apps ask for Contacts, SMS, Call Logs, or Background
                  Location even when their stated service has nothing to do with them. Select an app
                  purpose and the permissions requested to run either{" "}
                  <strong>Live AI Analysis</strong> or <strong>{DEMO_MODE_LABEL}</strong>.
                </p>
              </div>
            )}

            {isCheckingPermissions && (
              <div className="rounded-2xl border border-[#48143D]/12 bg-white p-10 text-center space-y-3">
                <Loader2
                  className="w-7 h-7 text-[#902860] animate-spin mx-auto"
                  aria-hidden="true"
                />
                <div className="font-display text-xl font-semibold text-[#48143D]">
                  Checking permissions with Gemini AI...
                </div>
              </div>
            )}

            {permissionResult && !isCheckingPermissions && (
              <div className="space-y-5">
                <div className="rounded-2xl border border-[#48143D]/15 bg-gradient-to-br from-[#F8D8E8]/45 via-white to-[#FDF3EF] p-6 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#48143D]/10">
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#902860]">
                      Overall Assessment
                    </div>
                    <div className="text-xs font-semibold text-[#48143D]">
                      {permissionResultMode === "demo"
                        ? DEMO_MODE_LABEL
                        : "Live AI Analysis · Generated via Gemini"}
                    </div>
                  </div>
                  {permissionResultMode === "demo" && (
                    <p className="text-xs text-[#654C5C]">
                      Rule-based Permission vs Purpose comparison — not generated by AI.
                    </p>
                  )}
                  <p className="text-sm sm:text-base text-[#48143D] font-medium leading-relaxed">
                    {permissionResult.overallAssessment}
                  </p>
                </div>

                <div className="space-y-3">
                  {permissionResult.checks.map((item, idx) => (
                    <article
                      key={`${item.permission}-${idx}`}
                      className="rounded-2xl border border-[#48143D]/12 bg-white p-5 space-y-2"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-display text-lg font-semibold text-[#48143D]">
                          {item.permission}
                        </h3>
                        <VerdictBadge verdict={item.verdict} />
                      </div>
                      <p className="text-sm text-[#48143D]/90 leading-relaxed">
                        {item.explanation}
                      </p>
                      <div className="text-xs font-medium text-[#654C5C] pt-1 border-t border-[#48143D]/8">
                        Recommended step: {item.recommendation}
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
