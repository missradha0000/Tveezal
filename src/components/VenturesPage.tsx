import React, { useState } from "react";
import {
  Smartphone,
  FileText,
  Send,
  Gamepad2,
  Download,
  ExternalLink,
  ArrowRight,
} from "lucide-react";
import {
  EXECUTIVE_VENTURES,
  VentureCardItem,
  VentureCategory,
  RoutePath,
} from "../data/tveezalData";

interface VenturesPageProps {
  onNavigate: (route: RoutePath) => void;
  onTriggerApkDownload: () => void;
  onSelectVenture: (venture: VentureCardItem) => void;
}

const CATEGORIES: VentureCategory[] = [
  "All",
  "Mobile Apps",
  "Web Utilities",
  "Telegram Bots",
  "Gaming",
];

export const VenturesPage: React.FC<VenturesPageProps> = ({
  onNavigate,
  onTriggerApkDownload,
  onSelectVenture,
}) => {
  const [selectedCategory, setSelectedCategory] =
    useState<VentureCategory>("All");

  const filteredVentures =
    selectedCategory === "All"
      ? EXECUTIVE_VENTURES
      : EXECUTIVE_VENTURES.filter((item) => item.category === selectedCategory);

  const getVentureIcon = (type: VentureCardItem["actionType"]) => {
    switch (type) {
      case "apk":
        return <Smartphone className="w-6 h-6 stroke-[1.75]" />;
      case "tool":
        return <FileText className="w-6 h-6 stroke-[1.75]" />;
      case "bot":
        return <Send className="w-6 h-6 stroke-[1.75]" />;
      case "gaming":
        return <Gamepad2 className="w-6 h-6 stroke-[1.75]" />;
    }
  };

  return (
    <div className="bg-[#F9F8F5] min-h-screen pb-24">
      {/* Centered Minimalist Header */}
      <section className="pt-16 sm:pt-20 pb-10 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-3xl mx-auto space-y-4">
          <h1
            className="font-display text-4xl sm:text-5xl font-medium tracking-tight text-[#5C3D1E]"
            style={{ textWrap: "balance" }}
          >
            Our Products & Tools
          </h1>
          <p className="text-base text-[#57534E] max-w-xl mx-auto leading-relaxed">
            Fast mobile applications, browser PDF utilities, automated Telegram bots, and casual games crafted by Tveezal.
          </p>

          {/* Clean Filter Tabs */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-2">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 text-xs font-medium rounded-full border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? "bg-[#5C3D1E] text-white border-[#5C3D1E]"
                      : "bg-white text-[#57534E] border-[#E6E1D8] hover:border-[#C8963E]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Spacious White Product Cards Grid */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVentures.map((venture) => (
            <div
              key={venture.id}
              className="bg-white border border-[#EAE5DC] rounded-2xl p-7 flex flex-col justify-between space-y-6 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:border-[#C8963E] transition-colors"
            >
              <div className="space-y-3.5">
                <div className="flex items-center justify-between">
                  <div className="text-[#5C3D1E]">
                    {getVentureIcon(venture.actionType)}
                  </div>
                  <span className="text-xs text-[#8C6D46] font-medium">
                    {venture.category}
                  </span>
                </div>

                <h2 className="text-xl font-semibold text-[#3D2814] leading-snug">
                  {venture.title.split(" — ")[0]}
                </h2>

                <p className="text-sm text-[#6B6661] leading-relaxed">
                  {venture.subtitle}
                </p>
              </div>

              <div className="pt-4 border-t border-[#F3EFE8] flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => onSelectVenture(venture)}
                  className="text-xs font-medium text-[#5C3D1E] hover:underline cursor-pointer"
                >
                  Details
                </button>

                {venture.actionType === "apk" ? (
                  <button
                    type="button"
                    onClick={onTriggerApkDownload}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium bg-[#589E5D] text-white rounded-xl hover:bg-[#4B8B50] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download APK</span>
                  </button>
                ) : venture.externalHandleOrUrl ? (
                  <a
                    href={venture.externalHandleOrUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium bg-[#589E5D] text-white rounded-xl hover:bg-[#4B8B50] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Open Bot</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => onSelectVenture(venture)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium bg-[#589E5D] text-white rounded-xl hover:bg-[#4B8B50] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>Explore</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Centered CTA Strip */}
        <div className="text-center pt-4">
          <button
            onClick={() => onNavigate("/books")}
            className="px-8 py-3.5 text-sm font-medium bg-[#589E5D] text-white rounded-full hover:bg-[#4B8B50] transition-colors shadow-xs cursor-pointer"
          >
            Browse Digital Books →
          </button>
        </div>
      </section>
    </div>
  );
};
