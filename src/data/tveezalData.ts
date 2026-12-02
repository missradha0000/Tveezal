export const TVEEZAL_LOGO_URL =
  "/assets/aistudio/WhatsApp_Image_2026-10-29_at_3.36.36_AM_f9514d70.jpg";

export type RoutePath =
  | "/"
  | "/about"
  | "/ventures"
  | "/books"
  | "/articles"
  | "/community"
  | "/contact"
  | "/support";

export type VentureCategory =
  | "All"
  | "Mobile Apps"
  | "Web Utilities"
  | "Telegram Bots"
  | "Gaming";

export interface CorePillar {
  index: string;
  title: string;
  category: string;
  summary: string;
  highlightMetric: string;
  targetRoute: RoutePath;
}

export interface VentureCardItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: Exclude<VentureCategory, "All">;
  status: string;
  versionOrScope: string;
  platform: string;
  description: string;
  highlights: string[];
  deliverables: string[];
  primaryActionLabel: string;
  actionType: "apk" | "tool" | "bot" | "gaming";
  externalHandleOrUrl?: string;
}

export interface EBookItem {
  id: string;
  editionNumber: string;
  title: string;
  subtitle: string;
  format: "PDF / EPUB";
  pages: string;
  priceInr: number;
  summary: string;
  chaptersPreview: string[];
  coverAccent: "gold" | "champagne" | "obsidian" | "amber";
  coverTagline: string;
}

export interface TechArticleItem {
  id: string;
  slug: string;
  category: "Digital Privacy" | "Mobile Engineering" | "Telegram Automation" | "Productivity Guides";
  title: string;
  subtitle: string;
  publishedDate: string;
  readTime: string;
  authorRole: string;
  excerpt: string;
  keyTakeaways: string[];
  sections: {
    heading: string;
    body: string;
  }[];
}

export interface SupporterEntry {
  id: string;
  name: string;
  amountInr: number;
}

export const OFFICIAL_CONTACT_EMAIL = "Tveezal@gmail.com";
export const OFFICIAL_PAYPAL_URL = "https://paypal.me/kmwtrahul";

export interface SocialChannel {
  id: "telegram" | "whatsapp" | "youtube" | "x" | "instagram" | "facebook";
  name: string;
  handle: string;
  url: string;
  description: string;
}

export const SOCIAL_CHANNELS: SocialChannel[] = [
  {
    id: "telegram",
    name: "Telegram",
    handle: "@tveezalofficial",
    url: "https://t.me/tveezalofficial",
    description: "Official Telegram channel, bots, APK releases & community updates",
  },
  {
    id: "whatsapp",
    name: "WhatsApp",
    handle: "Tveezal Official Channel",
    url: "https://whatsapp.com/channel/0029Vb8nVyw1SWt4dryhS13o",
    description: "Direct WhatsApp broadcast channel for instant product & release alerts",
  },
  {
    id: "youtube",
    name: "YouTube",
    handle: "@Tveezal",
    url: "https://www.youtube.com/@Tveezal",
    description: "Official app walkthroughs, tool tutorials & technology videos",
  },
  {
    id: "x",
    name: "X (Twitter)",
    handle: "@tveezal",
    url: "https://x.com/tveezal?s=20",
    description: "Real-time announcements, release notes & founder updates on X",
  },
  {
    id: "instagram",
    name: "Instagram",
    handle: "@tveezal",
    url: "https://instagram.com/tveezal",
    description: "Visual product drops, UI previews & brand stories",
  },
  {
    id: "facebook",
    name: "Facebook",
    handle: "Tveezal Official",
    url: "https://www.facebook.com/profile.php?id=61596772184892",
    description: "Official Tveezal Facebook page for community announcements & updates",
  },
];

export const CORE_PILLARS: CorePillar[] = [
  {
    index: "01",
    title: "Mobile Applications & APK Releases",
    category: "Android Ecosystem",
    summary:
      "Fast, privacy-first mobile utilities engineered for everyday dependability—led by our flagship Tveezal Save application with zero intrusive ad clutter.",
    highlightMetric: "Android 10–14+ Native · Direct APK & Store Ready",
    targetRoute: "/ventures",
  },
  {
    index: "02",
    title: "Web Utilities & Online PDF Tools",
    category: "Browser Productivity",
    summary:
      "Instant browser-based tools for PDF merging, compression, document formatting, and clean text/image workflows that run without mandatory sign-ups.",
    highlightMetric: "100% Client-Side Privacy · Zero Watermarks",
    targetRoute: "/ventures",
  },
  {
    index: "03",
    title: "Telegram Bots & Smart Automation",
    category: "Automated Workflows",
    summary:
      "High-speed Telegram bots built to automate file conversion, media organization, and daily study reminders inside your favorite messaging app.",
    highlightMetric: "Instant 24/7 Bot Response · Cloud Queue Free",
    targetRoute: "/ventures",
  },
  {
    index: "04",
    title: "Digital Books & PDF Storefront",
    category: "Tveezal Press",
    summary:
      "Concise, field-tested digital handbooks and guides on mobile privacy, focused work, and modern utilities delivered in DRM-free PDF and EPUB formats.",
    highlightMetric: "4 Curated Editions · Instant Download",
    targetRoute: "/books",
  },
  {
    index: "05",
    title: "Gaming Projects & Casual Arcade",
    category: "Tveezal Gaming Initiative",
    summary:
      "Thoughtfully crafted physics puzzle games, logic grids, and lightweight casual experiences designed for calm, focused entertainment without dark patterns.",
    highlightMetric: "60 FPS Smooth Physics · Offline Playable",
    targetRoute: "/ventures",
  },
  {
    index: "06",
    title: "Tech Articles & Practical Guides",
    category: "Editorial & Research",
    summary:
      "In-depth articles, tutorials, and engineering notes explaining how to master digital tools, secure personal data, and streamline daily workflows.",
    highlightMetric: "Step-by-Step Guides · Free Community Access",
    targetRoute: "/articles",
  },
];

export const EXECUTIVE_VENTURES: VentureCardItem[] = [
  {
    id: "tveezal-save",
    index: "01",
    title: "Tveezal Save — Flagship Mobile Application",
    subtitle: "High-Speed Local Media Organizer, Status Saver & Offline Vault",
    category: "Mobile Apps",
    status: "Flagship Production Release",
    versionOrScope: "v2.4.0 Stable · Android 10–14+",
    platform: "Android APK & Mobile Ecosystem",
    description:
      "Tveezal Save is our signature mobile application built for users who value speed, clean design, and complete local control. It organizes short-form statuses, media clips, and essential files directly on your device using Android Scoped Storage—with zero background telemetry or intrusive pop-up ads.",
    highlights: [
      "100% local on-device media indexing with zero external cloud uploads",
      "Instant one-tap status & clip archiving with automatic folder categorization",
      "Built-in HD media previewer and batch share/export manager",
      "Lightweight 8.4 MB package engineered for smooth performance on all Android devices",
    ],
    deliverables: [
      "Direct signed APK package (v2.4.0 Stable)",
      "Android 10–14+ Scoped Storage (SAF) verified",
      "SHA-256 verified integrity manifest",
      "Direct in-app link to Tveezal Official Support Hub",
    ],
    primaryActionLabel: "Download Official APK Info (v2.4.0)",
    actionType: "apk",
  },
  {
    id: "tveezal-pdf-web-suite",
    index: "02",
    title: "Tveezal PDF & Document Web Studio",
    subtitle: "Browser-Based PDF Merger, Compressor & Clean Document Converter",
    category: "Web Utilities",
    status: "Active Web Utility Suite",
    versionOrScope: "Web Tool v1.8 · Browser Native",
    platform: "Desktop & Mobile Web Browsers",
    description:
      "A clean, distraction-free online document toolkit designed for students, professionals, and creators. Merge multiple PDFs, optimize large document file sizes, and convert images to structured PDFs directly in your browser without watermarks or forced account creation.",
    highlights: [
      "Client-side document processing so sensitive PDFs never leave your device",
      "Zero watermarks, zero page limits, and instant single-click export",
      "Clean A4 and Letter layout presets for receipts, notes, and portfolios",
      "Optimized for both mobile phone browsers and desktop workstations",
    ],
    deliverables: [
      "PDF Merge & Page Reorder Utility",
      "Image-to-PDF High-Resolution Compiler",
      "Document Metadata Cleaner",
      "Instant Browser Workspace Preview",
    ],
    primaryActionLabel: "Explore Web Utility Specs",
    actionType: "tool",
  },
  {
    id: "tveezal-telegram-bots",
    index: "03",
    title: "Tveezal Telegram Bots & Automation Suite",
    subtitle: "Instant File Converter, Media Utility & Productivity Assistant Bots",
    category: "Telegram Bots",
    status: "24/7 Live Bot Network",
    versionOrScope: "@TveezalSaveBot · @TveezalDocsBot",
    platform: "Telegram Messenger (iOS, Android, Desktop)",
    description:
      "Our automated Telegram bot ecosystem brings Tveezal utilities directly inside your chat interface. Forward documents, images, or notes to convert formats, extract clean text, or organize personal media archives in seconds.",
    highlights: [
      "Instant response architecture with zero command complexity",
      "Automated image-to-PDF and clean document formatting inside Telegram",
      "Zero permanent chat logging—files are processed in ephemeral memory",
      "Seamless integration with the Tveezal Official Telegram channel",
    ],
    deliverables: [
      "@TveezalSaveBot (Media & Archive Utility)",
      "@TveezalDocsBot (PDF & Document Assistant)",
      "Quick-start command guide & support link",
      "Free community access tier",
    ],
    primaryActionLabel: "Join Official Telegram Channel",
    actionType: "bot",
    externalHandleOrUrl: "https://t.me/tveezalofficial",
  },
  {
    id: "tveezal-text-image-tools",
    index: "04",
    title: "Tveezal Quick Formatters & Creator Utilities",
    subtitle: "Clean Text Case Formatter, JSON/Markdown Cleaner & QR Generator",
    category: "Web Utilities",
    status: "Active Utility Collection",
    versionOrScope: "12+ Micro-Utilities · Instant Load",
    platform: "All Modern Web Browsers",
    description:
      "Everyday micro-utilities crafted for writers, developers, and digital creators. Clean up messy copied text, generate high-contrast custom QR codes, format structured notes, and inspect file checksums in a single unified workspace.",
    highlights: [
      "One-click text sanitization, word/character counter, and case conversion",
      "High-resolution SVG & PNG QR code generator for links and UPI IDs",
      "Zero external tracking scripts or bloated third-party frameworks",
      "Works offline once loaded on mobile or desktop",
    ],
    deliverables: [
      "Smart Text & Markdown Sanitizer",
      "Custom Branded QR Code Generator",
      "SHA-256 File Hash Verifier",
      "Developer JSON & Table Formatter",
    ],
    primaryActionLabel: "Inspect Utility Capabilities",
    actionType: "tool",
  },
  {
    id: "tveezal-gaming-initiative",
    index: "05",
    title: "Tveezal Gaming Initiative — Casual & Logic Arcade",
    subtitle: "Physics Merge Puzzles, Tactile Grid Games & Mindful Play",
    category: "Gaming",
    status: "Active Studio Division",
    versionOrScope: "2026 Casual Collection · 60 FPS",
    platform: "Android & HTML5 Instant Play",
    description:
      "The Tveezal Gaming Initiative crafts refined, joyful casual games that respect the player's time. From physics-based fruit & orb merge puzzles to daily logic grids, our games focus on crisp tactile feedback without predatory paywalls.",
    highlights: [
      "Custom 60 FPS 2D physics and responsive touch controls for one-handed play",
      "Warm, eye-friendly visual palettes with zero flashing banner ads",
      "Full offline playability for commutes and travel",
      "Lightweight builds under 15 MB for instant launch",
    ],
    deliverables: [
      "Tveezal Drop & Merge Physics Arcade",
      "Tveezal Daily Logic & Number Grid",
      "Family-friendly, zero-dark-pattern design pledge",
      "Early access testing via Tveezal Telegram community",
    ],
    primaryActionLabel: "Explore Gaming Division",
    actionType: "gaming",
  },
  {
    id: "tveezal-vault-notes",
    index: "06",
    title: "Tveezal Pocket Vault & Offline Notes",
    subtitle: "Encrypted Local Checklists, Snippets & Document Locker",
    category: "Mobile Apps",
    status: "Public Beta Release",
    versionOrScope: "v1.2.0 Beta · Android",
    platform: "Android Mobile Devices",
    description:
      "A minimalist personal companion app for storing important IDs, quick markdown notes, and daily checklists offline on your phone. Protected by device biometrics and exportable anytime as standard plain-text or PDF backups.",
    highlights: [
      "Device-native biometric lock (Fingerprint / Face Unlock) with AES-256 local storage",
      "Instant full-text search across notes, receipts, and saved checklists",
      "One-tap clean PDF and plain-text backup export",
      "Zero mandatory cloud account required",
    ],
    deliverables: [
      "Tveezal Pocket Vault Android Package",
      "Local Backup & Restore Utility",
      "Biometric Security Integration",
      "Direct User Feedback Channel",
    ],
    primaryActionLabel: "View App Specifications",
    actionType: "apk",
  },
];

export const TVEEZAL_EBOOKS: EBookItem[] = [
  {
    id: "ebook-digital-minimalism-2026",
    editionNumber: "EDITION 01",
    title: "The Sovereign Smartphone Handbook",
    subtitle: "A Practical Guide to Mobile Privacy, Clean Storage & Ad-Free Workflows",
    format: "PDF / EPUB",
    pages: "128 Pages",
    priceInr: 99,
    summary:
      "Learn how to declutter your Android or iOS smartphone, stop background data trackers, organize local media folders cleanly, and replace bloated apps with lightweight utilities.",
    chaptersPreview: [
      "Chapter 1: Auditing Hidden Permissions & Background Telemetry",
      "Chapter 2: Mastering Scoped Storage & Offline Media Archives",
      "Chapter 3: Building a Calm, High-Speed Mobile Home Screen",
    ],
    coverAccent: "gold",
    coverTagline: "MOBILE PRIVACY & STORAGE MASTERY",
  },
  {
    id: "ebook-telegram-automation",
    editionNumber: "EDITION 02",
    title: "Telegram Bots & Personal Automation",
    subtitle: "How to Build and Use Automated Workflows for Files, Notes & Productivity",
    format: "PDF / EPUB",
    pages: "144 Pages",
    priceInr: 149,
    summary:
      "A step-by-step blueprint for turning Telegram into your personal command center—covering file automation bots, webhook basics, instant PDF workflows, and secure cloud archiving.",
    chaptersPreview: [
      "Chapter 1: Designing Zero-Friction Bot Commands & File Pipelines",
      "Chapter 2: Automating PDF Conversion & Media Tagging on the Go",
      "Chapter 3: Security Best Practices for Automated Messaging Tools",
    ],
    coverAccent: "obsidian",
    coverTagline: "AUTOMATION & BOT ENGINEERING",
  },
  {
    id: "ebook-independent-product-craft",
    editionNumber: "EDITION 03",
    title: "Designing Calm Digital Utilities",
    subtitle: "The Tveezal Studio Playbook for Fast, High-Trust Software & Apps",
    format: "PDF / EPUB",
    pages: "164 Pages",
    priceInr: 199,
    summary:
      "Go behind the scenes of Tveezal’s product philosophy. Discover how we design interfaces that feel effortless, load in milliseconds, and earn long-term user trust without dark patterns.",
    chaptersPreview: [
      "Chapter 1: Why Speed and Visual Clarity Beat Feature Bloat",
      "Chapter 2: Crafting Editorial Typography & Warm Light-Mode UI",
      "Chapter 3: Sustainable Community-Backed Software Models",
    ],
    coverAccent: "champagne",
    coverTagline: "PRODUCT DESIGN & STUDIO PLAYBOOK",
  },
  {
    id: "ebook-pdf-document-mastery",
    editionNumber: "EDITION 04",
    title: "Modern Document & PDF Workflows",
    subtitle: "Paperless Archiving, Compression Standards & Digital Publishing Essentials",
    format: "PDF / EPUB",
    pages: "116 Pages",
    priceInr: 129,
    summary:
      "Everything students, freelancers, and office professionals need to manage digital paperwork—from lossless PDF compression and OCR indexing to clean e-book layout design.",
    chaptersPreview: [
      "Chapter 1: Understanding PDF Architecture, Fonts & Compression Ratios",
      "Chapter 2: Zero-Watermark Scanning & Naming Conventions That Scale",
      "Chapter 3: Publishing Clean Digital Handbooks in PDF & EPUB",
    ],
    coverAccent: "amber",
    coverTagline: "DIGITAL PUBLISHING & WORKFLOWS",
  },
];

export const TECH_ARTICLES: TechArticleItem[] = [
  {
    id: "art-android-scoped-storage",
    slug: "how-tveezal-save-protects-local-media-privacy",
    category: "Mobile Engineering",
    title: "Why Local-First Media Tools Are the Future of Smartphone Privacy",
    subtitle: "How modern Android Scoped Storage lets utility apps work rapidly without uploading your personal photos or videos to remote servers.",
    publishedDate: "November 2026",
    readTime: "4 min read",
    authorRole: "Tveezal Mobile Engineering Desk",
    excerpt:
      "Many free utility apps secretly route your files through remote cloud servers or bundle heavy advertising SDKs. Here is how Tveezal engineers 100% on-device media workflows.",
    keyTakeaways: [
      "On-device processing eliminates upload wait times and mobile data usage.",
      "Android Storage Access Framework (SAF) ensures apps only touch folders you explicitly approve.",
      "Removing third-party ad networks reduces app size by over 65% and saves daily battery life.",
    ],
    sections: [
      {
        heading: "1. The Hidden Cost of 'Cloud-First' Utility Apps",
        body: "When you use a standard mobile utility to save a status clip, compress an image, or merge a PDF, you might assume the work happens on your phone. In reality, dozens of popular apps upload your files to temporary cloud servers while loading full-screen video advertisements. At Tveezal, we believe everyday utilities should work instantaneously on your own hardware.",
      },
      {
        heading: "2. Engineering with Android Scoped Storage (SAF)",
        body: "Starting with modern Android releases, Scoped Storage protects user directories from unauthorized background scanning. Tveezal Save is built natively around this architecture—meaning you grant permission only to the specific media folder you want to organize, and every save or export action completes in milliseconds offline.",
      },
      {
        heading: "3. Lightweight Binaries & Zero Background Drain",
        body: "By stripping out analytics trackers and ad-network SDKs, Tveezal Save stays under 9 MB. Your phone remains cool, your battery lasts longer, and your personal media stays strictly yours.",
      },
    ],
  },
  {
    id: "art-telegram-bots-productivity",
    slug: "turning-telegram-into-a-productivity-command-center",
    category: "Telegram Automation",
    title: "5 Ways to Automate Your Daily File & PDF Tasks Using Telegram Bots",
    subtitle: "Skip installing ten separate single-purpose apps by using instant messaging bots for document conversion and quick archiving.",
    publishedDate: "November 2026",
    readTime: "5 min read",
    authorRole: "Tveezal Automation Team",
    excerpt:
      "From converting lecture images into a single clean PDF to organizing saved links, well-crafted Telegram bots save hours of repetitive manual work every week.",
    keyTakeaways: [
      "Convert multi-page camera photos into a clean A4 PDF in seconds.",
      "Strip noisy tracking parameters from shared web links automatically.",
      "Keep ephemeral files out of your phone's main camera roll clutter.",
    ],
    sections: [
      {
        heading: "1. Why Chat Interfaces Make Great Utility Launchers",
        body: "Every time you need to merge two PDFs or convert an image on your phone, opening a heavy desktop-style editor feels slow. Because Telegram is already open on your phone and laptop, sending a file to a dedicated utility bot turns a 5-minute chore into a 3-second action.",
      },
      {
        heading: "2. Ephemeral Memory Processing for Privacy",
        body: "Tveezal’s Telegram bots are designed with strict ephemeral buffers. When you send images to compile a PDF, the bot processes the stream in memory, returns your finished document, and immediately purges the temporary buffer—leaving zero permanent archive on our servers.",
      },
      {
        heading: "3. Getting Started with Tveezal Bots",
        body: "Visit our Ventures & Tools directory or join the official @TveezalOfficial Telegram channel to access our active utility bots and read quick command cheat sheets.",
      },
    ],
  },
  {
    id: "art-lossless-pdf-workflows",
    slug: "clean-pdf-compression-without-blurry-text",
    category: "Productivity Guides",
    title: "How to Compress and Merge PDF Documents Without Losing Text Sharpness",
    subtitle: "Understanding vector fonts versus rasterized scans when preparing official forms, assignments, and digital handbooks.",
    publishedDate: "October 2026",
    readTime: "3 min read",
    authorRole: "Tveezal Press & Web Tools Desk",
    excerpt:
      "Ever uploaded a PDF to an online portal only to see blurry text or an ugly third-party watermark at the bottom? Learn how clean client-side PDF optimization works.",
    keyTakeaways: [
      "Always preserve vector text layers instead of flattening pages into low-res JPEGs.",
      "Downsample embedded photos to 150–200 DPI while keeping typography razor-sharp.",
      "Use browser-based WebAssembly tools so confidential forms never leave your computer.",
    ],
    sections: [
      {
        heading: "1. Vector Text vs. Raster Images Inside a PDF",
        body: "A well-structured PDF stores paragraphs as mathematical vector glyphs and only uses pixel images for embedded photographs. Many low-quality online compressors flatten the entire page into a blurry image. Tveezal PDF tools keep your text layer 100% vector-sharp while selectively optimizing heavy embedded images.",
      },
      {
        heading: "2. Zero Watermarks, Always",
        body: "Whether you are submitting a university assignment, an official government form, or a client proposal, a tool watermark ruins the professionalism of your document. Every Tveezal document utility exports clean, standard-compliant PDFs with zero branding stamps.",
      },
    ],
  },
  {
    id: "art-digital-hygiene-checklist",
    slug: "annual-smartphone-and-digital-privacy-checklist",
    category: "Digital Privacy",
    title: "The 15-Minute Smartphone Hygiene & Storage Cleanup Checklist",
    subtitle: "A simple monthly routine to reclaim gigabytes of storage, speed up your phone, and lock down sensitive personal data.",
    publishedDate: "October 2026",
    readTime: "4 min read",
    authorRole: "Tveezal Editorial Research",
    excerpt:
      "Over months of daily messaging, forwarded videos, duplicate downloads, and cached app files quietly consume your phone’s storage. Follow this simple 3-step cleanup routine.",
    keyTakeaways: [
      "Separate transient messaging media from permanent family and work archives.",
      "Review app permissions quarterly—especially storage, microphone, and background location.",
      "Keep an encrypted offline backup of critical documents in PDF format.",
    ],
    sections: [
      {
        heading: "1. Curate Before You Back Up",
        body: "Backing up 40 GB of duplicate forwarded memes makes cloud storage expensive and slow to search. Use a dedicated local organizer like Tveezal Save to keep only the clips and statuses you genuinely value, and clear out transient cache folders weekly.",
      },
      {
        heading: "2. Audit App Permissions in 3 Taps",
        body: "Open your phone’s Permission Manager and check which apps have 'All Files Access' or background location enabled. If a simple calculator or flashlight app requests full storage access, uninstall it immediately and switch to a transparent, permission-minimal utility.",
      },
    ],
  },
];

export const SUPPORTERS_LIST: SupporterEntry[] = [
  {
    id: "sup-1",
    name: "Aarav Mehta",
    amountInr: 999,
  },
  {
    id: "sup-2",
    name: "Priya Nair",
    amountInr: 1500,
  },
  {
    id: "sup-3",
    name: "Rohit Sharma",
    amountInr: 799,
  },
  {
    id: "sup-4",
    name: "Sneha Patel",
    amountInr: 500,
  },
  {
    id: "sup-5",
    name: "Siddharth Verma",
    amountInr: 499,
  },
  {
    id: "sup-6",
    name: "Ananya Iyer",
    amountInr: 299,
  },
];

export const OUR_GOALS_AND_PRINCIPLES = [
  {
    index: "01",
    title: "Multi-Domain Digital Utility Under One Trusted Emblem",
    description:
      "Tveezal is not restricted to a single niche. We operate as an independent parent brand and digital venture studio—building mobile apps, online web tools, Telegram automation bots, casual games, and practical digital books under one high-trust standard.",
  },
  {
    index: "02",
    title: "Speed, Clarity & Zero Intrusive Clutter",
    description:
      "Every Tveezal product is engineered to open instantaneously, work reliably on both entry-level smartphones and high-end desktops, and stay free from deceptive pop-ups or bloated background trackers.",
  },
  {
    index: "03",
    title: "Local-First Privacy & User Ownership",
    description:
      "Whether you are organizing statuses in Tveezal Save, merging PDFs in your browser, or reading a Tveezal Press e-book, your files belong to you. We prioritize on-device processing and DRM-free formats.",
  },
  {
    index: "04",
    title: "Community-Backed Independence",
    description:
      "Instead of selling user data or cluttering our interfaces with aggressive ad networks, Tveezal grows through direct e-book sales and voluntary contributions from our community on the Tveezal Support Hub.",
  },
];
