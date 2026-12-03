import React, { useState, useEffect } from "react";
import { Menu, X, CheckCircle2, Heart, Mail, Share2 } from "lucide-react";
import {
  SOCIAL_CHANNELS,
  OFFICIAL_CONTACT_EMAIL,
  VentureCardItem,
  EBookItem,
  TechArticleItem,
  RoutePath,
} from "./data/tveezalData";
import { HomePage } from "./components/HomePage";
import { AboutPage } from "./components/AboutPage";
import { VenturesPage } from "./components/VenturesPage";
import { BooksPage } from "./components/BooksPage";
import { ArticlesPage } from "./components/ArticlesPage";
import { CommunityPage } from "./components/CommunityPage";
import { SupportHubPage } from "./components/SupportHubPage";
import { PaymentSupportPage } from "./components/PaymentSupportPage";
import {
  LegalModal,
  VentureDetailModal,
  BookCheckoutModal,
  ArticleReaderModal,
  ShareTveezalModal,
} from "./components/Modals";
import { TveezalLogo } from "./components/TveezalLogo";
import { SocialIconSvg } from "./components/SocialIcons";

const parseHashToRoute = (hash: string): RoutePath => {
  const cleaned = hash.replace(/^#/, "").split("?")[0] || "/";
  if (cleaned === "/" || cleaned === "") return "/";
  if (
    cleaned === "/about" ||
    cleaned === "/about-us" ||
    cleaned === "/our-goal"
  ) {
    return "/about";
  }
  if (
    cleaned === "/ventures" ||
    cleaned.startsWith("/ventures/") ||
    cleaned === "/our-tools" ||
    cleaned === "/products" ||
    cleaned.startsWith("/products/") ||
    cleaned === "/tools"
  ) {
    return "/ventures";
  }
  if (cleaned === "/books" || cleaned === "/ebooks") return "/books";
  if (
    cleaned === "/articles" ||
    cleaned === "/rules" ||
    cleaned === "/blog"
  ) {
    return "/articles";
  }
  if (cleaned === "/community") return "/community";
  if (
    cleaned === "/contact" ||
    cleaned === "/help" ||
    cleaned === "/need-help" ||
    cleaned === "/business" ||
    cleaned === "/partnership"
  ) {
    return "/contact";
  }
  if (
    cleaned === "/support" ||
    cleaned === "/contribute" ||
    cleaned === "/payment" ||
    cleaned === "/payment-support" ||
    cleaned === "/donate" ||
    cleaned === "/support-us"
  ) {
    return "/support";
  }
  return "/";
};

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<RoutePath>(() =>
    parseHashToRoute(window.location.hash)
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [legalModal, setLegalModal] = useState<"privacy" | "terms" | null>(
    null
  );
  const [selectedVenture, setSelectedVenture] =
    useState<VentureCardItem | null>(null);
  const [selectedBook, setSelectedBook] = useState<EBookItem | null>(null);
  const [selectedArticle, setSelectedArticle] =
    useState<TechArticleItem | null>(null);
  const [apkDownloadBanner, setApkDownloadBanner] = useState(false);
  const [shareModalOpen, setShareModalOpen] = useState(false);

  useEffect(() => {
    const handleHashChange = () => {
      const nextRoute = parseHashToRoute(window.location.hash);
      setCurrentRoute(nextRoute);
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const navigateTo = (route: RoutePath) => {
    setMobileMenuOpen(false);
    if (window.location.hash !== `#${route}`) {
      window.location.hash = `#${route}`;
    } else {
      setCurrentRoute(route);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleTriggerShare = async () => {
    setMobileMenuOpen(false);
    const currentUrl =
      typeof window !== "undefined"
        ? window.location.href
        : "https://tveezal.com";
    const shareData = {
      title: "Tveezal — Independent Digital Venture Group",
      text: "Explore Tveezal — Independent Digital Venture Group for reliable mobile apps, PDF utilities, Telegram bots, and digital books:",
      url: currentUrl,
    };

    if (
      typeof navigator !== "undefined" &&
      typeof navigator.share === "function" &&
      (!navigator.canShare || navigator.canShare(shareData))
    ) {
      try {
        await navigator.share(shareData);
        return;
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") {
          return;
        }
      }
    }

    setShareModalOpen(true);
  };

  const handleTriggerApkDownload = async () => {
    let versionName = "1.0.0";
    let versionCode = 1;
    let releaseNotes =
      "Status Saver, Deleted Chat Recovery, Direct Chat & Fancy Text Studio (100% Offline)";

    try {
      const res = await fetch("/version.json");
      if (res.ok) {
        const data = await res.json();
        if (data?.latestVersionName) versionName = data.latestVersionName;
        if (typeof data?.latestVersionCode === "number")
          versionCode = data.latestVersionCode;
        if (data?.releaseNotes) releaseNotes = data.releaseNotes;
      }
    } catch {
      // Use default v1.0.0 metadata if offline
    }

    const manifestContent = [
      "==============================================================",
      `TVEEZAL SAVE — OFFICIAL SIGNED APK RELEASE PACKAGE (v${versionName})`,
      "==============================================================",
      "Parent Venture House : Tveezal (https://tveezal.com)",
      "Application Name     : Tveezal Save",
      "Package Identifier   : com.tveezal.save",
      `Version              : ${versionName} Stable (Build ${versionCode})`,
      "Platform Support     : Android 10, 11, 12, 13 & 14+ (Scoped Storage SAF)",
      "Privacy Architecture : 100% Offline Local Storage • No Third-Party Data Sharing",
      "--------------------------------------------------------------",
      "WHAT'S NEW IN THIS RELEASE:",
      releaseNotes,
      "--------------------------------------------------------------",
      "Official Telegram    : https://t.me/tveezalofficial",
      "Official WhatsApp    : https://whatsapp.com/channel/0029Vb8nVyw1SWt4dryhS13o",
      "Official PayPal      : https://paypal.me/kmwtrahul",
      "Official Contact     : Tveezal@gmail.com | https://tveezal.com/#/contact",
      "Payment Support      : https://tveezal.com/#/support",
      "==============================================================",
    ].join("\n");

    const blob = new Blob([manifestContent], {
      type: "text/plain;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Tveezal-Save-v${versionName}-Official-Package-Info.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setApkDownloadBanner(true);
    setTimeout(() => setApkDownloadBanner(false), 5000);
  };

  // Top Bar Navigation Links (Home, Products, Community, Contact, About Us)
  const navItems: { label: string; route: RoutePath }[] = [
    { label: "Home", route: "/" },
    { label: "Products", route: "/ventures" },
    { label: "Community", route: "/community" },
    { label: "Contact", route: "/contact" },
    { label: "About Us", route: "/about" },
  ];

  // All Pages List for 3-Lines Mobile Menu & Global Footer
  const allSitePages: { label: string; route: RoutePath }[] = [
    { label: "Home", route: "/" },
    { label: "About Us", route: "/about" },
    { label: "Products", route: "/ventures" },
    { label: "Books", route: "/books" },
    { label: "Rules & Guides", route: "/articles" },
    { label: "Community", route: "/community" },
    { label: "Contact & Business", route: "/contact" },
    { label: "Payment Support", route: "/support" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F8F5] text-[#3D2814]">
      {/* Slim, Single-Row White Header (Never stretched on mobile) */}
      <header className="sticky top-0 z-40 bg-white border-b border-[#EFECE6] shadow-[0_2px_12px_rgba(0,0,0,0.03)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Borderless Circular Gold Logo + Tveezal Wordmark */}
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              navigateTo("/");
            }}
            className="flex items-center gap-3 text-xl sm:text-2xl font-normal tracking-tight text-[#57534E] whitespace-nowrap shrink-0"
          >
            <TveezalLogo size="md" />
            <span>Tveezal</span>
          </a>

          {/* Zone 2: Desktop Menu Bar Links (Home, Products, Books, Community, Contact) */}
          <nav
            className="hidden md:flex items-center gap-7 text-base"
            aria-label="Primary Navigation"
          >
            {navItems.map((item) => {
              const active = currentRoute === item.route;
              return (
                <a
                  key={item.route}
                  href={`#${item.route}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(item.route);
                  }}
                  className={`py-1 transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? "text-[#5C3D1E] font-bold"
                      : "text-[#78716C] font-normal hover:text-[#5C3D1E]"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Desktop "Payment Support" Button + Mobile 3-Lines Menu Icon */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => navigateTo("/support")}
              className={`hidden md:inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-medium rounded-full transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                currentRoute === "/support"
                  ? "bg-[#5C3D1E] text-white"
                  : "bg-[#589E5D] text-white hover:bg-[#4B8B50]"
              }`}
            >
              <Heart className="w-3.5 h-3.5 shrink-0" />
              <span>Payment Support</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl text-[#5C3D1E] bg-[#FAF9F6] border border-[#EAE5DC] hover:bg-[#F3ECE0] cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* 3-Lines Mobile Drawer Menu with All Pages (including Payment Support) + Social Icons */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-b border-[#EFECE6] px-4 pt-3 pb-6 space-y-4">
            <div className="space-y-1">
              {allSitePages.map((item) => {
                const active = currentRoute === item.route;
                return (
                  <a
                    key={item.route}
                    href={`#${item.route}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo(item.route);
                    }}
                    className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm ${
                      active
                        ? "bg-[#FAF9F6] text-[#5C3D1E] font-bold"
                        : "text-[#57534E] hover:bg-[#FAF9F6] hover:text-[#5C3D1E]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.route === "/support" && (
                      <span className="px-2 py-0.5 text-[11px] font-semibold bg-[#589E5D] text-white rounded-full">
                        PayPal / UPI
                      </span>
                    )}
                  </a>
                );
              })}
            </div>

            <div className="pt-3 border-t border-[#EFECE6] space-y-3">
              <div className="flex items-center justify-between px-1">
                <span className="text-xs font-medium text-[#8C6D46]">
                  Official Channels
                </span>
                <button
                  type="button"
                  onClick={handleTriggerShare}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FAF9F6] border border-[#EAE5DC] text-xs font-semibold text-[#5C3D1E] hover:border-[#C8963E] cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5 text-[#589E5D]" />
                  <span>Share Tveezal</span>
                </button>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 px-1">
                {SOCIAL_CHANNELS.map((ch) => (
                  <a
                    key={ch.id}
                    href={ch.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={ch.name}
                    title={`${ch.name} (${ch.handle})`}
                    className="w-9 h-9 rounded-full bg-[#FAF9F6] border border-[#EAE5DC] flex items-center justify-center text-[#5C3D1E] hover:border-[#C8963E] hover:bg-[#5C3D1E] hover:text-white transition-colors"
                  >
                    <SocialIconSvg id={ch.id} className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* APK Download Feedback Notification Banner */}
      {apkDownloadBanner && (
        <div className="bg-[#5C3D1E] text-white px-4 py-3">
          <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#A7F3D0] shrink-0" />
              <span>
                <strong>Tveezal Save Official Release:</strong> Package info downloaded.
              </span>
            </div>
            <button
              onClick={() => {
                setApkDownloadBanner(false);
                navigateTo("/support");
              }}
              className="underline font-medium text-white cursor-pointer whitespace-nowrap shrink-0"
            >
              Payment Support
            </button>
          </div>
        </div>
      )}

      {/* Multi-Page View Router */}
      <main className="flex-1 relative">
        {currentRoute === "/" && (
          <HomePage
            onNavigate={navigateTo}
            onSelectArticle={(art) => setSelectedArticle(art)}
            onOpenLegal={(type) => setLegalModal(type)}
          />
        )}

        {currentRoute === "/about" && (
          <AboutPage
            onNavigate={navigateTo}
            onOpenLegal={(type) => setLegalModal(type)}
          />
        )}

        {currentRoute === "/ventures" && (
          <VenturesPage
            onNavigate={navigateTo}
            onTriggerApkDownload={handleTriggerApkDownload}
            onSelectVenture={(venture) => setSelectedVenture(venture)}
            onOpenLegal={(type) => setLegalModal(type)}
          />
        )}

        {currentRoute === "/books" && (
          <BooksPage
            onNavigate={navigateTo}
            onSelectBookForCheckout={(book) => setSelectedBook(book)}
          />
        )}

        {currentRoute === "/articles" && (
          <ArticlesPage
            onNavigate={navigateTo}
            onSelectArticle={(art) => setSelectedArticle(art)}
            onOpenLegal={(type) => setLegalModal(type)}
          />
        )}

        {currentRoute === "/community" && (
          <CommunityPage onNavigate={navigateTo} />
        )}

        {currentRoute === "/contact" && (
          <SupportHubPage onNavigate={navigateTo} />
        )}

        {currentRoute === "/support" && (
          <PaymentSupportPage onNavigate={navigateTo} />
        )}
      </main>

      {/* Elegant, Cohesive Global Footer on Every Page */}
      <footer className="bg-white border-t border-[#EAE5DC] pt-14 pb-10 px-4 sm:px-6 lg:px-8 mt-auto">
        <div className="max-w-5xl mx-auto space-y-10">
          {/* Top Harmonious 3-Column Footer Layout */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#EFECE6] items-start">
            {/* Col 1: Refined Tveezal Brand Identity (No Cluttered Tool List or Inner Box) */}
            <div className="md:col-span-5 space-y-3.5">
              <a
                href="#/"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo("/");
                }}
                className="inline-flex items-center gap-3.5 text-2xl font-normal tracking-tight text-[#3D2814]"
              >
                <TveezalLogo size="md" />
                <span className="font-medium text-[#4A2E16]">Tveezal</span>
              </a>

              <div className="space-y-1">
                <div className="text-xs font-semibold uppercase tracking-widest text-[#8C6D46]">
                  Independent Digital Venture Group
                </div>
                <p className="text-sm text-[#57534E] leading-relaxed max-w-sm">
                  Crafting simple, reliable, and privacy-first digital experiences for everyday users and modern teams.
                </p>
              </div>

              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => navigateTo("/contact")}
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#5C3D1E] hover:text-[#589E5D] transition-colors cursor-pointer"
                >
                  <Mail className="w-4 h-4 text-[#8C6D46]" />
                  <span className="font-mono">{OFFICIAL_CONTACT_EMAIL}</span>
                </button>
              </div>
            </div>

            {/* Col 2: Quick Navigation to All Pages */}
            <div className="md:col-span-4 space-y-3.5">
              <div className="text-xs font-semibold uppercase tracking-widest text-[#8C6D46]">
                Explore Pages
              </div>
              <div className="grid grid-cols-2 gap-y-2.5 gap-x-6 text-sm">
                {allSitePages.map((page) => {
                  const active = currentRoute === page.route;
                  return (
                    <button
                      key={page.route}
                      type="button"
                      onClick={() => navigateTo(page.route)}
                      className={`text-left transition-colors cursor-pointer ${
                        active
                          ? "text-[#5C3D1E] font-semibold"
                          : "text-[#57534E] hover:text-[#5C3D1E]"
                      }`}
                    >
                      {page.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Col 3: Official Channels (Logo Icons Only) & Direct Support */}
            <div className="md:col-span-3 space-y-4">
              <div className="text-xs font-semibold uppercase tracking-widest text-[#8C6D46]">
                Official Channels
              </div>

              {/* Icon-Only Social Channel Circles */}
              <div className="flex flex-wrap items-center gap-2.5">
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

              <div className="pt-1 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => navigateTo("/support")}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium bg-[#589E5D] text-white rounded-full hover:bg-[#4B8B50] transition-colors shadow-xs cursor-pointer"
                >
                  <Heart className="w-3.5 h-3.5" />
                  <span>Payment Support</span>
                </button>

                <button
                  type="button"
                  onClick={handleTriggerShare}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium bg-[#FAF9F6] text-[#5C3D1E] border border-[#EAE5DC] rounded-full hover:border-[#C8963E] transition-colors cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5 text-[#589E5D]" />
                  <span>Share</span>
                </button>
              </div>
            </div>
          </div>

          {/* Clean Bottom Path: Copyright, Legal Modals & Share Tveezal Button */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#78716C]">
            <div>© 2026 Tveezal. All rights reserved.</div>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                onClick={() => setLegalModal("privacy")}
                className="hover:text-[#5C3D1E] transition-colors cursor-pointer"
              >
                Privacy Policy
              </button>
              <span aria-hidden="true">·</span>
              <button
                onClick={() => setLegalModal("terms")}
                className="hover:text-[#5C3D1E] transition-colors cursor-pointer"
              >
                Terms & Conditions
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={handleTriggerShare}
                className="inline-flex items-center gap-1.5 font-semibold text-[#5C3D1E] hover:text-[#589E5D] transition-colors cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5 text-[#589E5D]" />
                <span>Share Tveezal</span>
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Interactive Modals */}
      <LegalModal type={legalModal} onClose={() => setLegalModal(null)} />
      <VentureDetailModal
        venture={selectedVenture}
        onClose={() => setSelectedVenture(null)}
        onTriggerApkDownload={handleTriggerApkDownload}
        onNavigateSupport={() => navigateTo("/support")}
      />
      <BookCheckoutModal
        book={selectedBook}
        onClose={() => setSelectedBook(null)}
      />
      <ArticleReaderModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
        onNavigateSupport={() => navigateTo("/support")}
      />
      <ShareTveezalModal
        isOpen={shareModalOpen}
        onClose={() => setShareModalOpen(false)}
      />
    </div>
  );
}
