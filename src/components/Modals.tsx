import React, { useState } from "react";
import {
  X,
  CheckCircle2,
  Copy,
  Check,
  Download,
  ShieldCheck,
  Heart,
  ExternalLink,
  BookOpen,
  Share2,
  Loader2,
  Send,
} from "lucide-react";
import {
  VentureCardItem,
  EBookItem,
  TechArticleItem,
  OFFICIAL_PAYPAL_URL,
  SOCIAL_CHANNELS,
} from "../data/tveezalData";
import { submitViaFormsubmitAjax } from "../config/links";
import { TveezalLogo } from "./TveezalLogo";
import { SocialIconSvg } from "./SocialIcons";

/**
 * Clean, deterministic SVG UPI QR Code visual for `support@tveezal`
 */
export const UpiQrCodeSvg: React.FC<{ amountInr?: number }> = ({
  amountInr,
}) => {
  return (
    <div className="bg-white border border-[#E6DEC8] rounded-xl p-3.5 inline-flex flex-col items-center gap-2">
      <svg
        viewBox="0 0 120 120"
        className="w-32 h-32 text-[#181A1C]"
        role="img"
        aria-label="Tveezal Official UPI QR Code"
      >
        <rect width="120" height="120" fill="#FFFFFF" />
        {/* Top-left finder pattern */}
        <rect x="8" y="8" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="4" />
        <rect x="16" y="16" width="12" height="12" fill="currentColor" />
        {/* Top-right finder pattern */}
        <rect x="84" y="8" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="4" />
        <rect x="92" y="16" width="12" height="12" fill="currentColor" />
        {/* Bottom-left finder pattern */}
        <rect x="8" y="84" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="4" />
        <rect x="16" y="92" width="12" height="12" fill="currentColor" />
        {/* Data matrix modules */}
        <g fill="currentColor">
          <rect x="44" y="10" width="6" height="6" />
          <rect x="56" y="10" width="6" height="6" />
          <rect x="68" y="10" width="6" height="6" />
          <rect x="44" y="22" width="6" height="6" />
          <rect x="62" y="22" width="12" height="6" />
          <rect x="44" y="34" width="12" height="6" />
          <rect x="68" y="34" width="6" height="6" />
          <rect x="10" y="46" width="12" height="6" />
          <rect x="28" y="46" width="6" height="6" />
          <rect x="44" y="46" width="6" height="6" />
          <rect x="74" y="46" width="12" height="6" />
          <rect x="96" y="46" width="14" height="6" />
          <rect x="10" y="58" width="6" height="12" />
          <rect x="22" y="58" width="12" height="6" />
          <rect x="84" y="58" width="6" height="12" />
          <rect x="98" y="58" width="12" height="6" />
          <rect x="18" y="72" width="16" height="6" />
          <rect x="44" y="72" width="12" height="6" />
          <rect x="68" y="72" width="12" height="6" />
          <rect x="92" y="72" width="18" height="6" />
          <rect x="44" y="84" width="6" height="12" />
          <rect x="56" y="84" width="12" height="6" />
          <rect x="76" y="84" width="12" height="6" />
          <rect x="96" y="84" width="14" height="12" />
          <rect x="52" y="98" width="16" height="12" />
          <rect x="76" y="98" width="12" height="6" />
          <rect x="96" y="104" width="14" height="6" />
        </g>
        {/* Center gold emblem badge */}
        <circle cx="60" cy="60" r="11" fill="#C8963E" />
        <text
          x="60"
          y="64"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="11"
          fontWeight="bold"
          fontFamily="sans-serif"
        >
          T
        </text>
      </svg>
      <div className="text-[11px] font-mono font-semibold text-[#181A1C] tabular-nums">
        UPI: support@tveezal {amountInr ? `· ₹${amountInr}` : ""}
      </div>
    </div>
  );
};

interface LegalModalProps {
  type: "privacy" | "terms" | null;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ type, onClose }) => {
  if (!type) return null;
  const isPrivacy = type === "privacy";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 overflow-y-auto">
      <div className="bg-[#FAF7F0] border border-[#E6DEC8] rounded-2xl max-w-2xl w-full overflow-hidden shadow-xl my-8">
        <div className="bg-[#F3ECE0] text-[#181A1C] px-6 py-5 flex items-center justify-between border-b border-[#E6DEC8]">
          <div className="flex items-center gap-3">
            <TveezalLogo size="sm" />
            <div>
              <div className="text-xs font-semibold text-[#9A6F18]">
                Tveezal Official Legal & Compliance Document
              </div>
              <h3 className="font-display text-lg font-bold text-[#181A1C]">
                {isPrivacy
                  ? "Privacy Policy & Data Protection Charter"
                  : "Terms & Conditions of Service"}
              </h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#4A525D] hover:bg-black/5 cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4 text-xs sm:text-sm text-[#4A525D] leading-relaxed max-h-[65vh] overflow-y-auto">
          {isPrivacy ? (
            <>
              <p className="text-[#181A1C] font-medium">
                Effective Date: November 2026 · Parent Brand: Tveezal (tveezal.com)
              </p>
              <div className="space-y-1.5">
                <h4 className="font-bold text-[#181A1C]">
                  1. Local-First Privacy Architecture
                </h4>
                <p>
                  Tveezal designs mobile applications (including <strong>Tveezal Save</strong> and <strong>Tveezal Pocket Vault</strong>) and browser-based web utilities so that personal media files, PDFs, and notes are processed directly on your local device. We do not harvest, upload, or sell your personal documents or photo libraries.
                </p>
              </div>
              <div className="space-y-1.5">
                <h4 className="font-bold text-[#181A1C]">
                  2. Android Scoped Storage & Permissions
                </h4>
                <p>
                  Our Android applications strictly comply with Android 10–14+ Storage Access Framework (SAF). Folder permissions are requested only when you explicitly initiate a media save or backup action.
                </p>
              </div>
              <div className="space-y-1.5">
                <h4 className="font-bold text-[#181A1C]">
                  3. Telegram Bots Ephemeral Processing
                </h4>
                <p>
                  Files sent to official Tveezal Telegram Bots (<code>@TveezalSaveBot</code>, <code>@TveezalDocsBot</code>) are processed in temporary memory solely to return your requested output and are purged immediately upon delivery.
                </p>
              </div>
              <div className="space-y-1.5">
                <h4 className="font-bold text-[#181A1C]">
                  4. Support Correspondence & Community Wall
                </h4>
                <p>
                  Information submitted via our Support Inquiry form or voluntary Wall of Supporters pledge is used solely to respond to your inquiry or display your chosen supporter appreciation note. For any privacy request, write to{" "}
                  <span className="font-mono text-[#181A1C]">Tveezal@gmail.com</span>.
                </p>
              </div>
            </>
          ) : (
            <>
              <p className="text-[#181A1C] font-medium">
                Effective Date: November 2026 · Governed by Tveezal Official Brand Standards
              </p>
              <div className="space-y-1.5">
                <h4 className="font-bold text-[#181A1C]">
                  1. Scope of Tveezal Services & Products
                </h4>
                <p>
                  By accessing the Tveezal official website, downloading Tveezal mobile APK packages, using our web utilities or Telegram automation bots, or purchasing Tveezal Press digital e-books, you agree to these Terms & Conditions.
                </p>
              </div>
              <div className="space-y-1.5">
                <h4 className="font-bold text-[#181A1C]">
                  2. Official Software & APK Integrity
                </h4>
                <p>
                  Users should download Tveezal applications exclusively from official Tveezal channels or verified store listings. You agree not to modify, decompile, or redistribute altered versions of Tveezal software packages.
                </p>
              </div>
              <div className="space-y-1.5">
                <h4 className="font-bold text-[#181A1C]">
                  3. Digital Books (PDF / EPUB) Personal License
                </h4>
                <p>
                  All Tveezal Press digital publications are delivered DRM-free for your personal and educational reading across your own devices. Commercial resale or bulk public redistribution without written permission is prohibited.
                </p>
              </div>
              <div className="space-y-1.5">
                <h4 className="font-bold text-[#181A1C]">
                  4. Voluntary Community Contributions
                </h4>
                <p>
                  Contributions made on the Tveezal Support Hub are voluntary community backing toward independent development, server hosting, and ad-free software maintenance. For support regarding any transaction, contact{" "}
                  <span className="font-mono text-[#181A1C]">Tveezal@gmail.com</span>.
                </p>
              </div>
            </>
          )}
        </div>

        <div className="px-6 py-4 bg-[#F3ECE0] border-t border-[#E6DEC8] flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 text-xs font-semibold bg-[#181A1C] text-[#FAF7F0] rounded-xl hover:bg-[#2A2D32] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Close Document
          </button>
        </div>
      </div>
    </div>
  );
};

interface VentureDetailModalProps {
  venture: VentureCardItem | null;
  onClose: () => void;
  onTriggerApkDownload: () => void;
  onNavigateSupport: () => void;
}

export const VentureDetailModal: React.FC<VentureDetailModalProps> = ({
  venture,
  onClose,
  onTriggerApkDownload,
  onNavigateSupport,
}) => {
  if (!venture) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 overflow-y-auto">
      <div className="bg-[#FAF7F0] border border-[#E6DEC8] rounded-2xl max-w-2xl w-full overflow-hidden shadow-xl my-8">
        <div className="bg-[#F3ECE0] text-[#181A1C] px-6 py-5 flex items-center justify-between border-b border-[#E6DEC8]">
          <div className="flex items-center gap-3">
            <TveezalLogo size="sm" />
            <div>
              <div className="text-xs font-semibold text-[#9A6F18]">
                {venture.category} · {venture.versionOrScope}
              </div>
              <h3 className="font-display text-lg font-bold text-[#181A1C]">
                {venture.title}
              </h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#4A525D] hover:bg-black/5 cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5 text-xs sm:text-sm text-[#4A525D] leading-relaxed">
          <p className="text-[#181A1C] font-medium">{venture.subtitle}</p>
          <p>{venture.description}</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            <div className="bg-white border border-[#E6DEC8] rounded-xl p-4 space-y-2">
              <div className="text-xs font-bold text-[#181A1C]">
                Key Engineering Highlights
              </div>
              <ul className="space-y-1.5">
                {venture.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#9A6F18] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white border border-[#E6DEC8] rounded-xl p-4 space-y-2">
              <div className="text-xs font-bold text-[#181A1C]">
                Included Deliverables & Modules
              </div>
              <ul className="space-y-1.5">
                {venture.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#9A6F18] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="px-6 py-4 bg-[#F3ECE0] border-t border-[#E6DEC8] flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={() => {
              onClose();
              onNavigateSupport();
            }}
            className="px-4 py-2.5 text-xs font-semibold text-[#181A1C] bg-white border border-[#E6DEC8] rounded-xl hover:bg-[#FAF7F0] cursor-pointer whitespace-nowrap shrink-0"
          >
            Support This Venture
          </button>

          <div className="flex items-center gap-2.5">
            {venture.actionType === "apk" ? (
              <button
                onClick={() => {
                  onTriggerApkDownload();
                  onClose();
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold bg-[#181A1C] text-[#FAF7F0] rounded-xl hover:bg-[#2A2D32] cursor-pointer whitespace-nowrap shrink-0"
              >
                <Download className="w-3.5 h-3.5 text-[#C8963E]" />
                <span>{venture.primaryActionLabel}</span>
              </button>
            ) : venture.externalHandleOrUrl ? (
              <a
                href={venture.externalHandleOrUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold bg-[#181A1C] text-[#FAF7F0] rounded-xl hover:bg-[#2A2D32] whitespace-nowrap shrink-0"
              >
                <span>Open on Telegram</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#C8963E]" />
              </a>
            ) : (
              <button
                onClick={onClose}
                className="px-5 py-2.5 text-xs font-semibold bg-[#181A1C] text-[#FAF7F0] rounded-xl hover:bg-[#2A2D32] cursor-pointer whitespace-nowrap shrink-0"
              >
                Done
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

interface BookCheckoutModalProps {
  book: EBookItem | null;
  onClose: () => void;
}

export const BookCheckoutModal: React.FC<BookCheckoutModalProps> = ({
  book,
  onClose,
}) => {
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  if (!book) return null;

  const handleCopyUpi = () => {
    navigator.clipboard.writeText("support@tveezal");
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2500);
  };

  const handleDownloadBookFile = () => {
    const content = [
      "==============================================================",
      `TVEEZAL PRESS — OFFICIAL DIGITAL EDITION (${book.editionNumber})`,
      "==============================================================",
      `Title      : ${book.title}`,
      `Subtitle   : ${book.subtitle}`,
      `Format     : ${book.format} (${book.pages})`,
      `Price      : INR ₹${book.priceInr}`,
      "--------------------------------------------------------------",
      "EXECUTIVE SUMMARY:",
      book.summary,
      "",
      "CHAPTERS INCLUDED IN THIS EDITION:",
      ...book.chaptersPreview.map((c) => `  • ${c}`),
      "",
      "Thank you for reading Tveezal Press publications.",
      "Official Support Desk: Tveezal@gmail.com",
      "==============================================================",
    ].join("\n");

    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${book.title.replace(/\s+/g, "-")}-Tveezal-Edition.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setDownloaded(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 overflow-y-auto">
      <div className="bg-[#FAF7F0] border border-[#E6DEC8] rounded-2xl max-w-lg w-full overflow-hidden shadow-xl my-8">
        <div className="bg-[#F3ECE0] text-[#181A1C] px-6 py-5 flex items-center justify-between border-b border-[#E6DEC8]">
          <div className="flex items-center gap-3">
            <TveezalLogo size="sm" />
            <div>
              <div className="text-xs font-semibold text-[#9A6F18]">
                Tveezal Press Instant Checkout · {book.format}
              </div>
              <h3 className="font-display text-lg font-bold text-[#181A1C]">
                {book.title}
              </h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#4A525D] hover:bg-black/5 cursor-pointer"
            aria-label="Close checkout modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5 text-xs sm:text-sm text-[#4A525D]">
          <div className="flex items-center justify-between bg-white border border-[#E6DEC8] rounded-xl p-4">
            <div>
              <div className="text-xs text-[#64748B]">
                {book.editionNumber} · {book.pages}
              </div>
              <div className="font-bold text-[#181A1C]">{book.title}</div>
            </div>
            <div className="text-2xl font-mono font-bold text-[#181A1C] tabular-nums">
              ₹{book.priceInr}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center bg-white border border-[#E6DEC8] rounded-xl p-4">
            <div className="sm:col-span-5 flex justify-center">
              <UpiQrCodeSvg amountInr={book.priceInr} />
            </div>
            <div className="sm:col-span-7 space-y-2.5">
              <div className="text-xs font-bold text-[#181A1C]">
                Scan QR or Pay via Official UPI ID
              </div>
              <p className="text-xs text-[#4A525D] leading-relaxed">
                Complete ₹{book.priceInr} payment using any UPI app (GPay, PhonePe, Paytm, BHIM) and click below to download your digital copy immediately.
              </p>
              <div className="flex items-center justify-between bg-[#FAF7F0] border border-[#E6DEC8] rounded-lg px-3 py-2">
                <span className="font-mono text-xs font-bold text-[#181A1C]">
                  support@tveezal
                </span>
                <button
                  type="button"
                  onClick={handleCopyUpi}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#9A6F18] hover:text-[#181A1C] cursor-pointer"
                >
                  {copiedUpi ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy UPI</span>
                    </>
                  )}
                </button>
              </div>
              <a
                href={OFFICIAL_PAYPAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-between px-3 py-2 text-xs font-semibold bg-[#589E5D] text-white rounded-lg hover:bg-[#4B8B50] transition-colors"
              >
                <span>Pay via PayPal (paypal.me/kmwtrahul)</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {downloaded && (
            <div className="p-3.5 rounded-xl bg-white border border-[#C8963E] flex items-center gap-2.5 text-xs font-medium text-[#181A1C]">
              <CheckCircle2 className="w-4 h-4 text-[#9A6F18] shrink-0" />
              <span>
                Your digital edition file has been downloaded! Thank you for supporting Tveezal Press.
              </span>
            </div>
          )}
        </div>

        <div className="px-6 py-4 bg-[#F3ECE0] border-t border-[#E6DEC8] flex items-center justify-between gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2.5 text-xs font-semibold text-[#4A525D] hover:text-[#181A1C] cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={handleDownloadBookFile}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold bg-[#181A1C] text-[#FAF7F0] rounded-xl hover:bg-[#2A2D32] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Download className="w-4 h-4 text-[#C8963E]" />
            <span>Confirm & Download E-Book (₹{book.priceInr})</span>
          </button>
        </div>
      </div>
    </div>
  );
};

interface ContributionModalProps {
  isOpen: boolean;
  amount: number;
  onClose: () => void;
}

export const ContributionModal: React.FC<ContributionModalProps> = ({
  isOpen,
  amount,
  onClose,
}) => {
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [copiedPaypal, setCopiedPaypal] = useState(false);
  const [supporterName, setSupporterName] = useState("");
  const [supporterEmail, setSupporterEmail] = useState("");
  const [paymentRef, setPaymentRef] = useState("");
  const [isSubmittingName, setIsSubmittingName] = useState(false);
  const [nameSubmitted, setNameSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText("support@tveezal");
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2500);
  };

  const handleCopyPaypal = () => {
    navigator.clipboard.writeText(OFFICIAL_PAYPAL_URL);
    setCopiedPaypal(true);
    setTimeout(() => setCopiedPaypal(false), 2500);
  };

  const handleAddNameSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supporterName.trim() || !supporterEmail.trim() || isSubmittingName) return;

    setIsSubmittingName(true);
    setSubmitError(null);

    try {
      await submitViaFormsubmitAjax({
        _subject: `[Tveezal Supporter Verification] ${supporterName.trim()} — ₹${amount.toLocaleString("en-IN")}`,
        form_type: "Add Your Name — Supporter Modal Verification",
        name: supporterName.trim(),
        email: supporterEmail.trim(),
        amount_supported: `INR ₹${amount.toLocaleString("en-IN")}`,
        transaction_reference: paymentRef.trim() || "Provided by supporter",
      });

      setNameSubmitted(true);
      setSupporterName("");
      setSupporterEmail("");
      setPaymentRef("");
    } catch {
      setSubmitError(
        "Unable to submit right now. Please check your connection and try again."
      );
    } finally {
      setIsSubmittingName(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 overflow-y-auto">
      <div className="bg-white border border-[#EAE5DC] rounded-2xl max-w-lg w-full overflow-hidden shadow-xl my-8">
        <div className="bg-[#FAF9F6] text-[#3D2814] px-6 py-5 flex items-center justify-between border-b border-[#EAE5DC]">
          <div className="flex items-center gap-3">
            <TveezalLogo size="sm" />
            <div>
              <div className="text-xs font-semibold text-[#8C6D46]">
                Tveezal Official Payment Support
              </div>
              <h3 className="font-display text-lg font-bold text-[#3D2814]">
                Complete Payment Support (₹{amount.toLocaleString("en-IN")})
              </h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#57534E] hover:bg-black/5 cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5 text-xs sm:text-sm">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center bg-[#FAF9F6] border border-[#EAE5DC] rounded-xl p-4">
            <div className="sm:col-span-5 flex justify-center">
              <UpiQrCodeSvg amountInr={amount} />
            </div>
            <div className="sm:col-span-7 space-y-2.5">
              <div className="text-xs font-bold text-[#3D2814]">
                Scan UPI QR or Pay via PayPal
              </div>
              <p className="text-xs text-[#57534E] leading-relaxed">
                Scan the QR code with any UPI app (GPay, PhonePe, Paytm) or use our official PayPal link below:
              </p>
              <a
                href={OFFICIAL_PAYPAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-between px-3 py-2 text-xs font-semibold bg-[#589E5D] text-white rounded-lg hover:bg-[#4B8B50] transition-colors"
              >
                <span>Open PayPal (paypal.me/kmwtrahul)</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <div className="flex items-center justify-between bg-white border border-[#EAE5DC] rounded-lg px-3 py-2">
                <span className="font-mono text-xs font-bold text-[#3D2814]">
                  support@tveezal
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#589E5D] hover:underline cursor-pointer"
                >
                  {copiedUpi ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy UPI</span>
                    </>
                  )}
                </button>
              </div>
              <div className="flex items-center justify-between bg-white border border-[#EAE5DC] rounded-lg px-3 py-2">
                <span className="font-mono text-xs font-bold text-[#3D2814] truncate">
                  paypal.me/kmwtrahul
                </span>
                <button
                  type="button"
                  onClick={handleCopyPaypal}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#589E5D] hover:underline cursor-pointer shrink-0"
                >
                  {copiedPaypal ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Link</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#EAE5DC] space-y-3">
            <div className="flex items-start gap-2.5 text-xs text-[#57534E] leading-relaxed">
              <ShieldCheck className="w-4 h-4 text-[#589E5D] shrink-0 mt-0.5" />
              <span>
                Completed payment? Submit your name below for verification and placement in the <strong>Our Supporters</strong> list:
              </span>
            </div>

            {nameSubmitted ? (
              <div className="p-3 rounded-xl bg-[#F2F9F3] border border-[#589E5D]/40 flex items-start gap-2 text-xs text-[#2D5A30]">
                <CheckCircle2 className="w-4 h-4 text-[#589E5D] shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold">
                    Name submitted for verification!
                  </span>{" "}
                  Our team has received your payment details and will add your name to the supporters wall after verification.
                </div>
              </div>
            ) : (
              <form onSubmit={handleAddNameSubmit} className="space-y-2.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    required
                    disabled={isSubmittingName}
                    value={supporterName}
                    onChange={(e) => setSupporterName(e.target.value)}
                    placeholder="Your Name"
                    className="w-full px-3 py-2 rounded-lg bg-white border border-[#EAE5DC] text-xs text-[#3D2814] focus:outline-none focus:border-[#589E5D] disabled:opacity-60"
                  />
                  <input
                    type="email"
                    required
                    disabled={isSubmittingName}
                    value={supporterEmail}
                    onChange={(e) => setSupporterEmail(e.target.value)}
                    placeholder="Your Email"
                    className="w-full px-3 py-2 rounded-lg bg-white border border-[#EAE5DC] text-xs text-[#3D2814] focus:outline-none focus:border-[#589E5D] disabled:opacity-60"
                  />
                </div>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                  <input
                    type="text"
                    disabled={isSubmittingName}
                    value={paymentRef}
                    onChange={(e) => setPaymentRef(e.target.value)}
                    placeholder="UTR / PayPal Transaction ID (Optional)"
                    className="flex-1 px-3 py-2 rounded-lg bg-white border border-[#EAE5DC] text-xs text-[#3D2814] focus:outline-none focus:border-[#589E5D] disabled:opacity-60"
                  />
                  <button
                    type="submit"
                    disabled={isSubmittingName}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold bg-[#589E5D] text-white rounded-lg hover:bg-[#4B8B50] transition-colors cursor-pointer disabled:opacity-70 shrink-0"
                  >
                    {isSubmittingName ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Submitting...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5" />
                        <span>Add Your Name</span>
                      </>
                    )}
                  </button>
                </div>
                {submitError && (
                  <p className="text-[11px] text-[#991B1B]">{submitError}</p>
                )}
              </form>
            )}
          </div>

          <div className="pt-1 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold bg-[#5C3D1E] text-white rounded-xl hover:bg-[#4A2E16] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Heart className="w-3.5 h-3.5" />
              <span>Done</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

interface ArticleReaderModalProps {
  article: TechArticleItem | null;
  onClose: () => void;
  onNavigateSupport: () => void;
}

export const ArticleReaderModal: React.FC<ArticleReaderModalProps> = ({
  article,
  onClose,
  onNavigateSupport,
}) => {
  if (!article) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 overflow-y-auto">
      <div className="bg-[#FAF7F0] border border-[#E6DEC8] rounded-2xl max-w-3xl w-full overflow-hidden shadow-xl my-8">
        <div className="bg-[#F3ECE0] text-[#181A1C] px-6 py-5 flex items-center justify-between border-b border-[#E6DEC8]">
          <div className="flex items-center gap-3">
            <TveezalLogo size="sm" />
            <div className="text-xs font-semibold text-[#9A6F18]">
              {article.category} · {article.publishedDate} · {article.readTime}
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#4A525D] hover:bg-black/5 cursor-pointer"
            aria-label="Close article reader"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6 max-h-[72vh] overflow-y-auto">
          <div className="space-y-2 border-b border-[#E6DEC8] pb-5">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#181A1C] leading-snug">
              {article.title}
            </h2>
            <p className="text-sm sm:text-base text-[#4A525D] leading-relaxed">
              {article.subtitle}
            </p>
            <div className="text-xs text-[#9A6F18] font-medium pt-1">
              By {article.authorRole}
            </div>
          </div>

          <div className="bg-white border border-[#E6DEC8] rounded-xl p-5 space-y-2">
            <div className="text-xs font-bold text-[#181A1C] flex items-center gap-2">
              <BookOpen className="w-3.5 h-3.5 text-[#9A6F18]" />
              <span>Key Takeaways</span>
            </div>
            <ul className="space-y-1.5 text-xs sm:text-sm text-[#4A525D]">
              {article.keyTakeaways.map((point) => (
                <li key={point} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#9A6F18] shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-5">
            {article.sections.map((sec) => (
              <div key={sec.heading} className="space-y-2">
                <h3 className="font-display text-lg font-bold text-[#181A1C]">
                  {sec.heading}
                </h3>
                <p className="text-sm sm:text-base text-[#4A525D] leading-relaxed">
                  {sec.body}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="px-6 py-4 bg-[#F3ECE0] border-t border-[#E6DEC8] flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={() => {
              onClose();
              onNavigateSupport();
            }}
            className="text-xs font-semibold text-[#9A6F18] hover:text-[#181A1C] cursor-pointer"
          >
            Found this helpful? Support Tveezal Editorial →
          </button>
          <button
            onClick={onClose}
            className="px-5 py-2.5 text-xs font-semibold bg-[#181A1C] text-[#FAF7F0] rounded-xl hover:bg-[#2A2D32] cursor-pointer whitespace-nowrap shrink-0"
          >
            Close Article
          </button>
        </div>
      </div>
    </div>
  );
};

interface ShareTveezalModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ShareTveezalModal: React.FC<ShareTveezalModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  if (!isOpen) return null;

  const currentUrl =
    typeof window !== "undefined" ? window.location.href : "https://tveezal.com";
  const shareText =
    "Explore Tveezal — Independent Digital Venture Group for reliable mobile apps, PDF utilities, Telegram bots, and digital books:";

  const handleCopyLink = (key: string, value: string) => {
    navigator.clipboard.writeText(value);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2500);
  };

  const handleNativeShare = async () => {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: "Tveezal — Independent Digital Venture Group",
          text: shareText,
          url: currentUrl,
        });
      } catch {
        // Ignore user cancel
      }
    } else {
      handleCopyLink("site", currentUrl);
    }
  };

  const whatsappShareUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(
    `${shareText} ${currentUrl}`
  )}`;
  const telegramShareUrl = `https://t.me/share/url?url=${encodeURIComponent(
    currentUrl
  )}&text=${encodeURIComponent(shareText)}`;
  const xShareUrl = `https://x.com/intent/tweet?text=${encodeURIComponent(
    `${shareText} ${currentUrl}`
  )}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 overflow-y-auto">
      <div className="bg-white border border-[#EAE5DC] rounded-3xl max-w-lg w-full overflow-hidden shadow-xl my-8">
        <div className="bg-[#FAF9F6] text-[#3D2814] px-6 py-5 flex items-center justify-between border-b border-[#EAE5DC]">
          <div className="flex items-center gap-3">
            <TveezalLogo size="sm" />
            <div>
              <div className="text-xs font-semibold text-[#8C6D46]">
                Tveezal Official Share Hub
              </div>
              <h3 className="font-display text-lg font-bold text-[#3D2814]">
                Share Tveezal With Friends
              </h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#57534E] hover:bg-black/5 cursor-pointer"
            aria-label="Close share modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5 text-xs sm:text-sm">
          {/* 1. Direct Copy Website Link Box */}
          <div className="space-y-2">
            <div className="text-xs font-semibold text-[#5C3D1E]">
              Copy Website Link
            </div>
            <div className="flex items-center justify-between gap-2 bg-[#FAF9F6] border border-[#EAE5DC] rounded-xl px-3.5 py-2.5">
              <span className="font-mono text-xs text-[#3D2814] truncate">
                {currentUrl}
              </span>
              <button
                type="button"
                onClick={() => handleCopyLink("site", currentUrl)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#589E5D] text-white text-xs font-semibold hover:bg-[#4B8B50] transition-colors cursor-pointer shrink-0"
              >
                {copiedKey === "site" ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Link</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* 2. One-Tap Share to WhatsApp, Telegram, X, or Native Share */}
          <div className="space-y-2">
            <div className="text-xs font-semibold text-[#5C3D1E]">
              Share Directly On
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <a
                href={whatsappShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center justify-center gap-1.5 p-3 rounded-xl bg-[#FAF9F6] border border-[#EAE5DC] hover:border-[#C8963E] text-xs font-semibold text-[#3D2814] transition-colors"
              >
                <SocialIconSvg id="whatsapp" className="w-5 h-5 text-[#589E5D]" />
                <span>WhatsApp</span>
              </a>

              <a
                href={telegramShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center justify-center gap-1.5 p-3 rounded-xl bg-[#FAF9F6] border border-[#EAE5DC] hover:border-[#C8963E] text-xs font-semibold text-[#3D2814] transition-colors"
              >
                <SocialIconSvg id="telegram" className="w-5 h-5 text-[#5C3D1E]" />
                <span>Telegram</span>
              </a>

              <a
                href={xShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center justify-center gap-1.5 p-3 rounded-xl bg-[#FAF9F6] border border-[#EAE5DC] hover:border-[#C8963E] text-xs font-semibold text-[#3D2814] transition-colors"
              >
                <SocialIconSvg id="x" className="w-5 h-5 text-[#3D2814]" />
                <span>Post on X</span>
              </a>

              <button
                type="button"
                onClick={handleNativeShare}
                className="flex flex-col items-center justify-center gap-1.5 p-3 rounded-xl bg-[#FAF9F6] border border-[#EAE5DC] hover:border-[#C8963E] text-xs font-semibold text-[#3D2814] transition-colors cursor-pointer"
              >
                <Share2 className="w-5 h-5 text-[#8C6D46]" />
                <span>More Apps</span>
              </button>
            </div>
          </div>

          {/* 3. Quick Copy Official Tveezal Channel Links */}
          <div className="space-y-2 pt-1">
            <div className="text-xs font-semibold text-[#5C3D1E]">
              Copy Official Tveezal Channel Links
            </div>
            <div className="space-y-2">
              {SOCIAL_CHANNELS.map((ch) => (
                <div
                  key={ch.id}
                  className="flex items-center justify-between gap-2 bg-[#FAF9F6] border border-[#EAE5DC] rounded-xl px-3.5 py-2"
                >
                  <div className="flex items-center gap-2.5 truncate">
                    <SocialIconSvg
                      id={ch.id}
                      className="w-4 h-4 text-[#5C3D1E] shrink-0"
                    />
                    <span className="text-xs font-semibold text-[#3D2814]">
                      {ch.name}
                    </span>
                    <span className="text-[11px] font-mono text-[#8C6D46] truncate">
                      ({ch.handle})
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopyLink(ch.id, ch.url)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#589E5D] hover:underline cursor-pointer shrink-0"
                  >
                    {copiedKey === ch.id ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="px-6 py-4 bg-[#FAF9F6] border-t border-[#EAE5DC] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 text-xs font-semibold bg-[#5C3D1E] text-white rounded-xl hover:bg-[#4A2E16] transition-colors cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
