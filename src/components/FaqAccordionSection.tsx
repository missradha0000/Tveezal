import React, { useState } from "react";
import {
  ChevronDown,
  Search,
  CreditCard,
  Smartphone,
  Users,
  Briefcase,
  HelpCircle,
} from "lucide-react";

export type FaqCategory =
  | "All"
  | "Payment"
  | "Products"
  | "Community"
  | "Business & General";

export interface FaqItem {
  id: string;
  category: Exclude<FaqCategory, "All">;
  q: string;
  a: string;
}

export const COMPREHENSIVE_FAQS: FaqItem[] = [
  // 1. Payment Related FAQs
  {
    id: "pay-1",
    category: "Payment",
    q: "How can I make a payment to support Tveezal from India or internationally?",
    a: "On our Payment Support page (#/support), users in India can select any preset amount (₹99, ₹299, ₹499, ₹999) or enter a custom amount and pay directly via UPI (support@tveezal) using GPay, PhonePe, or Paytm. International supporters can switch to 'PayPal Global' and contribute securely via our official PayPal link (paypal.me/kmwtrahul).",
  },
  {
    id: "pay-2",
    category: "Payment",
    q: "How does my name get added to the 'Our Supporters' list after payment?",
    a: "To keep the Our Supporters list 100% genuine and prevent fake entries, public self-adding is disabled. Once your payment via UPI (support@tveezal) or PayPal (paypal.me/kmwtrahul) is completed, our team verifies the transaction and adds your name and contribution amount directly. You may also email your payment screenshot or preferred display name to Tveezal@gmail.com.",
  },
  {
    id: "pay-3",
    category: "Payment",
    q: "What should I do if I face a payment issue or need a confirmation receipt?",
    a: "If a UPI or PayPal transaction is delayed or you require an official confirmation for an E-Book purchase or contribution, please email Tveezal@gmail.com with your transaction reference ID or use our Contact form. Our support desk resolves all payment queries within 24 hours.",
  },

  // 2. Products & Books Related FAQs
  {
    id: "prod-1",
    category: "Products",
    q: "How do I download and install the official Tveezal Save Android APK?",
    a: "Visit the Products page (#/ventures) and click 'Download APK' on the Tveezal Save card, or download verified signed builds from our official Telegram channel (@tveezalofficial). Tveezal Save is built for Android 10 to 14+ using Google's Scoped Storage (SAF) for safe, local media organization.",
  },
  {
    id: "prod-2",
    category: "Products",
    q: "How do I receive my Tveezal Digital Book (PDF / EPUB) after purchasing?",
    a: "Go to the Books page (#/books), click 'Buy / Download' on any handbook, complete the payment via UPI or PayPal in the checkout window, and click 'Confirm & Download E-Book'. Your DRM-free edition is downloaded immediately for offline reading across all your devices.",
  },
  {
    id: "prod-3",
    category: "Products",
    q: "Are Tveezal PDF Web Utilities and Telegram Bots safe for private documents?",
    a: "Yes. Tveezal browser utilities process your PDFs and images locally in your device memory without uploading personal files to third-party servers. Our official Telegram bots (@TveezalSaveBot and @TveezalDocsBot) process tasks ephemerally and automatically purge files immediately after delivery.",
  },

  // 3. Community Related FAQs
  {
    id: "comm-1",
    category: "Community",
    q: "How can I join the official Tveezal Community channels?",
    a: "Visit our dedicated Community page (#/community) to join our official Telegram Channel (t.me/tveezalofficial), WhatsApp Channel, YouTube (@Tveezal), X (@tveezal), Instagram, and Facebook in one click.",
  },
  {
    id: "comm-2",
    category: "Community",
    q: "What benefits and updates do Tveezal Community members get?",
    a: "Community members receive instant release notifications for new APK builds, direct links to new Telegram bots and web tools, step-by-step video tutorials, and early access to upcoming Tveezal digital handbooks.",
  },
  {
    id: "comm-3",
    category: "Community",
    q: "How can I suggest a new app, Telegram bot, or tool idea to Tveezal?",
    a: "We build many of our tools directly from community suggestions! Go to the Contact page (#/contact), choose 'Suggest a New Idea / Feature' in the form, or email your idea to Tveezal@gmail.com.",
  },

  // 4. Business, Partnership & General FAQs
  {
    id: "biz-1",
    category: "Business & General",
    q: "How can brands or companies collaborate with Tveezal for Business Partnerships?",
    a: "For brand sponsorships, custom Telegram bot or web tool development, media collaborations, or B2B licensing, visit the Contact & Business page (#/contact) and select 'Business & Partnership Inquiry', or email our business desk directly at Tveezal@gmail.com.",
  },
  {
    id: "biz-2",
    category: "Business & General",
    q: "Does Tveezal show intrusive ads or sell user data?",
    a: "Never. Tveezal is an independent digital venture group committed to clean, distraction-free interfaces and strict user privacy. Our work is sustained through direct digital book sales and voluntary community payment support.",
  },
  {
    id: "biz-3",
    category: "Business & General",
    q: "How fast does the Tveezal team respond to emails and contact messages?",
    a: "Every inquiry sent via our Contact & Business page or emailed directly to Tveezal@gmail.com is reviewed personally by our core team, with a standard response time of under 24 hours.",
  },
];

const CATEGORIES: FaqCategory[] = [
  "All",
  "Payment",
  "Products",
  "Community",
  "Business & General",
];

interface FaqAccordionSectionProps {
  externalSearchQuery?: string;
  onClearExternalSearch?: () => void;
  defaultCategory?: FaqCategory;
  title?: string;
  subtitle?: string;
}

export const FaqAccordionSection: React.FC<FaqAccordionSectionProps> = ({
  externalSearchQuery = "",
  onClearExternalSearch,
  defaultCategory = "All",
  title = "Frequently Asked Questions",
  subtitle = "Click on any question below to smoothly expand its answer across Payment, Community, Products, and Business.",
}) => {
  const [selectedCategory, setSelectedCategory] =
    useState<FaqCategory>(defaultCategory);
  const [localSearch, setLocalSearch] = useState("");
  const [openFaqId, setOpenFaqId] = useState<string | null>("pay-1");

  const effectiveSearch = (externalSearchQuery || localSearch).trim();

  const filteredFaqs = COMPREHENSIVE_FAQS.filter((item) => {
    const matchesCategory =
      selectedCategory === "All" || item.category === selectedCategory;
    const matchesSearch =
      !effectiveSearch ||
      item.q.toLowerCase().includes(effectiveSearch.toLowerCase()) ||
      item.a.toLowerCase().includes(effectiveSearch.toLowerCase()) ||
      item.category.toLowerCase().includes(effectiveSearch.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getCategoryIcon = (cat: FaqCategory) => {
    switch (cat) {
      case "Payment":
        return <CreditCard className="w-3.5 h-3.5" />;
      case "Products":
        return <Smartphone className="w-3.5 h-3.5" />;
      case "Community":
        return <Users className="w-3.5 h-3.5" />;
      case "Business & General":
        return <Briefcase className="w-3.5 h-3.5" />;
      default:
        return <HelpCircle className="w-3.5 h-3.5" />;
    }
  };

  return (
    <div
      id="faqs-section"
      className="bg-white border border-[#EAE5DC] rounded-3xl p-6 sm:p-9 space-y-6 shadow-[0_6px_28px_rgba(0,0,0,0.025)]"
    >
      {/* Header + Optional Search Bar */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#EFECE6] pb-5">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#8C6D46]">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Complete Help & Knowledge Base</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#5C3D1E]">
            {title}
          </h2>
          <p className="text-xs sm:text-sm text-[#57534E] max-w-2xl leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* Inline FAQ Filter Search */}
        <div className="w-full md:w-64 shrink-0">
          <div className="relative flex items-center bg-[#FAF9F6] border border-[#EAE5DC] rounded-xl px-3.5 py-2 focus-within:border-[#5C3D1E]">
            <Search className="w-3.5 h-3.5 text-[#8C6D46] mr-2 shrink-0" />
            <input
              type="text"
              value={externalSearchQuery || localSearch}
              onChange={(e) => {
                setLocalSearch(e.target.value);
                if (externalSearchQuery && onClearExternalSearch && !e.target.value) {
                  onClearExternalSearch();
                }
              }}
              placeholder="Filter questions..."
              className="w-full text-xs sm:text-sm text-[#3D2814] placeholder-[#A8A29E] bg-transparent focus:outline-none"
            />
            {effectiveSearch && (
              <button
                type="button"
                onClick={() => {
                  setLocalSearch("");
                  if (onClearExternalSearch) onClearExternalSearch();
                }}
                className="text-[11px] font-semibold text-[#589E5D] hover:underline ml-1.5 cursor-pointer shrink-0"
              >
                Clear
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Category Filter Pills (All, Payment, Products, Community, Business & General) */}
      <div className="flex flex-wrap items-center gap-2">
        {CATEGORIES.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                active
                  ? "bg-[#5C3D1E] text-white border-[#5C3D1E] shadow-xs"
                  : "bg-[#FAF9F6] text-[#57534E] border-[#EAE5DC] hover:border-[#C8963E] hover:text-[#3D2814]"
              }`}
            >
              {getCategoryIcon(cat)}
              <span>{cat}</span>
            </button>
          );
        })}
      </div>

      {/* Smooth CSS-Animated Accordion Items */}
      {filteredFaqs.length === 0 ? (
        <div className="p-6 rounded-2xl bg-[#FAF9F6] border border-[#EAE5DC] text-center space-y-2">
          <p className="text-sm text-[#57534E]">
            No matching questions found for "{effectiveSearch}".
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setLocalSearch("");
              if (onClearExternalSearch) onClearExternalSearch();
            }}
            className="text-xs font-semibold text-[#589E5D] hover:underline cursor-pointer"
          >
            Show all questions
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredFaqs.map((faq, idx) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div
                key={faq.id}
                className={`rounded-2xl border transition-all duration-300 ${
                  isOpen
                    ? "bg-[#FAF9F6] border-[#C8963E] shadow-[0_4px_16px_rgba(92,61,30,0.05)]"
                    : "bg-[#FAF9F6]/70 border-[#EAE5DC] hover:border-[#C8963E] hover:bg-[#FAF9F6]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${faq.id}`}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer select-none"
                >
                  <div className="flex items-start sm:items-center gap-3.5">
                    <span
                      className={`w-7 h-7 rounded-lg border text-xs font-mono font-semibold flex items-center justify-center shrink-0 transition-colors duration-300 mt-0.5 sm:mt-0 ${
                        isOpen
                          ? "bg-[#5C3D1E] text-white border-[#5C3D1E]"
                          : "bg-white text-[#8C6D46] border-[#EAE5DC]"
                      }`}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>

                    <div className="space-y-1">
                      <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-[#8C6D46]">
                        {faq.category}
                      </span>
                      <h3 className="text-sm sm:text-base font-semibold text-[#3D2814] leading-snug">
                        {faq.q}
                      </h3>
                    </div>
                  </div>

                  <span
                    className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${
                      isOpen
                        ? "rotate-180 bg-[#5C3D1E] text-white border-[#5C3D1E]"
                        : "bg-white text-[#5C3D1E] border-[#EAE5DC]"
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </span>
                </button>

                {/* Smooth CSS Grid-Row Height & Opacity Transition */}
                <div
                  id={`faq-panel-${faq.id}`}
                  role="region"
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-5 pb-5 pt-2 sm:pl-16 border-t border-[#EFECE6] text-xs sm:text-sm text-[#57534E] leading-relaxed">
                      {faq.a}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
