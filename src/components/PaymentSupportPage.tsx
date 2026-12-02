import React, { useState } from "react";
import {
  Copy,
  Check,
  ExternalLink,
  ShieldCheck,
  Loader2,
  CheckCircle2,
  Send,
} from "lucide-react";
import {
  SUPPORTERS_LIST,
  OFFICIAL_PAYPAL_URL,
  RoutePath,
} from "../data/tveezalData";
import {
  FORMSUBMIT_SUPPORT_EMAIL,
  submitViaFormsubmitAjax,
} from "../config/links";
import { UpiQrCodeSvg } from "./Modals";
import { TveezalLogo } from "./TveezalLogo";
import { FaqAccordionSection } from "./FaqAccordionSection";

const PRESET_AMOUNTS = [99, 299, 499, 999];

/**
 * Authentic Two-Tone Blue PayPal Double-P Monogram Logo SVG
 */
export const PayPalLogoSvg: React.FC<{ className?: string }> = ({
  className = "w-5 h-5",
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Back Dark Blue 'P' */}
    <path
      d="M7.076 21.337H2.47a.641.641 0 0 1-.633-.74L4.944.901C5.026.382 5.474 0 5.998 0h7.46c2.57 0 4.578.543 5.69 1.81 1.01 1.15 1.304 2.42 1.012 4.287-.023.143-.047.288-.077.437-.983 5.05-4.349 6.797-8.647 6.797h-2.19c-.524 0-.968.382-1.05.9l-1.12 7.106z"
      fill="#003087"
    />
    {/* Front Bright Blue Overlapping 'P' */}
    <path
      d="M20.082 6.534c-.983 5.05-4.349 6.797-8.647 6.797h-2.19c-.524 0-.968.382-1.05.9l-1.45 9.193a.56.56 0 0 0 .553.647h3.885c.458 0 .847-.334.919-.788l.038-.198.73-4.626.047-.255a.928.928 0 0 1 .918-.788h.578c3.743 0 6.674-1.52 7.531-5.918.358-1.838.173-3.373-.775-4.453a3.69 3.69 0 0 0-.987-.511z"
      fill="#0079C1"
    />
    {/* Overlap Deep Navy Accent */}
    <path
      d="M19.06 6.085a7.77 7.77 0 0 0-.978-.217 12.23 12.23 0 0 0-1.944-.142h-5.887a.924.924 0 0 0-.917.788L8.09 14.4l-.036.23c.082-.518.526-.9 1.05-.9h2.19c4.298 0 7.664-1.747 8.647-6.797.03-.149.054-.294.077-.437a5.19 5.19 0 0 0-.958-.411z"
      fill="#001C64"
    />
  </svg>
);

/**
 * Authentic UPI India Icon Logo SVG (Card frame + Saffron/Green UPI Arrow)
 */
export const UpiLogoSvg: React.FC<{ className?: string }> = ({
  className = "w-5 h-5",
}) => (
  <svg
    viewBox="0 0 28 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Clean Slate Payment Frame */}
    <path
      d="M4 5.5C4 4.39543 4.89543 3.5 6 3.5H16.5"
      stroke="#57534E"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M4 5.5V18.5C4 19.6046 4.89543 20.5 6 20.5H18C19.1046 20.5 20 19.6046 20 18.5V14.5"
      stroke="#57534E"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M7.5 11.5H14.5"
      stroke="#57534E"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M7.5 15.5H16"
      stroke="#57534E"
      strokeWidth="2"
      strokeLinecap="round"
    />
    {/* Signature UPI Saffron-Orange & Green Fast-Forward Arrow Slash */}
    <path
      d="M17.5 12.5L22.5 3.5L25 8L19.5 13.5L17.5 12.5Z"
      fill="#F97316"
    />
    <path
      d="M21 12.5L24.5 6L26.5 9.5L22.5 14L21 12.5Z"
      fill="#16A34A"
    />
  </svg>
);

interface PaymentSupportPageProps {
  onNavigate: (route: RoutePath) => void;
}

export const PaymentSupportPage: React.FC<PaymentSupportPageProps> = ({
  onNavigate,
}) => {
  const [selectedPreset, setSelectedPreset] = useState<number | "custom">(299);
  const [customAmountInput, setCustomAmountInput] = useState<string>("500");
  const [paymentMethod, setPaymentMethod] = useState<"upi" | "paypal">("upi");
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [copiedPaypal, setCopiedPaypal] = useState(false);

  // Add Your Name / Payment Support Verification Form State (Formsubmit.co AJAX)
  const [showAddNameForm, setShowAddNameForm] = useState(false);
  const [supporterName, setSupporterName] = useState("");
  const [supporterReference, setSupporterReference] = useState("");
  const [isSubmittingName, setIsSubmittingName] = useState(false);
  const [nameFormError, setNameFormError] = useState("");
  const [nameFormSuccess, setNameFormSuccess] = useState(false);

  const activeContributionAmount =
    selectedPreset === "custom"
      ? Math.max(1, Number(customAmountInput.replace(/\D/g, "")) || 100)
      : selectedPreset;

  const handleCopyUpi = () => {
    navigator.clipboard.writeText("support@tveezal");
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2500);
  };

  const handleCopyPaypal = () => {
    navigator.clipboard.writeText(OFFICIAL_PAYPAL_URL);
    setCopiedPaypal(true);
    setTimeout(() => setCopiedPaypal(false), 2500);
  };

  const handleAddNameVerificationSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supporterName.trim()) {
      setNameFormError("Please enter your full name.");
      return;
    }
    setNameFormError("");
    setIsSubmittingName(true);

    try {
      await submitViaFormsubmitAjax({
        _subject: `Tveezal Payment Support Verification — ${supporterName.trim()} (Rs ${activeContributionAmount})`,
        supporter_name: supporterName.trim(),
        amount_inr: `Rs ${activeContributionAmount}`,
        payment_method: paymentMethod === "upi" ? "UPI India (support@tveezal)" : "PayPal Global (paypal.me/kmwtrahul)",
        transaction_reference: supporterReference.trim() || "Provided via Payment Support Form",
      });
      setNameFormSuccess(true);
    } catch (err) {
      setNameFormError(
        err instanceof Error
          ? err.message
          : "Unable to submit right now. Please try again."
      );
    } finally {
      setIsSubmittingName(false);
    }
  };

  return (
    <div className="bg-[#F9F8F5] min-h-screen pb-24">
      {/* 1. Centered Minimalist Page Header */}
      <section className="pt-10 sm:pt-16 pb-8 px-4 sm:px-6 text-center">
        <div className="max-w-2xl mx-auto space-y-3.5">
          <div className="flex justify-center">
            <TveezalLogo size="lg" />
          </div>

          <h1
            className="font-display text-4xl sm:text-5xl font-medium tracking-tight text-[#5C3D1E]"
            style={{ textWrap: "balance" }}
          >
            Payment Support
          </h1>

          <p className="text-sm sm:text-base text-[#57534E] max-w-md mx-auto leading-relaxed">
            Support Tveezal directly via UPI or PayPal—simple, transparent, and secure.
          </p>
        </div>
      </section>

      {/* 2. Single Straight, Unified Centered Column (max-w-2xl) */}
      <section className="max-w-2xl mx-auto px-4 sm:px-6 space-y-10">
        {/* Unified Payment Support Card */}
        <div className="bg-white border border-[#EAE5DC] rounded-3xl p-6 sm:p-9 space-y-7 shadow-[0_6px_28px_rgba(0,0,0,0.03)]">
          {/* Reference-Matched Rounded-Full Pill Switcher with Authentic PayPal & UPI Logos */}
          <div className="flex justify-center">
            <div className="inline-grid grid-cols-2 gap-1.5 p-1.5 bg-[#F5EFE4] border border-[#E8DFCE] rounded-full w-full max-w-md">
              <button
                type="button"
                onClick={() => setPaymentMethod("paypal")}
                className={`flex items-center justify-center gap-2.5 py-2.5 px-5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  paymentMethod === "paypal"
                    ? "bg-[#CDBBA0] text-[#3B2313] shadow-xs"
                    : "text-[#4A453E] hover:text-[#2C1E14]"
                }`}
              >
                <span>PayPal Global</span>
                <PayPalLogoSvg className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod("upi")}
                className={`flex items-center justify-center gap-2.5 py-2.5 px-5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  paymentMethod === "upi"
                    ? "bg-[#CDBBA0] text-[#3B2313] shadow-xs"
                    : "text-[#4A453E] hover:text-[#2C1E14]"
                }`}
              >
                <UpiLogoSvg className="w-5 h-5 sm:w-5 sm:h-5 shrink-0" />
                <span>UPI India</span>
              </button>
            </div>
          </div>

          {/* Step 1: Clean Amount Selector */}
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs font-medium text-[#8C6D46]">
              <span>Select Support Amount</span>
              <span className="font-mono font-semibold text-[#5C3D1E]">
                Selected: ₹{activeContributionAmount.toLocaleString("en-IN")}
              </span>
            </div>

            <div className="grid grid-cols-4 gap-2.5">
              {PRESET_AMOUNTS.map((amt) => {
                const isSelected = selectedPreset === amt;
                return (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => setSelectedPreset(amt)}
                    className={`py-3 rounded-xl border text-center transition-all cursor-pointer ${
                      isSelected
                        ? "bg-[#589E5D] text-white border-[#589E5D] shadow-xs"
                        : "bg-[#FAF9F6] text-[#3D2814] border-[#EAE5DC] hover:border-[#C8963E]"
                    }`}
                  >
                    <div className="text-base sm:text-lg font-bold font-mono tabular-nums">
                      ₹{amt}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Clean Inline Custom Amount Bar */}
            <div className="flex items-center bg-[#FAF9F6] border border-[#EAE5DC] rounded-xl overflow-hidden focus-within:border-[#5C3D1E]">
              <span className="px-4 py-2.5 text-xs font-medium text-[#57534E] border-r border-[#EAE5DC] bg-white whitespace-nowrap">
                Custom Amount (₹)
              </span>
              <input
                id="custom-amt-page"
                type="number"
                min={10}
                max={100000}
                value={customAmountInput}
                onFocus={() => setSelectedPreset("custom")}
                onChange={(e) => {
                  setSelectedPreset("custom");
                  setCustomAmountInput(e.target.value);
                }}
                placeholder="Enter amount..."
                className="w-full px-3.5 py-2.5 text-sm font-mono font-semibold text-[#3D2814] bg-transparent focus:outline-none tabular-nums"
              />
            </div>
          </div>

          {/* Step 2: Active Payment Panel (Clean & Centered) */}
          {paymentMethod === "upi" ? (
            <div className="bg-[#FAF9F6] border border-[#EAE5DC] rounded-2xl p-6 text-center space-y-5">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#EAE5DC] text-xs font-semibold text-[#3D2814]">
                  <UpiLogoSvg className="w-4 h-4" />
                  <span>UPI India · GPay · PhonePe · Paytm</span>
                </div>
                <div className="text-xl font-bold font-mono text-[#3D2814] tabular-nums pt-1">
                  ₹{activeContributionAmount.toLocaleString("en-IN")}
                </div>
              </div>

              <div className="flex justify-center">
                <UpiQrCodeSvg amountInr={activeContributionAmount} />
              </div>

              {/* Copyable UPI ID Pill */}
              <div className="max-w-xs mx-auto bg-white border border-[#EAE5DC] rounded-xl px-4 py-2.5 flex items-center justify-between gap-3">
                <span className="font-mono text-xs sm:text-sm font-semibold text-[#3D2814]">
                  support@tveezal
                </span>
                <button
                  type="button"
                  onClick={handleCopyUpi}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#589E5D] hover:underline cursor-pointer shrink-0"
                >
                  {copiedUpi ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy UPI ID</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-[#FAF9F6] border border-[#EAE5DC] rounded-2xl p-6 text-center space-y-5">
              <div className="w-12 h-12 mx-auto rounded-2xl bg-white border border-[#EAE5DC] flex items-center justify-center">
                <PayPalLogoSvg className="w-6 h-6" />
              </div>

              <div className="space-y-1.5 max-w-md mx-auto">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#8C6D46]">
                  Official International & Global Payment
                </div>
                <h2 className="font-display text-2xl font-medium text-[#3D2814]">
                  Pay via Official PayPal
                </h2>
                <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">
                  Click below to open our official PayPal page and send your contribution of{" "}
                  <strong className="font-mono text-[#3D2814]">
                    ₹{activeContributionAmount.toLocaleString("en-IN")}
                  </strong>{" "}
                  (or any currency).
                </p>
              </div>

              {/* Copyable PayPal Link Pill */}
              <div className="max-w-xs mx-auto bg-white border border-[#EAE5DC] rounded-xl px-4 py-2.5 flex items-center justify-between gap-3">
                <span className="font-mono text-xs sm:text-sm font-semibold text-[#3D2814] truncate">
                  paypal.me/kmwtrahul
                </span>
                <button
                  type="button"
                  onClick={handleCopyPaypal}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#589E5D] hover:underline cursor-pointer shrink-0"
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

              <div className="pt-1">
                <a
                  href={OFFICIAL_PAYPAL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 text-sm font-medium bg-[#589E5D] text-white rounded-xl hover:bg-[#4B8B50] transition-colors shadow-xs"
                >
                  <span className="w-5 h-5 rounded-full bg-white flex items-center justify-center shrink-0">
                    <PayPalLogoSvg className="w-3.5 h-3.5" />
                  </span>
                  <span>Open PayPal (paypal.me/kmwtrahul)</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          )}

          {/* Quick Bottom Switch Bar so both PayPal & UPI are always 1 click away */}
          <div className="pt-1 border-t border-[#EFECE6] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#57534E]">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#589E5D] shrink-0" />
              <span>Verified supporters are added to the list after payment.</span>
            </div>

            <a
              href={OFFICIAL_PAYPAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-[#589E5D] hover:underline shrink-0"
            >
              <PayPalLogoSvg className="w-3.5 h-3.5" />
              <span>paypal.me/kmwtrahul</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* 3. Official Verified Line-by-Line "Our Supporters" List (Exact Same Centered Width max-w-2xl) */}
        <div className="bg-white border border-[#EAE5DC] rounded-3xl p-6 sm:p-9 space-y-6 shadow-[0_6px_28px_rgba(0,0,0,0.025)]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div className="space-y-1">
              <h2 className="font-display text-3xl font-normal text-[#5C3D1E]">
                Our Supporters
              </h2>
              <p className="text-sm text-[#57534E]">
                Community members who backed Tveezal
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FAF9F6] border border-[#EAE5DC] text-xs font-medium text-[#5C3D1E]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#589E5D]" />
                <span>Verified by Tveezal</span>
              </div>

              <button
                type="button"
                onClick={() => {
                  setShowAddNameForm(!showAddNameForm);
                  setNameFormSuccess(false);
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FAF9F6] border border-[#EAE5DC] hover:border-[#C8963E] text-xs font-semibold text-[#5C3D1E] transition-colors cursor-pointer"
              >
                <span>{showAddNameForm ? "Hide Verification Form" : "Completed Payment? Submit Name"}</span>
              </button>
            </div>
          </div>

          {/* Formsubmit.co AJAX Payment Verification / Add Your Name Request Form */}
          {showAddNameForm && (
            <div className="p-5 rounded-2xl bg-[#FAF9F6] border border-[#EAE5DC] space-y-4">
              {nameFormSuccess ? (
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#3D2814]">
                    <CheckCircle2 className="w-4 h-4 text-[#589E5D]" />
                    <span>Verification Request Sent</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">
                    Thank you, <strong>{supporterName}</strong>! Your payment details (Rs {activeContributionAmount}) have been sent to{" "}
                    <span className="font-mono">{FORMSUBMIT_SUPPORT_EMAIL}</span>. Once verified by our team, your name will appear on the Our Supporters list.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleAddNameVerificationSubmit}
                  className="space-y-3.5"
                  noValidate
                >
                  <div className="text-xs text-[#57534E]">
                    Submit your name and UPI UTR / PayPal transaction reference for admin verification:
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-[#3D2814] mb-1">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        value={supporterName}
                        onChange={(e) => setSupporterName(e.target.value)}
                        placeholder="Full Name"
                        className="w-full px-3.5 py-2 text-xs sm:text-sm bg-white border border-[#EAE5DC] rounded-xl text-[#3D2814] focus:outline-none focus:border-[#5C3D1E]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#3D2814] mb-1">
                        UTR / PayPal Email (Optional)
                      </label>
                      <input
                        type="text"
                        value={supporterReference}
                        onChange={(e) => setSupporterReference(e.target.value)}
                        placeholder="Transaction ID or Email"
                        className="w-full px-3.5 py-2 text-xs sm:text-sm bg-white border border-[#EAE5DC] rounded-xl text-[#3D2814] focus:outline-none focus:border-[#5C3D1E]"
                      />
                    </div>
                  </div>

                  {nameFormError && (
                    <div className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                      {nameFormError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmittingName}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold bg-[#589E5D] text-white rounded-xl hover:bg-[#4B8B50] disabled:opacity-60 transition-colors cursor-pointer"
                  >
                    {isSubmittingName ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Submitting for Verification...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5" />
                        <span>Submit Name for Verification</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          )}

          {/* Clean Line-by-Line List with Circular Initial Avatar, Name, and Amount Badge */}
          <div className="divide-y divide-[#EFECE6] border-t border-b border-[#EFECE6]">
            {SUPPORTERS_LIST.map((supporter) => {
              const initial =
                supporter.name.trim().charAt(0).toUpperCase() || "T";
              return (
                <div
                  key={supporter.id}
                  className="py-4.5 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-11 h-11 rounded-full bg-[#F3E3BE] border border-[#D3A64C] text-[#8B5E1A] font-medium text-base flex items-center justify-center shrink-0">
                      {initial}
                    </div>
                    <span className="text-base sm:text-lg font-bold text-[#2C1E14]">
                      {supporter.name}
                    </span>
                  </div>

                  <span className="px-4 py-1.5 rounded-full bg-[#708463] text-white text-xs sm:text-sm font-semibold tabular-nums shrink-0">
                    Rs {supporter.amountInr}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Subtle Link to Contact / Business Page */}
          <div className="pt-1 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-[#57534E]">
            <span>Want to talk to us or discuss a business partnership?</span>
            <button
              type="button"
              onClick={() => onNavigate("/contact")}
              className="font-semibold text-[#5C3D1E] underline hover:text-[#589E5D] cursor-pointer"
            >
              Contact & Business Page →
            </button>
          </div>
        </div>

        {/* 4. Smooth CSS-Animated Interactive FAQ Accordion Section (Payment, Products, Community, Business) */}
        <FaqAccordionSection
          defaultCategory="All"
          title="Support & Payment FAQs"
          subtitle="Click on any question below to smoothly expand answers about Payments, Community, Products, and Business."
        />
      </section>
    </div>
  );
};
