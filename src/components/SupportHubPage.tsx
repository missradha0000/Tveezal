import React, { useState } from "react";
import {
  Search,
  MessageSquare,
  HelpCircle,
  FileText,
  Mail,
  Send,
  CheckCircle2,
  ExternalLink,
  Lightbulb,
  Briefcase,
  Handshake,
  Loader2,
  Copy,
  Check,
} from "lucide-react";
import {
  SOCIAL_CHANNELS,
  OFFICIAL_CONTACT_EMAIL,
  RoutePath,
} from "../data/tveezalData";
import {
  FORMSUBMIT_SUPPORT_EMAIL,
  submitViaFormsubmitAjax,
} from "../config/links";
import { SocialIconSvg } from "./SocialIcons";
import { FaqAccordionSection } from "./FaqAccordionSection";

interface SupportHubPageProps {
  onNavigate?: (route: RoutePath) => void;
}

export const SupportHubPage: React.FC<SupportHubPageProps> = ({
  onNavigate,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<
    "contact" | "business" | "faqs"
  >("contact");

  // Direct Contact, Business Partnership & Idea Suggestion Form State
  const [inquiryName, setInquiryName] = useState("");
  const [inquiryEmail, setInquiryEmail] = useState("");
  const [inquiryTopic, setInquiryTopic] = useState(
    "Suggest a New Idea / Feature"
  );
  const [inquiryMessage, setInquiryMessage] = useState("");
  const [inquiryError, setInquiryError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [inquirySubmitted, setInquirySubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(OFFICIAL_CONTACT_EMAIL);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleNavigate = (route: RoutePath) => {
    if (onNavigate) {
      onNavigate(route);
    } else {
      window.location.hash = `#${route}`;
    }
  };

  const selectTopicAndScroll = (
    topic: string,
    tab: "contact" | "business"
  ) => {
    setActiveTab(tab);
    setInquiryTopic(topic);
    setInquirySubmitted(false);
    document
      .getElementById("contact-form-section")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  const handleInquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!inquiryName.trim()) {
      setInquiryError("Please enter your full name or company name.");
      return;
    }
    if (!emailRegex.test(inquiryEmail.trim())) {
      setInquiryError("Please enter a valid email address.");
      return;
    }
    if (inquiryMessage.trim().length < 10) {
      setInquiryError(
        "Please enter your message, partnership proposal, or idea (at least 10 characters)."
      );
      return;
    }
    setInquiryError("");
    setIsSubmitting(true);

    try {
      await submitViaFormsubmitAjax({
        _subject: `Tveezal Contact & Support — ${inquiryTopic}`,
        name: inquiryName.trim(),
        email: inquiryEmail.trim(),
        topic: inquiryTopic,
        message: inquiryMessage.trim(),
      });
      setInquirySubmitted(true);
    } catch (err) {
      setInquiryError(
        err instanceof Error
          ? err.message
          : "Unable to send your message right now. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-[#F9F8F5] min-h-screen pb-24">
      {/* 1. Reference-Matched "Contact, Ideas & Business" Hero Section */}
      <section className="pt-16 sm:pt-20 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center space-y-7">
          <div className="space-y-2">
            <h1
              className="text-4xl sm:text-5xl font-semibold tracking-tight text-[#5C3D1E]"
              style={{ textWrap: "balance" }}
            >
              Contact & Business Hub
            </h1>
            <p className="text-sm sm:text-base text-[#57534E] max-w-xl mx-auto">
              Talk to our team via email, explore business partnerships, suggest a new product idea, or find answers to common questions.
            </p>
          </div>

          {/* Clean Centered Search Bar */}
          <div className="max-w-md mx-auto">
            <div className="relative flex items-center bg-white border border-[#E6E1D8] rounded-xl px-4 py-3 shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
              <Search className="w-4 h-4 text-[#A8A29E] mr-3 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (e.target.value.trim()) setActiveTab("faqs");
                }}
                placeholder="Search FAQs, business or support topics..."
                className="w-full text-sm text-[#3D2814] placeholder-[#A8A29E] focus:outline-none bg-transparent"
              />
            </div>
          </div>

          {/* 4 Spacious White Cards (Contact & Suggest Idea, Business & Partnership, FAQs, Guides) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pt-4 text-left">
            <button
              type="button"
              onClick={() =>
                selectTopicAndScroll("Suggest a New Idea / Feature", "contact")
              }
              className={`bg-white rounded-2xl p-6 sm:p-7 border transition-all text-left space-y-3 shadow-[0_4px_20px_rgba(0,0,0,0.03)] cursor-pointer ${
                activeTab === "contact"
                  ? "border-[#5C3D1E]"
                  : "border-[#EAE5DC] hover:border-[#C8963E]"
              }`}
            >
              <div className="text-[#5C3D1E]">
                <MessageSquare className="w-6 h-6 stroke-[1.75]" />
              </div>
              <h2 className="text-lg font-semibold text-[#3D2814]">
                Contact & Suggest Idea
              </h2>
              <p className="text-xs sm:text-sm text-[#6B6661] leading-relaxed">
                Email us at {OFFICIAL_CONTACT_EMAIL} or share a new product idea
              </p>
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveTab("business");
                setInquiryTopic("Business & Partnership Inquiry");
                document
                  .getElementById("business-partnership-section")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className={`bg-white rounded-2xl p-6 sm:p-7 border transition-all text-left space-y-3 shadow-[0_4px_20px_rgba(0,0,0,0.03)] cursor-pointer ${
                activeTab === "business"
                  ? "border-[#5C3D1E]"
                  : "border-[#EAE5DC] hover:border-[#C8963E]"
              }`}
            >
              <div className="text-[#5C3D1E]">
                <Briefcase className="w-6 h-6 stroke-[1.75]" />
              </div>
              <h2 className="text-lg font-semibold text-[#3D2814]">
                Business & Partnership
              </h2>
              <p className="text-xs sm:text-sm text-[#6B6661] leading-relaxed">
                Brand sponsorships, B2B collaborations & venture partnerships
              </p>
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveTab("faqs");
                document
                  .getElementById("faqs-section")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className={`bg-white rounded-2xl p-6 sm:p-7 border transition-all text-left space-y-3 shadow-[0_4px_20px_rgba(0,0,0,0.03)] cursor-pointer ${
                activeTab === "faqs"
                  ? "border-[#5C3D1E]"
                  : "border-[#EAE5DC] hover:border-[#C8963E]"
              }`}
            >
              <div className="text-[#5C3D1E]">
                <HelpCircle className="w-6 h-6 stroke-[1.75]" />
              </div>
              <h2 className="text-lg font-semibold text-[#3D2814]">FAQs</h2>
              <p className="text-xs sm:text-sm text-[#6B6661] leading-relaxed">
                Find quick answers to common questions
              </p>
            </button>

            <button
              type="button"
              onClick={() => handleNavigate("/articles")}
              className="bg-white rounded-2xl p-6 sm:p-7 border border-[#EAE5DC] hover:border-[#C8963E] transition-all text-left space-y-3 shadow-[0_4px_20px_rgba(0,0,0,0.03)] cursor-pointer"
            >
              <div className="text-[#5C3D1E]">
                <FileText className="w-6 h-6 stroke-[1.75]" />
              </div>
              <h2 className="text-lg font-semibold text-[#3D2814]">Guides</h2>
              <p className="text-xs sm:text-sm text-[#6B6661] leading-relaxed">
                Explore step-by-step how-to guides & rules
              </p>
            </button>
          </div>
        </div>
      </section>

      {/* 2. Dedicated Business & Partnership Section + Direct Contact Form */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 pt-2">
        {/* Dedicated Business & Partnership Card */}
        <div
          id="business-partnership-section"
          className="bg-white border border-[#EAE5DC] rounded-2xl p-6 sm:p-8 space-y-6 shadow-[0_4px_20px_rgba(0,0,0,0.02)]"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#EFECE6] pb-5">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8C6D46]">
                <Handshake className="w-4 h-4" />
                <span>Official B2B & Brand Collaborations</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#5C3D1E]">
                Partnership & Business Inquiries
              </h2>
              <p className="text-sm text-[#57534E] max-w-2xl">
                Partner with Tveezal across our mobile apps, web tools, Telegram automation channels, and digital publications.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() =>
                  selectTopicAndScroll(
                    "Business & Partnership Inquiry",
                    "business"
                  )
                }
                className="px-5 py-2.5 text-xs sm:text-sm font-medium bg-[#589E5D] text-white rounded-xl hover:bg-[#4B8B50] transition-colors cursor-pointer"
              >
                Send Partnership Proposal
              </button>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-medium bg-[#FAF9F6] text-[#5C3D1E] border border-[#EAE5DC] rounded-xl hover:border-[#C8963E] transition-colors cursor-pointer"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#589E5D]" />
                    <span>Copied: {OFFICIAL_CONTACT_EMAIL}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#8C6D46]" />
                    <span>Email: {OFFICIAL_CONTACT_EMAIL}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-5 rounded-xl bg-[#FAF9F6] border border-[#EAE5DC] space-y-2">
              <h3 className="text-sm font-semibold text-[#3D2814]">
                Brand Sponsorships & Promotions
              </h3>
              <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">
                Sponsor Tveezal apps, YouTube tutorials, or our official Telegram & WhatsApp channels to reach active tech users.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[#FAF9F6] border border-[#EAE5DC] space-y-2">
              <h3 className="text-sm font-semibold text-[#3D2814]">
                Custom Bot & Tool Development
              </h3>
              <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">
                Collaborate with Tveezal to build custom Telegram automation bots, PDF utilities, or white-label mobile tools for your business.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[#FAF9F6] border border-[#EAE5DC] space-y-2">
              <h3 className="text-sm font-semibold text-[#3D2814]">
                Distribution & Media Partnerships
              </h3>
              <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">
                Co-publish digital handbooks, bundle software utilities, or partner on joint creator and community ventures.
              </p>
            </div>
          </div>
        </div>

        {/* Contact Us, Business Partnership & Suggest Idea Form Card */}
        <div
          id="contact-form-section"
          className="bg-white border border-[#EAE5DC] rounded-2xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start shadow-[0_4px_20px_rgba(0,0,0,0.02)]"
        >
          <div className="lg:col-span-5 space-y-5">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8C6D46]">
                <Lightbulb className="w-3.5 h-3.5" />
                <span>Direct Email, Business & Idea Box</span>
              </div>
              <h2 className="font-display text-2xl font-medium text-[#5C3D1E]">
                Talk to Us, Partner, or Suggest an Idea
              </h2>
              <p className="text-sm text-[#57534E] leading-relaxed">
                Whether you want to discuss a business partnership, suggest a new app or Telegram bot idea, or ask a question—email us directly or submit the form.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#FAF9F6] border border-[#EAE5DC] space-y-2.5">
              <div className="text-xs text-[#6B6661]">Official Support & Business Email</div>
              <div className="font-mono text-base font-semibold text-[#3D2814]">
                {OFFICIAL_CONTACT_EMAIL}
              </div>
              <div className="text-[11px] font-mono text-[#8C6D46]">
                Direct Support Desk: {FORMSUBMIT_SUPPORT_EMAIL}
              </div>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-[#589E5D] text-white rounded-lg hover:bg-[#4B8B50] transition-colors cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Email Copied</span>
                    </>
                  ) : (
                    <>
                      <Mail className="w-3.5 h-3.5" />
                      <span>Copy Official Email</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {SOCIAL_CHANNELS.slice(0, 4).map((ch) => (
                <a
                  key={ch.id}
                  href={ch.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-2 p-3 rounded-xl bg-[#FAF9F6] border border-[#EAE5DC] hover:border-[#C8963E] text-xs font-medium text-[#3D2814]"
                >
                  <span className="flex items-center gap-2">
                    <SocialIconSvg
                      id={ch.id}
                      className="w-3.5 h-3.5 text-[#5C3D1E]"
                    />
                    <span>{ch.name}</span>
                  </span>
                  <ExternalLink className="w-3 h-3 text-[#8C6D46]" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            {inquirySubmitted ? (
              <div className="p-6 rounded-2xl bg-[#FAF9F6] border border-[#589E5D] space-y-3">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#3D2814]">
                  <CheckCircle2 className="w-5 h-5 text-[#589E5D]" />
                  <span>Message Sent Successfully</span>
                </div>
                <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">
                  Thank you, <strong>{inquiryName}</strong>! Your submission under{" "}
                  <strong>{inquiryTopic}</strong> has been delivered directly to{" "}
                  <span className="font-mono">{FORMSUBMIT_SUPPORT_EMAIL}</span>, and our team will reply to{" "}
                  <span className="font-mono">{inquiryEmail}</span>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setInquirySubmitted(false);
                    setInquiryMessage("");
                  }}
                  className="px-4 py-2 text-xs font-medium bg-[#589E5D] text-white rounded-lg cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleInquirySubmit}
                className="space-y-4"
                noValidate
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="inq-name"
                      className="block text-xs font-medium text-[#3D2814] mb-1.5"
                    >
                      Your Name / Company Name
                    </label>
                    <input
                      id="inq-name"
                      type="text"
                      value={inquiryName}
                      onChange={(e) => setInquiryName(e.target.value)}
                      placeholder="Full Name or Brand Name"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#EAE5DC] rounded-xl text-[#3D2814] focus:outline-none focus:border-[#5C3D1E]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inq-email"
                      className="block text-xs font-medium text-[#3D2814] mb-1.5"
                    >
                      Your Email Address
                    </label>
                    <input
                      id="inq-email"
                      type="email"
                      value={inquiryEmail}
                      onChange={(e) => setInquiryEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#EAE5DC] rounded-xl text-[#3D2814] focus:outline-none focus:border-[#5C3D1E]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inq-topic"
                    className="block text-xs font-medium text-[#3D2814] mb-1.5"
                  >
                    What would you like to talk about?
                  </label>
                  <select
                    id="inq-topic"
                    value={inquiryTopic}
                    onChange={(e) => setInquiryTopic(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#EAE5DC] rounded-xl text-[#3D2814] focus:outline-none focus:border-[#5C3D1E]"
                  >
                    <option value="Business & Partnership Inquiry">
                      Business & Partnership Inquiry
                    </option>
                    <option value="Sponsorship & Brand Collaboration">
                      Sponsorship & Brand Collaboration
                    </option>
                    <option value="Suggest a New Idea / Feature">
                      Suggest a New Idea / Feature
                    </option>
                    <option value="General Conversation / Inquiry">
                      General Conversation / Inquiry
                    </option>
                    <option value="Tveezal Save (Flagship Mobile App)">
                      Tveezal Save (Flagship Mobile App)
                    </option>
                    <option value="Tveezal PDF & Web Utilities">
                      Tveezal PDF & Web Utilities
                    </option>
                    <option value="Tveezal Telegram Bots (@tveezalofficial)">
                      Tveezal Telegram Bots (@tveezalofficial)
                    </option>
                    <option value="Tveezal Digital Books & E-Books">
                      Tveezal Digital Books & E-Books
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="inq-msg"
                    className="block text-xs font-medium text-[#3D2814] mb-1.5"
                  >
                    Your Message, Business Proposal, or Idea
                  </label>
                  <textarea
                    id="inq-msg"
                    rows={4}
                    value={inquiryMessage}
                    onChange={(e) => setInquiryMessage(e.target.value)}
                    placeholder="Share your business partnership proposal, new idea, or question..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#EAE5DC] rounded-xl text-[#3D2814] focus:outline-none focus:border-[#5C3D1E]"
                  />
                </div>

                {inquiryError && (
                  <div className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-3.5 py-2.5">
                    {inquiryError}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-xs sm:text-sm font-medium bg-[#589E5D] text-white rounded-xl hover:bg-[#4B8B50] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message / Proposal</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Smooth CSS-Animated Interactive FAQ Accordion Section */}
        <FaqAccordionSection
          externalSearchQuery={searchQuery}
          onClearExternalSearch={() => setSearchQuery("")}
          defaultCategory="All"
        />
      </section>
    </div>
  );
};
