import React from "react";
import {
  ShieldCheck,
  Target,
  Compass,
  Lock,
  Cpu,
  EyeOff,
  CheckCircle2,
  ArrowRight,
  Heart,
  Mail,
  Scale,
} from "lucide-react";
import {
  OUR_GOALS_AND_PRINCIPLES,
  OFFICIAL_CONTACT_EMAIL,
  RoutePath,
} from "../data/tveezalData";
import { TveezalLogo } from "./TveezalLogo";

interface AboutPageProps {
  onNavigate: (route: RoutePath) => void;
  onOpenLegal?: (type: "privacy" | "terms") => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  onNavigate,
  onOpenLegal,
}) => {
  return (
    <div className="bg-[#F9F8F5] min-h-screen pb-24">
      {/* 1. Centered Executive Hero: Who We Are */}
      <section className="pt-14 sm:pt-20 pb-12 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-3xl mx-auto space-y-5">
          <div className="flex justify-center">
            <TveezalLogo size="xl" />
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#EAE5DC] text-xs font-semibold uppercase tracking-widest text-[#8C6D46]">
            <span>Independent Digital Venture Group</span>
          </div>

          <h1
            className="font-display text-4xl sm:text-5xl font-medium tracking-tight text-[#5C3D1E]"
            style={{ textWrap: "balance" }}
          >
            About Tveezal
          </h1>

          <p className="text-base sm:text-lg text-[#57534E] max-w-2xl mx-auto leading-relaxed">
            Tveezal is an independent digital brand and multi-domain venture studio dedicated to building reliable mobile applications, browser utilities, Telegram automation tools, and practical digital handbooks.
          </p>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* 2. Who We Are & Our Mission (2-Column Executive Split) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-stretch">
          {/* Card 1: Who We Are */}
          <div className="bg-white border border-[#EAE5DC] rounded-3xl p-7 sm:p-9 flex flex-col justify-between space-y-6 shadow-[0_6px_28px_rgba(0,0,0,0.025)]">
            <div className="space-y-4">
              <div className="w-11 h-11 rounded-2xl bg-[#FAF9F6] border border-[#EAE5DC] flex items-center justify-center text-[#5C3D1E]">
                <Compass className="w-5 h-5 stroke-[1.75]" />
              </div>

              <div className="space-y-2">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#8C6D46]">
                  01 · Who We Are
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#3D2814]">
                  An Independent Venture House Built for Everyday Utility
                </h2>
              </div>

              <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
                Founded with the belief that everyday software should be calm, trustworthy, and effortless to use, Tveezal operates as a unified parent brand across four digital verticals: native Android software (flagship <strong>Tveezal Save</strong>), instant browser-based document tools, automated Telegram bots, and <strong>Tveezal Press</strong> digital publications.
              </p>
            </div>

            <div className="pt-4 border-t border-[#EFECE6] flex flex-wrap items-center gap-4 text-xs font-medium text-[#5C3D1E]">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#589E5D]" />
                <span>100% Independent Studio</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#589E5D]" />
                <span>Multi-Platform Ecosystem</span>
              </span>
            </div>
          </div>

          {/* Card 2: Our Mission */}
          <div className="bg-white border border-[#EAE5DC] rounded-3xl p-7 sm:p-9 flex flex-col justify-between space-y-6 shadow-[0_6px_28px_rgba(0,0,0,0.025)]">
            <div className="space-y-4">
              <div className="w-11 h-11 rounded-2xl bg-[#FAF9F6] border border-[#EAE5DC] flex items-center justify-center text-[#5C3D1E]">
                <Target className="w-5 h-5 stroke-[1.75]" />
              </div>

              <div className="space-y-2">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#8C6D46]">
                  02 · Our Mission
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#3D2814]">
                  Simplicity, Speed, and Dignified Software Design
                </h2>
              </div>

              <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
                Our mission is to replace bloated, ad-heavy utilities with clean, high-performance digital tools that respect your time and device resources. Whether you are organizing local media on Android, compressing a PDF in your browser, or automating tasks on Telegram, every Tveezal product is engineered to work immediately with zero friction.
              </p>
            </div>

            <div className="pt-4 border-t border-[#EFECE6] flex flex-wrap items-center gap-4 text-xs font-medium text-[#5C3D1E]">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#589E5D]" />
                <span>Zero Software Bloat</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#589E5D]" />
                <span>Fast & Accessible Tools</span>
              </span>
            </div>
          </div>
        </div>

        {/* 3. What We Do for Privacy & Security (Dedicated Privacy Architecture Section) */}
        <div className="bg-white border border-[#EAE5DC] rounded-3xl p-7 sm:p-10 space-y-8 shadow-[0_6px_28px_rgba(0,0,0,0.025)]">
          <div className="max-w-3xl space-y-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#8C6D46]">
              <ShieldCheck className="w-4 h-4 text-[#589E5D]" />
              <span>03 · Our Privacy & Data Protection Commitment</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#5C3D1E]">
              How Tveezal Protects Your Privacy
            </h2>
            <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
              Privacy at Tveezal is not an afterthought—it is built into the core engineering of every application, web tool, and bot we release.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Privacy Pillar 1 */}
            <div className="p-6 rounded-2xl bg-[#FAF9F6] border border-[#EAE5DC] space-y-3">
              <div className="w-10 h-10 rounded-xl bg-white border border-[#EAE5DC] flex items-center justify-center text-[#5C3D1E]">
                <Cpu className="w-5 h-5 stroke-[1.75]" />
              </div>
              <h3 className="text-lg font-semibold text-[#3D2814]">
                Local-First Device Processing
              </h3>
              <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">
                Our Android apps (such as Tveezal Save) and browser PDF utilities process your files directly inside your local device memory. We never upload your personal photos or private PDFs to external servers.
              </p>
            </div>

            {/* Privacy Pillar 2 */}
            <div className="p-6 rounded-2xl bg-[#FAF9F6] border border-[#EAE5DC] space-y-3">
              <div className="w-10 h-10 rounded-xl bg-white border border-[#EAE5DC] flex items-center justify-center text-[#5C3D1E]">
                <Lock className="w-5 h-5 stroke-[1.75]" />
              </div>
              <h3 className="text-lg font-semibold text-[#3D2814]">
                Zero-Retention Bot Automation
              </h3>
              <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">
                When you use official Tveezal Telegram bots, your tasks are processed ephemerally in temporary memory and automatically purged the moment your output is delivered.
              </p>
            </div>

            {/* Privacy Pillar 3 */}
            <div className="p-6 rounded-2xl bg-[#FAF9F6] border border-[#EAE5DC] space-y-3">
              <div className="w-10 h-10 rounded-xl bg-white border border-[#EAE5DC] flex items-center justify-center text-[#5C3D1E]">
                <EyeOff className="w-5 h-5 stroke-[1.75]" />
              </div>
              <h3 className="text-lg font-semibold text-[#3D2814]">
                No Data Selling or Tracking Ads
              </h3>
              <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">
                We do not sell user data, build hidden behavioral profiles, or embed intrusive third-party ad trackers. Our apps ask only for the minimum permissions required to function.
              </p>
            </div>
          </div>

          {onOpenLegal && (
            <div className="pt-2 border-t border-[#EFECE6] flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs sm:text-sm text-[#57534E]">
                Read our complete legal and privacy documentation:
              </span>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenLegal("privacy")}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#5C3D1E] bg-[#FAF9F6] border border-[#EAE5DC] rounded-xl hover:border-[#C8963E] transition-colors cursor-pointer"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-[#589E5D]" />
                  <span>Read Privacy Policy Charter</span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenLegal("terms")}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#5C3D1E] bg-[#FAF9F6] border border-[#EAE5DC] rounded-xl hover:border-[#C8963E] transition-colors cursor-pointer"
                >
                  <Scale className="w-3.5 h-3.5 text-[#8C6D46]" />
                  <span>Terms & Conditions</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* 4. Our Core Goals & Principles (हमारा क्या गोल है?) */}
        <div className="space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#8C6D46]">
              04 · Our Core Goals & Vision
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#5C3D1E]">
              What Drives Tveezal Forward
            </h2>
            <p className="text-sm sm:text-base text-[#57534E]">
              Four long-term goals that guide every app, utility, and book we publish.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {OUR_GOALS_AND_PRINCIPLES.map((goal) => (
              <div
                key={goal.index}
                className="bg-white border border-[#EAE5DC] rounded-2xl p-7 space-y-3 shadow-[0_4px_20px_rgba(0,0,0,0.025)]"
              >
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-[#FAF9F6] border border-[#EAE5DC] text-xs font-mono font-semibold text-[#8C6D46]">
                    GOAL {goal.index}
                  </span>
                  <ShieldCheck className="w-5 h-5 text-[#589E5D] stroke-[1.75]" />
                </div>
                <h3 className="text-xl font-semibold text-[#3D2814]">
                  {goal.title}
                </h3>
                <p className="text-sm text-[#57534E] leading-relaxed">
                  {goal.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 5. Bottom Executive CTA Card */}
        <div className="bg-white border border-[#EAE5DC] rounded-3xl p-8 sm:p-10 text-center space-y-6 shadow-[0_6px_28px_rgba(0,0,0,0.025)]">
          <div className="max-w-xl mx-auto space-y-2">
            <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#5C3D1E]">
              Explore or Partner With Tveezal
            </h2>
            <p className="text-sm text-[#57534E] leading-relaxed">
              Discover our products and digital books, join our community channels, or write to us directly at{" "}
              <button
                type="button"
                onClick={() => onNavigate("/contact")}
                className="font-mono text-[#5C3D1E] underline hover:text-[#589E5D] cursor-pointer"
              >
                {OFFICIAL_CONTACT_EMAIL}
              </button>
              .
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate("/ventures")}
              className="inline-flex items-center gap-2 px-6 py-3 text-xs sm:text-sm font-medium bg-[#5C3D1E] text-white rounded-full hover:bg-[#4A2E16] transition-colors cursor-pointer"
            >
              <span>Explore Our Products</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate("/books")}
              className="inline-flex items-center gap-2 px-6 py-3 text-xs sm:text-sm font-medium bg-[#FAF9F6] text-[#5C3D1E] border border-[#EAE5DC] rounded-full hover:border-[#C8963E] transition-colors cursor-pointer"
            >
              <span>Digital Books</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate("/contact")}
              className="inline-flex items-center gap-2 px-6 py-3 text-xs sm:text-sm font-medium bg-[#FAF9F6] text-[#5C3D1E] border border-[#EAE5DC] rounded-full hover:border-[#C8963E] transition-colors cursor-pointer"
            >
              <Mail className="w-4 h-4 text-[#8C6D46]" />
              <span>Contact & Business</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate("/support")}
              className="inline-flex items-center gap-2 px-6 py-3 text-xs sm:text-sm font-medium bg-[#589E5D] text-white rounded-full hover:bg-[#4B8B50] transition-colors cursor-pointer"
            >
              <Heart className="w-4 h-4" />
              <span>Payment Support</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
