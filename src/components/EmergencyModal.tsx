import { useEffect } from "react";
import { X, Phone, ArrowRight } from "lucide-react";

interface EmergencyModalProps {
  open: boolean;
  onClose: () => void;
  onGoToSupport: () => void;
}

const URGENT_HELPLINES = [
  {
    number: "112",
    name: "National Emergency Response (Police, Fire, Medical)",
    detail: "24x7 pan-India emergency dispatch",
  },
  {
    number: "181",
    name: "Women Helpline & Sakhi One Stop Centres",
    detail: "24x7 toll-free crisis support, shelter & legal referral",
  },
  {
    number: "1091",
    name: "Police Women Helpline",
    detail: "24x7 police assistance for women in distress",
  },
  {
    number: "1930",
    name: "National Cyber Crime Helpline",
    detail: "Immediate reporting for online financial fraud (cybercrime.gov.in)",
  },
  {
    number: "15100",
    name: "NALSA Free Legal Aid",
    detail: "Toll-free statutory legal representation for women across India",
  },
];

export default function EmergencyModal({
  open,
  onClose,
  onGoToSupport,
}: EmergencyModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="emergency-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2A1624]/60 backdrop-blur-xs"
    >
      <div className="w-full max-w-lg rounded-2xl bg-[#FDF3EF] border border-[#48143D]/20 shadow-xl overflow-hidden">
        <div className="bg-[#48143D] text-white px-6 py-4 flex items-center justify-between gap-4">
          <div>
            <div className="text-xs text-[#F8D8E8]">Immediate Verified Helplines · India</div>
            <h2 id="emergency-modal-title" className="font-display text-xl font-semibold">
              Emergency &amp; Crisis Support
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close emergency helplines dialog"
            className="w-9 h-9 rounded-lg flex items-center justify-center hover:bg-white/15 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-3">
          {URGENT_HELPLINES.map((item) => (
            <div
              key={item.number}
              className="rounded-xl border border-[#48143D]/12 bg-white p-3.5 flex items-center justify-between gap-4"
            >
              <div className="space-y-0.5">
                <div className="text-sm font-semibold text-[#48143D]">{item.name}</div>
                <div className="text-xs text-[#654C5C]">{item.detail}</div>
              </div>
              <a
                href={`tel:${item.number}`}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#902860] hover:bg-[#48143D] text-white text-xs font-semibold tabular-nums transition-colors whitespace-nowrap shrink-0"
              >
                <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{item.number}</span>
              </a>
            </div>
          ))}
        </div>

        <div className="px-6 py-4 bg-[#FAF0EC] border-t border-[#48143D]/10 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              onClose();
              onGoToSupport();
            }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#902860] hover:text-[#48143D] cursor-pointer"
          >
            <span>Open full Support Directory</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-[#48143D]/20 bg-white text-xs font-semibold text-[#48143D] hover:bg-[#F8D8E8]/40 cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
