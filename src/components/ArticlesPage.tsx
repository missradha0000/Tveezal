import React from "react";
import { ShieldCheck, FileText, Scale, ArrowRight } from "lucide-react";
import {
  TECH_ARTICLES,
  OUR_GOALS_AND_PRINCIPLES,
  TechArticleItem,
  RoutePath,
} from "../data/tveezalData";

interface ArticlesPageProps {
  onNavigate: (route: RoutePath) => void;
  onSelectArticle: (article: TechArticleItem) => void;
  onOpenLegal?: (type: "privacy" | "terms") => void;
}

export const ArticlesPage: React.FC<ArticlesPageProps> = ({
  onNavigate,
  onSelectArticle,
  onOpenLegal,
}) => {
  return (
    <div className="bg-[#F9F8F5] min-h-screen pb-24">
      {/* 1. Centered Minimalist Header */}
      <section className="pt-16 sm:pt-20 pb-12 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-3xl mx-auto space-y-4">
          <h1
            className="font-display text-4xl sm:text-5xl font-medium tracking-tight text-[#5C3D1E]"
            style={{ textWrap: "balance" }}
          >
            Rules, Goals & Guides
          </h1>
          <p className="text-base text-[#57534E] max-w-xl mx-auto leading-relaxed">
            Our founding principles, privacy rules, and step-by-step tutorials for getting the most out of Tveezal products.
          </p>
        </div>
      </section>

      {/* 2. Platform Rules & Our Goals (Spacious White Cards) */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {OUR_GOALS_AND_PRINCIPLES.map((rule) => (
            <div
              key={rule.index}
              className="bg-white border border-[#EAE5DC] rounded-2xl p-7 space-y-3 shadow-[0_4px_20px_rgba(0,0,0,0.03)]"
            >
              <div className="flex items-center justify-between text-[#5C3D1E]">
                <ShieldCheck className="w-5 h-5 stroke-[1.75]" />
                <span className="text-xs font-mono text-[#8C6D46]">
                  RULE {rule.index}
                </span>
              </div>
              <h2 className="text-lg font-semibold text-[#3D2814]">
                {rule.title}
              </h2>
              <p className="text-sm text-[#6B6661] leading-relaxed">
                {rule.description}
              </p>
            </div>
          ))}
        </div>

        {/* Official Terms & Privacy Quick Cards */}
        {onOpenLegal && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <button
              type="button"
              onClick={() => onOpenLegal("terms")}
              className="bg-white border border-[#EAE5DC] rounded-2xl p-6 text-left flex items-center justify-between hover:border-[#C8963E] transition-colors cursor-pointer shadow-[0_2px_12px_rgba(0,0,0,0.02)]"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#3D2814]">
                  <Scale className="w-4 h-4 text-[#5C3D1E]" />
                  <span>Terms & Conditions</span>
                </div>
                <p className="text-xs text-[#6B6661]">
                  Read official usage rules for Tveezal apps, tools & books
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-[#589E5D] shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => onOpenLegal("privacy")}
              className="bg-white border border-[#EAE5DC] rounded-2xl p-6 text-left flex items-center justify-between hover:border-[#C8963E] transition-colors cursor-pointer shadow-[0_2px_12px_rgba(0,0,0,0.02)]"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#3D2814]">
                  <ShieldCheck className="w-4 h-4 text-[#5C3D1E]" />
                  <span>Privacy Policy Charter</span>
                </div>
                <p className="text-xs text-[#6B6661]">
                  How we protect local device storage & user privacy
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-[#589E5D] shrink-0" />
            </button>
          </div>
        )}

        {/* 3. How-To Guides & Tech Articles */}
        <div className="space-y-6 pt-4">
          <div className="text-center space-y-1.5">
            <h2 className="font-display text-3xl font-medium text-[#5C3D1E]">
              How-To Guides & Articles
            </h2>
            <p className="text-sm text-[#57534E]">
              Click any guide below to read the full tutorial.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TECH_ARTICLES.map((article) => (
              <article
                key={article.id}
                onClick={() => onSelectArticle(article)}
                className="bg-white border border-[#EAE5DC] rounded-2xl p-7 flex flex-col justify-between space-y-5 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:border-[#C8963E] transition-colors cursor-pointer"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-[#8C6D46]">
                    <FileText className="w-5 h-5 text-[#5C3D1E] stroke-[1.75]" />
                    <span>
                      {article.category} · {article.readTime}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-[#3D2814] leading-snug">
                    {article.title}
                  </h3>
                  <p className="text-sm text-[#6B6661] leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>

                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#589E5D]">
                  <span>Read Full Guide</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="text-center pt-4">
          <button
            onClick={() => onNavigate("/support")}
            className="px-9 py-3.5 text-sm font-medium bg-[#589E5D] text-white rounded-full hover:bg-[#4B8B50] transition-colors shadow-xs cursor-pointer"
          >
            Get Support
          </button>
        </div>
      </section>
    </div>
  );
};
