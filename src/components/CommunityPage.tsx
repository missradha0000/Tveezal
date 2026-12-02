import React from "react";
import {
  ExternalLink,
  ShieldCheck,
  Users,
  Heart,
  MessageSquarePlus,
} from "lucide-react";
import {
  SOCIAL_CHANNELS,
  SUPPORTERS_LIST,
  RoutePath,
} from "../data/tveezalData";
import { TveezalLogo } from "./TveezalLogo";
import { SocialIconSvg } from "./SocialIcons";

interface CommunityPageProps {
  onNavigate: (route: RoutePath) => void;
}

export const CommunityPage: React.FC<CommunityPageProps> = ({
  onNavigate,
}) => {
  return (
    <div className="bg-[#F9F8F5] min-h-screen pb-24">
      {/* 1. Centered Community Hero (Clean White/Off-White matching Home, Products & Contact) */}
      <section className="pt-16 sm:pt-20 pb-12 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-3xl mx-auto space-y-4">
          <div className="flex justify-center">
            <TveezalLogo size="lg" />
          </div>

          <h1
            className="font-display text-4xl sm:text-5xl font-medium tracking-tight text-[#5C3D1E]"
            style={{ textWrap: "balance" }}
          >
            Tveezal Community
          </h1>

          <p className="text-base text-[#57534E] max-w-xl mx-auto leading-relaxed">
            Join our official broadcast channels on Telegram, WhatsApp, YouTube, and X, meet our community supporters, or suggest your next idea.
          </p>
        </div>
      </section>

      {/* 2. Official Social & Community Channels Grid */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SOCIAL_CHANNELS.map((channel) => (
            <a
              key={channel.id}
              href={channel.url}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white border border-[#EAE5DC] rounded-2xl p-6 flex flex-col justify-between space-y-5 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:border-[#C8963E] transition-colors group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-xl bg-[#FAF9F6] border border-[#EAE5DC] flex items-center justify-center text-[#5C3D1E] group-hover:bg-[#5C3D1E] group-hover:text-white transition-colors">
                    <SocialIconSvg id={channel.id} className="w-5 h-5" />
                  </div>
                  <ExternalLink className="w-4 h-4 text-[#8C6D46]" />
                </div>

                <div>
                  <h2 className="text-xl font-semibold text-[#3D2814]">
                    {channel.name}
                  </h2>
                  <div className="text-xs font-mono text-[#8C6D46] mt-0.5">
                    {channel.handle}
                  </div>
                </div>

                <p className="text-sm text-[#6B6661] leading-relaxed">
                  {channel.description}
                </p>
              </div>

              <div className="text-xs font-semibold text-[#589E5D]">
                Join Official Channel →
              </div>
            </a>
          ))}
        </div>

        {/* 3. Community Supporters Roll on Clean White Card (Line-by-Line Avatar + Name + Amount) */}
        <div className="max-w-3xl mx-auto bg-white border border-[#EAE5DC] rounded-2xl p-6 sm:p-10 space-y-6 shadow-[0_4px_20px_rgba(0,0,0,0.02)]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8C6D46]">
                <Users className="w-3.5 h-3.5" />
                <span>Community Roll of Honor</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-normal text-[#5C3D1E]">
                Our Supporters
              </h2>
              <p className="text-sm sm:text-base text-[#57534E]">
                Community members who backed Tveezal
              </p>
            </div>

            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FAF9F6] border border-[#EAE5DC] text-xs font-medium text-[#5C3D1E] self-start sm:self-auto">
              <ShieldCheck className="w-3.5 h-3.5 text-[#589E5D]" />
              <span>Verified by Tveezal</span>
            </div>
          </div>

          <div className="divide-y divide-[#EFECE6] border-t border-b border-[#EFECE6]">
            {SUPPORTERS_LIST.map((supporter) => {
              const initial =
                supporter.name.trim().charAt(0).toUpperCase() || "T";
              return (
                <div
                  key={supporter.id}
                  className="py-5 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-11 h-11 rounded-full bg-[#F3E3BE] border border-[#D3A64C] text-[#8B5E1A] font-medium text-base flex items-center justify-center shrink-0">
                      {initial}
                    </div>
                    <span className="text-lg sm:text-xl font-bold text-[#2C1E14]">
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
        </div>

        {/* 4. Two Action Cards: Payment Support or Contact & Business */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <div className="bg-white border border-[#EAE5DC] rounded-2xl p-7 flex flex-col justify-between space-y-5 shadow-[0_4px_20px_rgba(0,0,0,0.02)]">
            <div className="space-y-2">
              <h3 className="font-display text-2xl font-medium text-[#5C3D1E]">
                Payment Support
              </h3>
              <p className="text-sm text-[#57534E] leading-relaxed">
                Support our independent development via PayPal or UPI and appear on our community supporter list.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate("/support")}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-xs sm:text-sm font-medium bg-[#589E5D] text-white rounded-full hover:bg-[#4B8B50] transition-colors cursor-pointer self-start"
            >
              <Heart className="w-4 h-4" />
              <span>Go to Payment Support</span>
            </button>
          </div>

          <div className="bg-white border border-[#EAE5DC] rounded-2xl p-7 flex flex-col justify-between space-y-5 shadow-[0_4px_20px_rgba(0,0,0,0.02)]">
            <div className="space-y-2">
              <h3 className="font-display text-2xl font-medium text-[#5C3D1E]">
                Contact, Ideas & Business
              </h3>
              <p className="text-sm text-[#57534E] leading-relaxed">
                Have a business partnership inquiry, a new tool idea, or want to reach our team via email? Visit our Contact page.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate("/contact")}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-xs sm:text-sm font-medium bg-[#FAF9F6] text-[#5C3D1E] border border-[#EAE5DC] rounded-full hover:border-[#C8963E] transition-colors cursor-pointer self-start"
            >
              <MessageSquarePlus className="w-4 h-4 text-[#589E5D]" />
              <span>Open Contact & Business Page</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
