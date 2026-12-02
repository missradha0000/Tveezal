import React from "react";
import {
  Check,
  Shield,
  TrendingUp,
  Smartphone,
  BookOpen,
  FileText,
  Send,
  ArrowRight,
  Heart,
} from "lucide-react";
import {
  EXECUTIVE_VENTURES,
  TVEEZAL_EBOOKS,
  TECH_ARTICLES,
  SOCIAL_CHANNELS,
  OFFICIAL_CONTACT_EMAIL,
  RoutePath,
  TechArticleItem,
} from "../data/tveezalData";
import { TveezalLogo } from "./TveezalLogo";
import { SocialIconSvg } from "./SocialIcons";

interface HomePageProps {
  onNavigate: (route: RoutePath) => void;
  onSelectArticle: (article: TechArticleItem) => void;
  onOpenLegal: (type: "privacy" | "terms") => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onSelectArticle,
}) => {
  return (
    <div className="pb-20">
      {/* 1. Reference-Matched Minimalist Centered Hero Section */}
      <section className="bg-[#F9F8F5] border-b border-[#EFECE6] py-20 sm:py-28 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="flex justify-center mb-2">
            <TveezalLogo size="xl" />
          </div>

          <h1
            className="font-display font-medium tracking-tight text-[#5C3D1E] leading-[1.15]"
            style={{
              fontSize: "clamp(2.35rem, 4.5vw, 3.75rem)",
              textWrap: "balance",
            }}
          >
            Build faster. Launch simpler.
          </h1>

          <p className="text-base sm:text-lg text-[#57534E] max-w-xl mx-auto leading-relaxed">
            A clean digital toolkit for everyday users and modern teams. Mobile apps, web utilities, Telegram bots, and digital books—simple, secure, and built to scale.
          </p>

          <div className="pt-3 flex flex-wrap items-center justify-center gap-3.5">
            <button
              onClick={() => onNavigate("/ventures")}
              className="px-7 py-3 text-sm font-medium bg-[#589E5D] text-white rounded-xl hover:bg-[#4B8B50] transition-colors shadow-xs cursor-pointer whitespace-nowrap shrink-0"
            >
              Get Started
            </button>
            <button
              onClick={() => onNavigate("/support")}
              className="px-6 py-3 text-sm font-medium bg-white text-[#5C3D1E] border border-[#E6E1D8] rounded-xl hover:bg-[#F5F2EC] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Payment Support
            </button>
          </div>
        </div>
      </section>

      {/* 2. Reference-Matched 3-Card Value Proposition Strip (Reliable, Secure, Scalable) */}
      <section className="bg-white py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-b border-[#EFECE6]">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            <div className="bg-[#FAF9F6] border border-[#EAE5DC] rounded-2xl p-8 text-center space-y-3 shadow-[0_2px_12px_rgba(0,0,0,0.02)]">
              <div className="w-10 h-10 mx-auto flex items-center justify-center text-[#589E5D]">
                <Check className="w-6 h-6 stroke-[1.8]" />
              </div>
              <h2 className="font-display text-2xl font-medium text-[#5C3D1E]">
                Reliable
              </h2>
              <p className="text-sm text-[#57534E] leading-relaxed">
                Consistent performance you can trust across mobile apps, PDF tools, and bots, every time.
              </p>
            </div>

            <div className="bg-[#FAF9F6] border border-[#EAE5DC] rounded-2xl p-8 text-center space-y-3 shadow-[0_2px_12px_rgba(0,0,0,0.02)]">
              <div className="w-10 h-10 mx-auto flex items-center justify-center text-[#589E5D]">
                <Shield className="w-6 h-6 stroke-[1.8]" />
              </div>
              <h2 className="font-display text-2xl font-medium text-[#5C3D1E]">
                Secure
              </h2>
              <p className="text-sm text-[#57534E] leading-relaxed">
                Built-in local security and privacy, designed from the ground up with zero intrusive ads.
              </p>
            </div>

            <div className="bg-[#FAF9F6] border border-[#EAE5DC] rounded-2xl p-8 text-center space-y-3 shadow-[0_2px_12px_rgba(0,0,0,0.02)]">
              <div className="w-10 h-10 mx-auto flex items-center justify-center text-[#589E5D]">
                <TrendingUp className="w-6 h-6 stroke-[1.8]" />
              </div>
              <h2 className="font-display text-2xl font-medium text-[#5C3D1E]">
                Scalable
              </h2>
              <p className="text-sm text-[#57534E] leading-relaxed">
                Grow effortlessly from daily smartphone utilities to automated Telegram workflows and books.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Simple, Spacious Ecosystem Overview (Products, Books, Guides, Support) */}
      <section className="bg-[#F9F8F5] py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-b border-[#EFECE6]">
        <div className="max-w-5xl mx-auto space-y-10">
          <div className="text-center space-y-2 max-w-xl mx-auto">
            <h2 className="font-display text-3xl font-medium text-[#5C3D1E]">
              Explore Tveezal
            </h2>
            <p className="text-sm sm:text-base text-[#57534E]">
              Everything we build—organized simply in one place.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {/* Card 1: Apps, Tools & Telegram Bots */}
            <div
              onClick={() => onNavigate("/ventures")}
              className="bg-white border border-[#EAE5DC] rounded-2xl p-7 flex flex-col justify-between space-y-6 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:border-[#C8963E] transition-colors cursor-pointer"
            >
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-[#FAF9F6] border border-[#EAE5DC] flex items-center justify-center text-[#5C3D1E]">
                  <Smartphone className="w-5 h-5 stroke-[1.75]" />
                </div>
                <h3 className="text-xl font-semibold text-[#3D2814]">
                  Products & Tools
                </h3>
                <p className="text-sm text-[#57534E] leading-relaxed">
                  Explore {EXECUTIVE_VENTURES.length} official releases including Tveezal Save APK, online PDF tools, Telegram bots, and casual games.
                </p>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#589E5D]">
                <span>View Products</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* Card 2: Digital Books Storefront */}
            <div
              onClick={() => onNavigate("/books")}
              className="bg-white border border-[#EAE5DC] rounded-2xl p-7 flex flex-col justify-between space-y-6 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:border-[#C8963E] transition-colors cursor-pointer"
            >
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-[#FAF9F6] border border-[#EAE5DC] flex items-center justify-center text-[#5C3D1E]">
                  <BookOpen className="w-5 h-5 stroke-[1.75]" />
                </div>
                <h3 className="text-xl font-semibold text-[#3D2814]">
                  Digital Books
                </h3>
                <p className="text-sm text-[#57534E] leading-relaxed">
                  Read {TVEEZAL_EBOOKS.length} practical digital handbooks in PDF & EPUB on mobile privacy, automation, and clean workflows.
                </p>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#589E5D]">
                <span>Browse E-Books</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* Card 3: Guides, Rules & Articles */}
            <div
              onClick={() => onNavigate("/articles")}
              className="bg-white border border-[#EAE5DC] rounded-2xl p-7 flex flex-col justify-between space-y-6 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:border-[#C8963E] transition-colors cursor-pointer"
            >
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-[#FAF9F6] border border-[#EAE5DC] flex items-center justify-center text-[#5C3D1E]">
                  <FileText className="w-5 h-5 stroke-[1.75]" />
                </div>
                <h3 className="text-xl font-semibold text-[#3D2814]">
                  Guides & Rules
                </h3>
                <p className="text-sm text-[#57534E] leading-relaxed">
                  Read step-by-step tutorials, tech articles, and our platform rules for privacy-first software.
                </p>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#589E5D]">
                <span>Read Guides</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Featured Guides & Latest Articles (Clean 2-Card Row) */}
      <section className="bg-white py-16 px-4 sm:px-6 lg:px-8 border-b border-[#EFECE6]">
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl font-medium text-[#5C3D1E]">
              Latest Guides & Articles
            </h2>
            <button
              onClick={() => onNavigate("/articles")}
              className="text-xs font-semibold text-[#589E5D] hover:underline cursor-pointer"
            >
              View all guides →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TECH_ARTICLES.slice(0, 2).map((article) => (
              <div
                key={article.id}
                onClick={() => onSelectArticle(article)}
                className="bg-[#FAF9F6] border border-[#EAE5DC] rounded-2xl p-6 space-y-3 hover:border-[#C8963E] transition-colors cursor-pointer"
              >
                <div className="text-xs text-[#8C6D46] font-medium">
                  {article.category} · {article.readTime}
                </div>
                <h3 className="text-lg font-semibold text-[#3D2814] leading-snug">
                  {article.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">
                  {article.excerpt}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Minimalist Official Community & Support Strip */}
      <section className="bg-[#F9F8F5] pt-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto bg-white border border-[#EAE5DC] rounded-2xl p-8 text-center space-y-6 shadow-[0_4px_20px_rgba(0,0,0,0.02)]">
          <div className="space-y-2 max-w-lg mx-auto">
            <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#5C3D1E]">
              Connect With Tveezal
            </h2>
            <p className="text-sm text-[#57534E]">
              Join our official broadcast channels or reach out directly at{" "}
              <button
                type="button"
                onClick={() => onNavigate("/contact")}
                className="font-mono text-[#5C3D1E] underline hover:text-[#589E5D] cursor-pointer"
              >
                {OFFICIAL_CONTACT_EMAIL}
              </button>
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            {SOCIAL_CHANNELS.map((ch) => (
              <a
                key={ch.id}
                href={ch.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={ch.name}
                title={`${ch.name} (${ch.handle})`}
                className="w-10 h-10 rounded-full bg-[#FAF9F6] border border-[#EAE5DC] flex items-center justify-center text-[#5C3D1E] hover:border-[#C8963E] hover:bg-[#5C3D1E] hover:text-white transition-colors"
              >
                <SocialIconSvg id={ch.id} className="w-4 h-4" />
              </a>
            ))}
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => onNavigate("/support")}
              className="inline-flex items-center gap-2 px-7 py-3 text-sm font-medium bg-[#589E5D] text-white rounded-full hover:bg-[#4B8B50] transition-colors shadow-xs cursor-pointer"
            >
              <Heart className="w-4 h-4" />
              <span>Payment Support</span>
            </button>
            <button
              onClick={() => onNavigate("/about")}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium bg-[#FAF9F6] text-[#5C3D1E] border border-[#EAE5DC] rounded-full hover:border-[#C8963E] transition-colors cursor-pointer"
            >
              <span>About Us</span>
            </button>
            <button
              onClick={() => onNavigate("/community")}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium bg-[#FAF9F6] text-[#5C3D1E] border border-[#EAE5DC] rounded-full hover:border-[#C8963E] transition-colors cursor-pointer"
            >
              <span>Community</span>
            </button>
            <button
              onClick={() => onNavigate("/contact")}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium bg-[#FAF9F6] text-[#5C3D1E] border border-[#EAE5DC] rounded-full hover:border-[#C8963E] transition-colors cursor-pointer"
            >
              <span>Contact & Business</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
