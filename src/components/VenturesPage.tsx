import React, { useState, useEffect, useRef } from "react";
import {
  Search,
  X,
  Download,
  Star,
  ShieldCheck,
  Share2,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Smartphone,
  Lock,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Check,
  Globe,
  Mail,
  FileText,
  BookOpen,
  Users,
  Heart,
  Sparkles,
  MessageSquare,
  FolderCheck,
} from "lucide-react";
import {
  VentureCardItem,
  VentureCategory,
  RoutePath,
  TVEEZAL_LOGO_URL,
  OFFICIAL_CONTACT_EMAIL,
} from "../data/tveezalData";

interface VersionJsonData {
  latestVersionCode: number;
  latestVersionName: string;
  releaseNotes: string;
  downloadUrl: string;
  fileSize?: string;
  minAndroid?: string;
  updatedAt?: string;
}

const DEFAULT_VERSION_DATA: VersionJsonData = {
  latestVersionCode: 1,
  latestVersionName: "1.0.0",
  releaseNotes:
    "• Initial stable release of Tveezal Save (v1.0.0)\n• Instant Status Saver for photos & HD video clips\n• Deleted Chat & Message Recovery with local notification vault\n• Direct Chat without saving phone numbers\n• Built-in Fancy Text Generator & 15+ Indian and global languages\n• 100% offline local storage with Android 10–14+ Scoped Storage (SAF)",
  downloadUrl: "/downloads/Tveezal-Save-v1.0.0.apk",
  fileSize: "8.4 MB",
  minAndroid: "Android 10+",
  updatedAt: "Dec 2026",
};

interface VenturesPageProps {
  onNavigate: (route: RoutePath) => void;
  onTriggerApkDownload: () => void;
  onSelectVenture?: (venture: VentureCardItem) => void;
  onOpenLegal?: (type: "privacy" | "terms") => void;
}

const CATEGORIES: VentureCategory[] = [
  "All",
  "Mobile Apps",
  "Web Utilities",
  "Telegram Bots",
  "Gaming",
];

interface PortraitPhoneScreenshot {
  id: string;
  tag: string;
  title: string;
  caption: string;
  themeColor: string;
  time: string;
  appTab: string;
  cards: {
    heading: string;
    sub: string;
    badge: string;
  }[];
  bottomStatus: string;
}

const TVEEZAL_SAVE_PORTRAIT_SCREENSHOTS: PortraitPhoneScreenshot[] = [
  {
    id: "shot-status-saver",
    tag: "HD Status Saver",
    title: "Save Photo & Video Statuses in 1 Tap",
    caption: "Original HD quality saved directly to your phone gallery",
    themeColor: "#01875F",
    time: "9:41",
    appTab: "Statuses • Images & Videos",
    cards: [
      {
        heading: "Festival_Celebration_HD.mp4",
        sub: "1080p Video • 4.2 MB • Today",
        badge: "Saved ✓",
      },
      {
        heading: "Morning_Inspiration.jpg",
        sub: "HD Photo • 680 KB • Today",
        badge: "Save ↓",
      },
      {
        heading: "Travel_Status_Clip.mp4",
        sub: "60 FPS Video • 3.8 MB • Today",
        badge: "Save ↓",
      },
      {
        heading: "Family_Moment_02.jpg",
        sub: "HD Photo • 920 KB • Today",
        badge: "Saved ✓",
      },
    ],
    bottomStatus: "Auto-organized in /Movies/TveezalSave",
  },
  {
    id: "shot-deleted-chat",
    tag: "Deleted Chat Recovery",
    title: "Read Deleted Messages Locally",
    caption: "Instant on-device notification vault with zero cloud uploads",
    themeColor: "#1E6B52",
    time: "9:42",
    appTab: "Recovered Chats • Local Vault",
    cards: [
      {
        heading: "Aarav • 10:42 AM",
        sub: "“Meeting moved to 4:00 PM today.”",
        badge: "Recovered",
      },
      {
        heading: "Priya • 09:18 AM",
        sub: "“Shared the updated project PDF.”",
        badge: "Recovered",
      },
      {
        heading: "Voice_Note_04.opus",
        sub: "Deleted Audio • 0:24 sec",
        badge: "Play ▶",
      },
      {
        heading: "Rohit • Yesterday",
        sub: "“Call me once you reach office.”",
        badge: "Recovered",
      },
    ],
    bottomStatus: "100% Private • Stored Only on Your Phone",
  },
  {
    id: "shot-direct-chat",
    tag: "Direct Chat",
    title: "Message Any Number Without Saving",
    caption: "Skip cluttering your phonebook for quick one-time chats",
    themeColor: "#5C3D1E",
    time: "9:43",
    appTab: "Direct Chat • All Countries",
    cards: [
      {
        heading: "+91 • 98765 XXXXX",
        sub: "India (+91) • Instant Deep-Link",
        badge: "Verified",
      },
      {
        heading: "Quick Note: Delivery Pin",
        sub: "“Hi, sharing my live address location...”",
        badge: "Insert +",
      },
      {
        heading: "Quick Note: Business Inquiry",
        sub: "“Hello, reaching out regarding...”",
        badge: "Insert +",
      },
      {
        heading: "Open Chat Directly",
        sub: "Zero contact creation required",
        badge: "Chat →",
      },
    ],
    bottomStatus: "Works with Standard & Business Messaging",
  },
  {
    id: "shot-fancy-text",
    tag: "Fancy Text Studio",
    title: "50+ Stylish Fonts & Bio Symbols",
    caption: "One-tap copy for stylish bios, statuses, and chat messages",
    themeColor: "#8C6D46",
    time: "9:44",
    appTab: "Fancy Text • 50+ Unicode Styles",
    cards: [
      {
        heading: "𝕿𝖛𝖊𝖊𝖟𝖆𝖑 𝕾𝖆𝖛𝖊 Official",
        sub: "Classic Fraktur Bold",
        badge: "Copy",
      },
      {
        heading: "𝒯𝓋𝑒𝑒𝓏𝒶𝓁 𝒮𝒶𝓋𝑒 𝒮𝓉𝓊𝒹𝒾𝑜",
        sub: "Script Calligraphy",
        badge: "Copy",
      },
      {
        heading: "𝕋𝕧𝕖𝕖𝕫𝕒𝕝 𝕊𝕒𝕧𝕖 𝕍𝕒𝕦𝕝𝕥",
        sub: "Double-Struck Monospace",
        badge: "Copy",
      },
      {
        heading: "★·.·´¯`·.·★ ᴛᴠᴇᴇᴢᴀʟ ★·.·´¯`·.·★",
        sub: "Decorative Bio Frame",
        badge: "Copy",
      },
    ],
    bottomStatus: "100% Unicode • Compatible Everywhere",
  },
  {
    id: "shot-languages-offline",
    tag: "15+ Languages & SAF",
    title: "Built for India & Global Users",
    caption: "Native Hindi, English & 15+ languages with Scoped Storage",
    themeColor: "#01875F",
    time: "9:45",
    appTab: "Languages & Privacy Shield",
    cards: [
      {
        heading: "हिन्दी • English • मराठी • गुजराती",
        sub: "Instant In-App Language Switch",
        badge: "Active",
      },
      {
        heading: "தமிழ் • తెలుగు • ಕನ್ನಡ • বাংলা",
        sub: "Complete Regional UI Translation",
        badge: "Ready",
      },
      {
        heading: "Android 10–14+ Scoped Storage",
        sub: "Folder-level permission control",
        badge: "SAF ✓",
      },
      {
        heading: "Zero Background Trackers",
        sub: "No cloud uploads • ~8.4 MB APK",
        badge: "100% Safe",
      },
    ],
    bottomStatus: "Lightweight • Fast on All Android Phones",
  },
];

/**
 * Crisp Google Play Store Rounded App Icon for Tveezal Save
 */
const TveezalSavePlayIcon: React.FC<{
  size: "sm" | "md" | "lg" | "xl";
}> = ({ size }) => {
  const sizeClasses = {
    sm: "w-14 h-14 rounded-xl",
    md: "w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-2xl",
    lg: "w-20 h-20 rounded-[20px]",
    xl: "w-20 h-20 sm:w-28 sm:h-28 rounded-[22px] sm:rounded-[26px]",
  }[size];

  const imgClasses = {
    sm: "w-9 h-9",
    md: "w-11 h-11",
    lg: "w-13 h-13",
    xl: "w-13 h-13 sm:w-18 sm:h-18",
  }[size];

  const badgeClasses = {
    sm: "w-4 h-4",
    md: "w-5 h-5",
    lg: "w-6 h-6",
    xl: "w-6 h-6 sm:w-7 sm:h-7",
  }[size];

  return (
    <div
      className={`${sizeClasses} relative bg-gradient-to-br from-[#3D2814] via-[#5C3D1E] to-[#1E5E3A] border border-[#E6DEC8] shadow-[0_2px_10px_rgba(0,0,0,0.12)] flex items-center justify-center overflow-hidden shrink-0 select-none`}
    >
      <div
        className="absolute inset-0 opacity-25 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 25% 20%, #F5D78E 0%, transparent 65%)",
        }}
      />
      <div className="relative flex items-center justify-center">
        <img
          src={TVEEZAL_LOGO_URL}
          alt="Tveezal Save Icon"
          className={`${imgClasses} rounded-full object-cover border border-white/40`}
        />
        <div
          className={`absolute -bottom-1 -right-1 rounded-full bg-[#01875F] border-2 border-white text-white flex items-center justify-center shadow-xs ${badgeClasses}`}
        >
          <Download className="w-3 h-3" />
        </div>
      </div>
    </div>
  );
};

/**
 * Realistic Portrait 9:16 Smartphone Screenshot Mockup Frame (Google Play Style)
 */
const PortraitPhoneScreenshotCard: React.FC<{
  shot: PortraitPhoneScreenshot;
  onClick: () => void;
  compact?: boolean;
}> = ({ shot, onClick, compact = false }) => {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick();
        }
      }}
      className={`snap-start shrink-0 ${
        compact
          ? "w-[185px] sm:w-[200px] h-[330px] sm:h-[355px]"
          : "w-[215px] sm:w-[240px] h-[395px] sm:h-[430px]"
      } rounded-2xl bg-[#F8F9FA] border border-[#DADCE0] hover:border-[#01875F] shadow-[0_2px_8px_rgba(0,0,0,0.06)] hover:shadow-[0_6px_18px_rgba(0,0,0,0.1)] transition-all cursor-pointer overflow-hidden flex flex-col justify-between select-none group`}
    >
      {/* Android Status Bar + App Toolbar */}
      <div
        className="text-white px-3.5 pt-2.5 pb-3 space-y-1.5"
        style={{ backgroundColor: shot.themeColor }}
      >
        <div className="flex items-center justify-between text-[10px] font-mono opacity-85">
          <span>{shot.time}</span>
          <span className="px-1.5 py-0.2 rounded bg-black/20 text-[9px] font-sans font-semibold">
            {shot.tag}
          </span>
        </div>
        <div>
          <div className="text-xs sm:text-sm font-bold leading-snug text-white">
            {shot.title}
          </div>
          <div className="text-[10px] text-white/85 line-clamp-1">
            {shot.appTab}
          </div>
        </div>
      </div>

      {/* Screen Content Rows */}
      <div className="p-2.5 flex-1 flex flex-col justify-between bg-[#F8F9FA] space-y-1.5 overflow-hidden">
        <div className="space-y-1.5">
          {shot.cards.slice(0, compact ? 3 : 4).map((card) => (
            <div
              key={card.heading}
              className="bg-white border border-[#E8EAED] rounded-xl px-2.5 py-2 flex items-center justify-between gap-2 shadow-[0_1px_2px_rgba(0,0,0,0.02)]"
            >
              <div className="min-w-0">
                <div className="text-[11px] font-semibold text-[#202124] truncate">
                  {card.heading}
                </div>
                <div className="text-[9.5px] text-[#5F6368] truncate">
                  {card.sub}
                </div>
              </div>
              <span
                className="px-2 py-0.5 rounded-full text-[9px] font-semibold text-white shrink-0"
                style={{ backgroundColor: shot.themeColor }}
              >
                {card.badge}
              </span>
            </div>
          ))}
        </div>

        {/* Bottom Android Gesture Pill Bar */}
        <div className="pt-1.5 border-t border-[#E8EAED] space-y-1.5">
          <div className="text-[9.5px] font-medium text-[#5F6368] text-center truncate">
            {shot.bottomStatus}
          </div>
          <div className="w-12 h-1 rounded-full bg-[#DADCE0] mx-auto" />
        </div>
      </div>
    </div>
  );
};

export const VenturesPage: React.FC<VenturesPageProps> = ({
  onNavigate,
  onTriggerApkDownload,
  onOpenLegal,
}) => {
  const [selectedCategory, setSelectedCategory] =
    useState<VentureCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [versionData, setVersionData] =
    useState<VersionJsonData>(DEFAULT_VERSION_DATA);
  const [activeProductSlug, setActiveProductSlug] = useState<string | null>(
    () => {
      const hash = window.location.hash.replace(/^#/, "").split("?")[0];
      if (
        hash === "/ventures/tveezal-save" ||
        hash === "/products/tveezal-save"
      ) {
        return "tveezal-save";
      }
      return null;
    }
  );
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [copiedShareLink, setCopiedShareLink] = useState(false);
  const [supportExpanded, setSupportExpanded] = useState(true);
  const screenshotScrollRef = useRef<HTMLDivElement | null>(null);

  // Sync with public/version.json on mount
  useEffect(() => {
    let isMounted = true;
    fetch("/version.json")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch version.json");
        return res.json();
      })
      .then((data: Partial<VersionJsonData>) => {
        if (!isMounted || !data) return;
        setVersionData({
          latestVersionCode:
            typeof data.latestVersionCode === "number"
              ? data.latestVersionCode
              : DEFAULT_VERSION_DATA.latestVersionCode,
          latestVersionName:
            data.latestVersionName || DEFAULT_VERSION_DATA.latestVersionName,
          releaseNotes:
            data.releaseNotes || DEFAULT_VERSION_DATA.releaseNotes,
          downloadUrl: data.downloadUrl || DEFAULT_VERSION_DATA.downloadUrl,
          fileSize:
            (data.fileSize || DEFAULT_VERSION_DATA.fileSize || "8.4 MB").replace(
              /^~/,
              ""
            ),
          minAndroid: data.minAndroid || DEFAULT_VERSION_DATA.minAndroid,
          updatedAt: data.updatedAt || DEFAULT_VERSION_DATA.updatedAt,
        });
      })
      .catch(() => {
        // Fallback to DEFAULT_VERSION_DATA silently
      });
    return () => {
      isMounted = false;
    };
  }, []);

  // Sync listing vs detail route with URL hash
  useEffect(() => {
    const syncSlugFromHash = () => {
      const hash = window.location.hash.replace(/^#/, "").split("?")[0];
      if (
        hash === "/ventures/tveezal-save" ||
        hash === "/products/tveezal-save"
      ) {
        setActiveProductSlug("tveezal-save");
      } else {
        setActiveProductSlug(null);
      }
    };
    window.addEventListener("hashchange", syncSlugFromHash);
    return () => window.removeEventListener("hashchange", syncSlugFromHash);
  }, []);

  const openAppDetail = (slug: string) => {
    setActiveProductSlug(slug);
    window.location.hash = `#/ventures/${slug}`;
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const backToProductsList = () => {
    setActiveProductSlug(null);
    window.location.hash = "#/ventures";
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollScreenshots = (direction: "left" | "right") => {
    if (!screenshotScrollRef.current) return;
    const offset = direction === "left" ? -320 : 320;
    screenshotScrollRef.current.scrollBy({ left: offset, behavior: "smooth" });
  };

  const handleShareApp = async () => {
    const shareUrl = `${window.location.origin}${window.location.pathname}#/ventures/tveezal-save`;
    const sharePayload = {
      title: `Tveezal Save (v${versionData.latestVersionName}) — Official Android App`,
      text: "Download Tveezal Save — 100% Offline Status Saver, Deleted Chat Recovery, Direct Chat & Fancy Text utility by Tveezal:",
      url: shareUrl,
    };

    if (
      typeof navigator !== "undefined" &&
      typeof navigator.share === "function" &&
      (!navigator.canShare || navigator.canShare(sharePayload))
    ) {
      try {
        await navigator.share(sharePayload);
        return;
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") return;
      }
    }

    navigator.clipboard.writeText(shareUrl);
    setCopiedShareLink(true);
    setTimeout(() => setCopiedShareLink(false), 2500);
  };

  const matchesCategory =
    selectedCategory === "All" || selectedCategory === "Mobile Apps";
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const matchesSearch =
    normalizedQuery === "" ||
    "tveezal save".includes(normalizedQuery) ||
    "status saver".includes(normalizedQuery) ||
    "deleted chat recovery".includes(normalizedQuery) ||
    "direct chat".includes(normalizedQuery) ||
    "fancy text".includes(normalizedQuery) ||
    "mobile app".includes(normalizedQuery) ||
    "apk".includes(normalizedQuery) ||
    "offline".includes(normalizedQuery);

  const showTveezalSaveInList = matchesCategory && matchesSearch;

  // ============================================================================
  // VIEW 2: AUTHENTIC GOOGLE PLAY STORE APP DETAIL PAGE (Desktop + Mobile)
  // ============================================================================
  if (activeProductSlug === "tveezal-save") {
    const releaseNotesLines = versionData.releaseNotes
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);

    return (
      <div className="bg-white min-h-screen text-[#202124] pb-24">
        {/* Subtle Google Play Sub-Bar with Back Button & Mobile-Only Payment Support Button */}
        <div className="border-b border-[#E8EAED] bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-13 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={backToProductsList}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#5F6368] hover:text-[#202124] transition-colors cursor-pointer whitespace-nowrap"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" />
              <span>All Products & Apps</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate("/support")}
              className="md:hidden inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-medium rounded-full bg-[#589E5D] text-white hover:bg-[#4B8B50] shadow-xs transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Heart className="w-3.5 h-3.5 shrink-0" />
              <span>Payment Support</span>
            </button>
          </div>
        </div>

        {/* Main Google Play Container (Pure White Canvas, Zero Box Clutter) */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10">
          {/* ================================================================
              1. GOOGLE PLAY HERO HEADER (Responsive Mobile & Desktop)
             ================================================================ */}
          <div className="pb-8 sm:pb-10 border-b border-[#E8EAED]">
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 lg:gap-12">
              {/* Left Block: App Icon + Title + Developer + Stats Bar + Install Button */}
              <div className="flex-1 space-y-6">
                {/* App Icon + Title Row */}
                <div className="flex items-start gap-4 sm:gap-6">
                  {/* On Mobile & Tablet icon sits left of title; on Desktop large icon sits on right or left */}
                  <div className="lg:hidden">
                    <TveezalSavePlayIcon size="lg" />
                  </div>

                  <div className="space-y-1.5 min-w-0 flex-1">
                    <h1 className="text-2xl sm:text-4xl lg:text-[44px] font-bold tracking-tight text-[#202124] leading-tight">
                      Tveezal Save
                    </h1>

                    {/* Developer Name in Google Play Green */}
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      <button
                        type="button"
                        onClick={() => onNavigate("/about")}
                        className="text-sm sm:text-base font-semibold text-[#01875F] hover:underline cursor-pointer"
                      >
                        Tveezal
                      </button>
                      <span className="text-xs text-[#5F6368]">•</span>
                      <span className="text-xs sm:text-sm text-[#5F6368]">
                        Tools & Media Utility
                      </span>
                    </div>

                    <div className="text-xs text-[#5F6368]">
                      Contains no intrusive ads • 100% Offline Local Storage
                    </div>
                  </div>
                </div>

                {/* Authentic Google Play 4-Column Divided Stats Strip */}
                <div className="no-scrollbar flex items-center justify-between sm:justify-start sm:gap-8 pt-1 overflow-x-auto">
                  {/* Stat 1: Rating */}
                  <div className="pr-4 sm:pr-0 shrink-0">
                    <div className="inline-flex items-center gap-1 text-sm sm:text-base font-bold text-[#202124]">
                      <span>4.8</span>
                      <Star className="w-3.5 h-3.5 fill-[#202124] text-[#202124]" />
                    </div>
                    <div className="text-[11px] sm:text-xs text-[#5F6368]">
                      Verified rating
                    </div>
                  </div>

                  <div className="h-7 w-px bg-[#DADCE0] shrink-0" />

                  {/* Stat 2: Size */}
                  <div className="px-4 sm:px-0 shrink-0">
                    <div className="inline-flex items-center gap-1 text-sm sm:text-base font-bold text-[#202124]">
                      <Download className="w-3.5 h-3.5 text-[#202124]" />
                      <span>{versionData.fileSize || "8.4 MB"}</span>
                    </div>
                    <div className="text-[11px] sm:text-xs text-[#5F6368]">
                      App size
                    </div>
                  </div>

                  <div className="h-7 w-px bg-[#DADCE0] shrink-0" />

                  {/* Stat 3: Age Rating */}
                  <div className="px-4 sm:px-0 shrink-0">
                    <div className="inline-flex items-center justify-center px-1.5 py-0.5 border border-[#202124] rounded text-xs font-bold text-[#202124] leading-none">
                      3+
                    </div>
                    <div className="text-[11px] sm:text-xs text-[#5F6368] mt-1">
                      Rated for 3+
                    </div>
                  </div>

                  <div className="h-7 w-px bg-[#DADCE0] shrink-0" />

                  {/* Stat 4: Dynamic Version from version.json */}
                  <div className="pl-4 sm:pl-0 shrink-0">
                    <div className="text-sm sm:text-base font-bold text-[#202124] font-mono">
                      v{versionData.latestVersionName}
                    </div>
                    <div className="text-[11px] sm:text-xs text-[#5F6368]">
                      {versionData.minAndroid || "Android 10+"}
                    </div>
                  </div>
                </div>

                {/* Google Play Action Bar: Full-width Green Install button on Mobile, Wide Pill on Desktop + Share */}
                <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={onTriggerApkDownload}
                    className="w-full sm:w-auto sm:min-w-[220px] inline-flex items-center justify-center gap-2 px-7 py-3 rounded-lg bg-[#01875F] hover:bg-[#017350] text-white text-sm font-semibold transition-colors cursor-pointer shadow-xs"
                  >
                    <Download className="w-4 h-4 shrink-0" />
                    <span>
                      Download APK (v{versionData.latestVersionName})
                    </span>
                  </button>

                  <div className="flex items-center justify-center sm:justify-start gap-2">
                    <button
                      type="button"
                      onClick={handleShareApp}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold text-[#01875F] hover:bg-[#01875F]/5 transition-colors cursor-pointer"
                    >
                      {copiedShareLink ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>Link copied</span>
                        </>
                      ) : (
                        <>
                          <Share2 className="w-4 h-4" />
                          <span>Share</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Device Compatibility Notice (Exact Google Play Line) */}
                <div className="flex items-center gap-2.5 text-xs sm:text-sm text-[#5F6368]">
                  <Smartphone className="w-4 h-4 text-[#5F6368] shrink-0" />
                  <span>
                    This app is available for all Android 10–14+ devices • 100% Offline & Safe
                  </span>
                </div>
              </div>

              {/* Right Block on Desktop: Large 112px Rounded-3xl App Icon */}
              <div className="hidden lg:block shrink-0 pt-1">
                <TveezalSavePlayIcon size="xl" />
              </div>
            </div>
          </div>

          {/* ================================================================
              2. GOOGLE PLAY 2-COLUMN DESKTOP BODY (Main 8 Cols + Sidebar 4 Cols)
             ================================================================ */}
          <div className="pt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* LEFT MAIN COLUMN (Screenshots, About This App, Data Safety, Ratings) */}
            <div className="lg:col-span-8 space-y-10 min-w-0">
              {/* A. Tall Portrait Phone Screenshot Carousel */}
              <section className="relative space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-[#5F6368]">
                    Tap any screenshot to expand full screen
                  </span>
                  <div className="hidden sm:flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => scrollScreenshots("left")}
                      className="w-8 h-8 rounded-full border border-[#DADCE0] bg-white flex items-center justify-center text-[#5F6368] hover:text-[#202124] hover:bg-[#F8F9FA] cursor-pointer"
                      aria-label="Scroll screenshots left"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollScreenshots("right")}
                      className="w-8 h-8 rounded-full border border-[#DADCE0] bg-white flex items-center justify-center text-[#5F6368] hover:text-[#202124] hover:bg-[#F8F9FA] cursor-pointer"
                      aria-label="Scroll screenshots right"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div
                  ref={screenshotScrollRef}
                  className="no-scrollbar flex items-stretch gap-3.5 sm:gap-4 overflow-x-auto pb-3 pt-1 snap-x snap-mandatory"
                >
                  {TVEEZAL_SAVE_PORTRAIT_SCREENSHOTS.map((shot, idx) => (
                    <PortraitPhoneScreenshotCard
                      key={shot.id}
                      shot={shot}
                      onClick={() => setLightboxIndex(idx)}
                    />
                  ))}
                </div>
              </section>

              {/* B. "About this app" Section (Pure White Google Play Style) */}
              <section className="space-y-4 pt-2 border-t border-[#E8EAED]">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg sm:text-xl font-bold text-[#202124]">
                    About this app
                  </h2>
                  <ArrowRight className="w-5 h-5 text-[#5F6368]" />
                </div>

                <div className="space-y-3 text-sm text-[#5F6368] leading-relaxed">
                  <p>
                    <strong className="text-[#202124]">Tveezal Save</strong> is an all-in-one offline messaging and media utility crafted by Tveezal for everyday speed and privacy. Save HD photo & video statuses in a single tap, recover deleted messages locally, start direct chats without saving temporary numbers, and decorate bios with 50+ stylish fonts.
                  </p>
                  <p>
                    Engineered natively for Android 10–14+ with Scoped Storage (SAF), every feature runs 100% on your own device without uploading your personal chats or photos to external servers.
                  </p>
                </div>

                {/* Key Features List */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div className="flex items-start gap-2.5 text-xs sm:text-sm text-[#3C4043]">
                    <Download className="w-4 h-4 text-[#01875F] shrink-0 mt-0.5" />
                    <span>
                      <strong>HD Status Saver:</strong> One-tap photo & video status archiving with built-in previewer.
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs sm:text-sm text-[#3C4043]">
                    <MessageSquare className="w-4 h-4 text-[#01875F] shrink-0 mt-0.5" />
                    <span>
                      <strong>Deleted Chat Recovery:</strong> View deleted text & media via local notification history.
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs sm:text-sm text-[#3C4043]">
                    <Smartphone className="w-4 h-4 text-[#01875F] shrink-0 mt-0.5" />
                    <span>
                      <strong>Direct Chat:</strong> Message any phone number worldwide without saving to contacts.
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs sm:text-sm text-[#3C4043]">
                    <Sparkles className="w-4 h-4 text-[#01875F] shrink-0 mt-0.5" />
                    <span>
                      <strong>Fancy Text & 15+ Languages:</strong> 50+ stylish Unicode fonts and 15+ Indian/global languages.
                    </span>
                  </div>
                </div>

                {/* Updated On & Version Metadata Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-3">
                  <div>
                    <div className="text-xs font-semibold text-[#202124]">
                      Updated on
                    </div>
                    <div className="text-xs text-[#5F6368]">
                      {versionData.updatedAt || "Dec 2026"}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-[#202124]">
                      Version
                    </div>
                    <div className="text-xs text-[#5F6368] font-mono">
                      {versionData.latestVersionName} (Build{" "}
                      {versionData.latestVersionCode})
                    </div>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-[#202124]">
                      Requires Android
                    </div>
                    <div className="text-xs text-[#5F6368]">
                      {versionData.minAndroid || "Android 10"} and up
                    </div>
                  </div>
                </div>

                {/* Google Play Category & Feature Chips */}
                <div className="flex flex-wrap items-center gap-2 pt-2">
                  {[
                    "#1 top free in utilities",
                    "Tools",
                    "Status Saver",
                    "Chat Recovery",
                    "Offline",
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="px-3.5 py-1.5 rounded-lg border border-[#DADCE0] text-xs font-medium text-[#5F6368]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </section>

              {/* C. "Data safety" Section (Exact Google Play Bordered Summary Card) */}
              <section className="space-y-4 pt-6 border-t border-[#E8EAED]">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg sm:text-xl font-bold text-[#202124]">
                    Data safety
                  </h2>
                  <ArrowRight className="w-5 h-5 text-[#5F6368]" />
                </div>

                <p className="text-sm text-[#5F6368] leading-relaxed">
                  Safety starts with understanding how developers collect and share your data. Data privacy and security practices may vary based on your use, region, and age. The developer provided this information and may update it over time.
                </p>

                <div className="border border-[#DADCE0] rounded-2xl p-5 space-y-4">
                  <div className="flex items-start gap-3.5">
                    <Share2 className="w-5 h-5 text-[#5F6368] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm font-semibold text-[#202124]">
                        No data shared with third parties
                      </div>
                      <div className="text-xs text-[#5F6368]">
                        Tveezal Save never transmits or sells your personal media to external companies.
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Lock className="w-5 h-5 text-[#5F6368] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm font-semibold text-[#202124]">
                        No data collected — 100% offline local storage
                      </div>
                      <div className="text-xs text-[#5F6368]">
                        Saved statuses and recovered chat logs remain strictly inside your device storage.
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <FolderCheck className="w-5 h-5 text-[#5F6368] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm font-semibold text-[#202124]">
                        Android Scoped Storage (SAF) verified
                      </div>
                      <div className="text-xs text-[#5F6368]">
                        You control folder access and can delete local files at any time.
                      </div>
                    </div>
                  </div>

                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        if (onOpenLegal) {
                          onOpenLegal("privacy");
                        } else {
                          onNavigate("/about");
                        }
                      }}
                      className="text-sm font-semibold text-[#01875F] hover:underline cursor-pointer"
                    >
                      See details in Privacy Policy
                    </button>
                  </div>
                </div>
              </section>

              {/* D. "Ratings and reviews" Section (Authentic Google Play Histogram) */}
              <section className="space-y-5 pt-6 border-t border-[#E8EAED]">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg sm:text-xl font-bold text-[#202124]">
                    Ratings and reviews
                  </h2>
                  <span className="text-xs text-[#5F6368]">
                    Verified community feedback
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                  {/* Big 4.8 Score */}
                  <div className="sm:col-span-4 space-y-1">
                    <div className="text-5xl font-bold text-[#202124] tracking-tight tabular-nums">
                      4.8
                    </div>
                    <div className="flex items-center gap-1 text-[#01875F]">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 fill-[#01875F] text-[#01875F]"
                        />
                      ))}
                    </div>
                    <div className="text-xs text-[#5F6368]">
                      Tveezal Community Rating
                    </div>
                  </div>

                  {/* 5-to-1 Star Progress Bars */}
                  <div className="sm:col-span-8 space-y-1.5">
                    {[
                      { star: 5, pct: "86%" },
                      { star: 4, pct: "10%" },
                      { star: 3, pct: "3%" },
                      { star: 2, pct: "1%" },
                      { star: 1, pct: "0%" },
                    ].map((row) => (
                      <div
                        key={row.star}
                        className="flex items-center gap-3 text-xs"
                      >
                        <span className="w-3 font-medium text-[#202124] tabular-nums">
                          {row.star}
                        </span>
                        <div className="flex-1 h-2.5 rounded-full bg-[#E8EAED] overflow-hidden">
                          <div
                            className="h-full rounded-full bg-[#01875F]"
                            style={{ width: row.pct }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            </div>

            {/* RIGHT SIDEBAR COLUMN ON DESKTOP (What's New, App Support, More by Tveezal) */}
            <aside className="lg:col-span-4 space-y-8 pt-6 lg:pt-0 border-t lg:border-t-0 border-[#E8EAED]">
              {/* 1. "What's new" Section (Live from public/version.json) */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-base sm:text-lg font-bold text-[#202124]">
                    What&apos;s new
                  </h3>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#E6F4EA] text-[#137333] text-xs font-mono font-semibold">
                    v{versionData.latestVersionName}
                  </span>
                </div>

                <ul className="space-y-2 text-xs sm:text-sm text-[#5F6368]">
                  {releaseNotesLines.map((line, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#01875F] shrink-0 mt-0.5" />
                      <span>{line.replace(/^[•\-*]\s*/, "")}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 2. "App support" Accordion (Exact Google Play Right Sidebar) */}
              <div className="pt-6 border-t border-[#E8EAED] space-y-3">
                <button
                  type="button"
                  onClick={() => setSupportExpanded(!supportExpanded)}
                  className="w-full flex items-center justify-between text-base sm:text-lg font-bold text-[#202124] cursor-pointer"
                >
                  <span>App support</span>
                  {supportExpanded ? (
                    <ChevronUp className="w-5 h-5 text-[#5F6368]" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-[#5F6368]" />
                  )}
                </button>

                {supportExpanded && (
                  <div className="space-y-3 pt-1 text-xs sm:text-sm">
                    <button
                      type="button"
                      onClick={() => onNavigate("/")}
                      className="w-full flex items-center gap-3 text-left text-[#3C4043] hover:text-[#01875F] cursor-pointer"
                    >
                      <Globe className="w-4 h-4 text-[#5F6368] shrink-0" />
                      <div>
                        <div className="font-medium text-[#202124]">
                          Website
                        </div>
                        <div className="text-xs text-[#5F6368]">
                          tveezal.com
                        </div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => onNavigate("/contact")}
                      className="w-full flex items-center gap-3 text-left text-[#3C4043] hover:text-[#01875F] cursor-pointer"
                    >
                      <Mail className="w-4 h-4 text-[#5F6368] shrink-0" />
                      <div>
                        <div className="font-medium text-[#202124]">
                          Support email
                        </div>
                        <div className="text-xs text-[#5F6368] font-mono">
                          {OFFICIAL_CONTACT_EMAIL}
                        </div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        if (onOpenLegal) {
                          onOpenLegal("privacy");
                        } else {
                          onNavigate("/about");
                        }
                      }}
                      className="w-full flex items-center gap-3 text-left text-[#3C4043] hover:text-[#01875F] cursor-pointer"
                    >
                      <FileText className="w-4 h-4 text-[#5F6368] shrink-0" />
                      <div>
                        <div className="font-medium text-[#202124]">
                          Privacy Policy
                        </div>
                        <div className="text-xs text-[#5F6368]">
                          Local-first data protection charter
                        </div>
                      </div>
                    </button>
                  </div>
                )}
              </div>

              {/* 3. "More by Tveezal" Sidebar List */}
              <div className="pt-6 border-t border-[#E8EAED] space-y-3.5">
                <h3 className="text-base sm:text-lg font-bold text-[#202124]">
                  More by Tveezal
                </h3>

                <div className="space-y-2.5">
                  <button
                    type="button"
                    onClick={() => onNavigate("/books")}
                    className="w-full flex items-center gap-3.5 p-2.5 -mx-2.5 rounded-xl hover:bg-[#F8F9FA] text-left transition-colors cursor-pointer"
                  >
                    <div className="w-12 h-12 rounded-xl bg-[#FAF7F0] border border-[#EAE5DC] flex items-center justify-center text-[#5C3D1E] shrink-0">
                      <BookOpen className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-[#202124] truncate">
                        Tveezal Press Digital Books
                      </div>
                      <div className="text-xs text-[#5F6368]">
                        Handbooks • PDF & EPUB
                      </div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigate("/community")}
                    className="w-full flex items-center gap-3.5 p-2.5 -mx-2.5 rounded-xl hover:bg-[#F8F9FA] text-left transition-colors cursor-pointer"
                  >
                    <div className="w-12 h-12 rounded-xl bg-[#E6F4EA] border border-[#CEEAD6] flex items-center justify-center text-[#01875F] shrink-0">
                      <Users className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-[#202124] truncate">
                        Tveezal Official Channels
                      </div>
                      <div className="text-xs text-[#5F6368]">
                        Telegram, WhatsApp & Updates
                      </div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigate("/support")}
                    className="w-full flex items-center gap-3.5 p-2.5 -mx-2.5 rounded-xl hover:bg-[#F8F9FA] text-left transition-colors cursor-pointer"
                  >
                    <div className="w-12 h-12 rounded-xl bg-[#FAF7F0] border border-[#EAE5DC] flex items-center justify-center text-[#589E5D] shrink-0">
                      <Heart className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-[#202124] truncate">
                        Support Independent Studio
                      </div>
                      <div className="text-xs text-[#5F6368]">
                        PayPal & UPI Community Wall
                      </div>
                    </div>
                  </button>
                </div>
              </div>
            </aside>
          </div>
        </div>

        {/* Full-Screen Portrait Phone Screenshot Lightbox */}
        {lightboxIndex !== null && (
          <div
            className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
            onClick={() => setLightboxIndex(null)}
          >
            <div
              className="bg-white rounded-3xl max-w-sm w-full overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {(() => {
                const shot = TVEEZAL_SAVE_PORTRAIT_SCREENSHOTS[lightboxIndex];
                return (
                  <>
                    <div
                      className="text-white px-5 py-4 flex items-center justify-between"
                      style={{ backgroundColor: shot.themeColor }}
                    >
                      <div>
                        <div className="text-[11px] font-mono text-white/80">
                          {shot.tag} ({lightboxIndex + 1} /{" "}
                          {TVEEZAL_SAVE_PORTRAIT_SCREENSHOTS.length})
                        </div>
                        <h3 className="text-base font-bold text-white">
                          {shot.title}
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => setLightboxIndex(null)}
                        className="p-1.5 rounded-lg text-white/85 hover:bg-white/15 cursor-pointer"
                        aria-label="Close screenshot preview"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    <div className="p-5 bg-[#F8F9FA] space-y-3">
                      <p className="text-xs text-[#5F6368]">{shot.caption}</p>

                      <div className="bg-white border border-[#E8EAED] rounded-2xl p-3.5 space-y-2">
                        <div className="text-xs font-bold text-[#202124] border-b border-[#F1F3F4] pb-2">
                          {shot.appTab}
                        </div>
                        {shot.cards.map((card) => (
                          <div
                            key={card.heading}
                            className="bg-[#F8F9FA] border border-[#E8EAED] rounded-xl p-2.5 flex items-center justify-between gap-2"
                          >
                            <div className="min-w-0">
                              <div className="text-xs font-semibold text-[#202124] truncate">
                                {card.heading}
                              </div>
                              <div className="text-[11px] text-[#5F6368] truncate">
                                {card.sub}
                              </div>
                            </div>
                            <span
                              className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold text-white shrink-0"
                              style={{ backgroundColor: shot.themeColor }}
                            >
                              {card.badge}
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="text-center text-[11px] font-medium text-[#5F6368]">
                        {shot.bottomStatus}
                      </div>
                    </div>

                    <div className="px-5 py-3 bg-white border-t border-[#E8EAED] flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() =>
                          setLightboxIndex(
                            (lightboxIndex -
                              1 +
                              TVEEZAL_SAVE_PORTRAIT_SCREENSHOTS.length) %
                              TVEEZAL_SAVE_PORTRAIT_SCREENSHOTS.length
                          )
                        }
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#DADCE0] text-xs font-semibold text-[#202124] hover:bg-[#F8F9FA] cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                        <span>Prev</span>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setLightboxIndex(
                            (lightboxIndex + 1) %
                              TVEEZAL_SAVE_PORTRAIT_SCREENSHOTS.length
                          )
                        }
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#DADCE0] text-xs font-semibold text-[#202124] hover:bg-[#F8F9FA] cursor-pointer"
                      >
                        <span>Next</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </>
                );
              })()}
            </div>
          </div>
        )}
      </div>
    );
  }

  // ============================================================================
  // VIEW 1: BEFORE CLICKING THE APP — GOOGLE PLAY STOREFRONT (Desktop + Mobile)
  // ============================================================================
  return (
    <div className="bg-white min-h-screen text-[#202124] pb-24">
      {/* Top Google Play Store Sub-Header: Category Filter Chips + Search Bar */}
      <div className="border-b border-[#E8EAED] bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3.5">
          {/* Google Play Material 3 Category Filter Chips */}
          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 md:pb-0">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`inline-flex items-center gap-1.5 h-9 px-4 text-xs sm:text-sm font-medium rounded-full border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? "bg-[#E6F4EA] text-[#01875F] border-[#CEEAD6] font-semibold"
                      : "bg-white text-[#5F6368] border-[#DADCE0] hover:bg-[#F8F9FA] hover:text-[#202124]"
                  }`}
                >
                  {active && <Check className="w-3.5 h-3.5 text-[#01875F]" />}
                  <span>{category}</span>
                </button>
              );
            })}
          </div>

          {/* Clean Google Play Search Pill */}
          <div className="relative w-full md:w-72 lg:w-80 shrink-0">
            <Search className="w-4 h-4 text-[#5F6368] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search apps & tools"
              aria-label="Search apps and tools"
              className="w-full h-10 pl-10 pr-9 rounded-full bg-[#F1F3F4] border border-transparent focus:bg-white focus:border-[#01875F] text-sm text-[#202124] placeholder:text-[#5F6368] focus:outline-none transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="p-1 rounded-full text-[#5F6368] hover:text-[#202124] absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Google Play Storefront Canvas (Pure White, Clean Shelves) */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-7 sm:pt-10 space-y-12">
        {showTveezalSaveInList ? (
          <>
            {/* ============================================================
                SHELF 1: GOOGLE PLAY FEATURED APP & SCREENSHOT PREVIEW SHELF
                (Matches how Google Play displays a featured/searched app
                before clicking into its full detail page)
               ============================================================ */}
            <section className="space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-lg sm:text-xl font-bold text-[#202124]">
                    Featured app by Tveezal
                  </h1>
                  <p className="text-xs sm:text-sm text-[#5F6368]">
                    Official flagship Android release • Tap app to open full Play Store page
                  </p>
                </div>
              </div>

              {/* Top App Row (Exact Google Play App Result Row) */}
              <div
                role="button"
                tabIndex={0}
                onClick={() => openAppDetail("tveezal-save")}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openAppDetail("tveezal-save");
                  }
                }}
                className="flex items-center justify-between gap-4 py-2 rounded-2xl hover:bg-[#F8F9FA] sm:px-3 -mx-1 sm:-mx-3 transition-colors cursor-pointer group"
              >
                <div className="flex items-center gap-4 min-w-0 flex-1">
                  <TveezalSavePlayIcon size="md" />

                  <div className="min-w-0 flex-1 space-y-0.5">
                    <div className="flex items-center gap-2">
                      <h2 className="text-base sm:text-xl font-bold text-[#202124] group-hover:text-[#01875F] transition-colors truncate">
                        Tveezal Save
                      </h2>
                    </div>

                    <div className="text-xs sm:text-sm text-[#01875F] font-medium truncate">
                      Tveezal • Tools & Status Saver
                    </div>

                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-xs text-[#5F6368] pt-0.5">
                      <span className="inline-flex items-center gap-0.5 font-medium text-[#202124]">
                        <span>4.8</span>
                        <Star className="w-3 h-3 fill-[#202124] text-[#202124]" />
                      </span>
                      <span>•</span>
                      <span>{versionData.fileSize || "8.4 MB"}</span>
                      <span>•</span>
                      <span>Rated for 3+</span>
                      <span>•</span>
                      <span className="font-mono">
                        v{versionData.latestVersionName}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right: Google Play Green Install / Download APK Button */}
                <div className="shrink-0 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onTriggerApkDownload();
                    }}
                    className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-lg bg-[#01875F] hover:bg-[#017350] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shadow-xs"
                  >
                    <Download className="w-3.5 h-3.5 shrink-0" />
                    <span>Download APK</span>
                  </button>
                </div>
              </div>

              {/* Inline Horizontal Portrait Phone Screenshot Strip (Just like Google Play Search/Featured Shelf!) */}
              <div className="no-scrollbar flex items-stretch gap-3 overflow-x-auto pb-2 pt-1 snap-x snap-mandatory">
                {TVEEZAL_SAVE_PORTRAIT_SCREENSHOTS.map((shot) => (
                  <PortraitPhoneScreenshotCard
                    key={shot.id}
                    shot={shot}
                    compact
                    onClick={() => openAppDetail("tveezal-save")}
                  />
                ))}
              </div>
            </section>

            {/* ============================================================
                SHELF 2: GOOGLE PLAY "TOP FREE APPS" NUMBERED CHART ROW
               ============================================================ */}
            <section className="pt-6 border-t border-[#E8EAED] space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-[#202124]">
                    All published apps (1)
                  </h2>
                  <p className="text-xs text-[#5F6368]">
                    Tap on any app row to open its full specifications and release notes
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => openAppDetail("tveezal-save")}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      openAppDetail("tveezal-save");
                    }
                  }}
                  className="flex items-center justify-between gap-3.5 p-3 rounded-2xl hover:bg-[#F8F9FA] border border-transparent hover:border-[#E8EAED] transition-all cursor-pointer group"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="text-sm font-semibold text-[#5F6368] w-4 text-center tabular-nums shrink-0">
                      1
                    </span>
                    <TveezalSavePlayIcon size="sm" />
                    <div className="min-w-0 space-y-0.5">
                      <div className="text-sm sm:text-base font-semibold text-[#202124] group-hover:text-[#01875F] truncate">
                        Tveezal Save
                      </div>
                      <div className="text-xs text-[#5F6368] truncate">
                        Tools • Status Saver & Chat Recovery
                      </div>
                      <div className="flex items-center gap-2 text-xs text-[#5F6368]">
                        <span className="inline-flex items-center gap-0.5">
                          <span>4.8</span>
                          <Star className="w-3 h-3 fill-[#5F6368] text-[#5F6368]" />
                        </span>
                        <span>•</span>
                        <span>{versionData.fileSize || "8.4 MB"}</span>
                      </div>
                    </div>
                  </div>

                  <span className="text-xs font-semibold text-[#01875F] group-hover:underline shrink-0">
                    View details →
                  </span>
                </div>
              </div>
            </section>
          </>
        ) : (
          /* Clean Google Play Empty Category / Search State */
          <div className="py-16 text-center space-y-4 max-w-md mx-auto">
            <div className="w-12 h-12 rounded-full bg-[#F1F3F4] flex items-center justify-center mx-auto text-[#5F6368]">
              <Smartphone className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h3 className="text-base sm:text-lg font-bold text-[#202124]">
                {searchQuery.trim()
                  ? `No results for "${searchQuery}"`
                  : `No apps published in ${selectedCategory} yet`}
              </h3>
              <p className="text-xs sm:text-sm text-[#5F6368] leading-relaxed">
                Currently only <strong>Tveezal Save</strong> (Mobile Apps) is published on the store. Upcoming web utilities and bots will appear here when released.
              </p>
            </div>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("All");
                  setSearchQuery("");
                }}
                className="px-5 py-2 text-xs sm:text-sm font-semibold bg-[#01875F] text-white rounded-lg hover:bg-[#017350] transition-colors cursor-pointer"
              >
                Show Tveezal Save
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
