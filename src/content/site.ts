// Every string, link, list, snippet and media item on the site lives here.

export type Marker = "yellow" | "mint" | "orange" | "blue" | "pink" | "coral";

export type Link = { label: string; href: string };

/** Logos shown in the hover pop, keyed by tag name. */
export const techLogos: Record<string, string> = {
  Rust: "/tech/rust.png",
  Anchor: "/tech/anchor.png",
  TypeScript: "/tech/typescript.png",
  Solana: "/tech/solana.png",
  React: "/tech/react.png",
  "Next.js": "/tech/next.png",
  "Node.js": "/tech/node.png",
  Bun: "/tech/bun.png",
  WebRTC: "/tech/webrtc.png",
  SQL: "/tech/sql.png",
};

/* ---------- Media (spec §7.5) ---------- */

type MediaBase = {
  id: string;
  src: string;
  width: number;
  height: number;
  caption: string;
  alt: string;
};

export type Media = MediaBase &
  ({ type: "image" } | { type: "video"; poster: string });

/** Position of one photo in a pile (spec §7.7). */
export type PilePlacement = {
  w: number;
  sx: number;
  sy: number;
  sr: number;
  x: number;
  y: number;
  r: number;
  tape: Marker;
  label?: string;
  /** Portrait clips are cropped to 16:9 inside the pile. */
  cropWide?: boolean;
};

export type PileItem = Media & { pile: PilePlacement };

const vfx: PileItem[] = [
  {
    id: "lokt",
    type: "video",
    src: "/media/vfx/lokt.mp4",
    poster: "/media/vfx/lokt-poster.jpg",
    width: 720,
    height: 720,
    caption: "LOKT — wear it, track it",
    alt: "LOKT product animation: a purple wearable crypto device spinning in 3D",
    pile: { w: 170, sx: -5, sy: 2, sr: -4, x: -108, y: 16, r: -14, tape: "yellow", label: "LOKT ▶" },
  },
  {
    id: "lokt-lavender",
    type: "image",
    src: "/media/vfx/lokt-lavender.jpg",
    width: 720,
    height: 720,
    caption: "LOKT render · lavender",
    alt: "3D render of the LOKT device in lavender",
    pile: { w: 145, sx: 10, sy: -4, sr: 5, x: -54, y: 4, r: -7, tape: "pink" },
  },
  {
    id: "lokt-graphite",
    type: "image",
    src: "/media/vfx/lokt-graphite.jpg",
    width: 400,
    height: 400,
    caption: "LOKT render · graphite",
    alt: "3D render of the LOKT device in graphite",
    pile: { w: 130, sx: -12, sy: 10, sr: -7, x: 0, y: -8, r: 0, tape: "mint" },
  },
  {
    id: "perfume-chrome",
    type: "image",
    src: "/media/vfx/perfume-chrome.jpg",
    width: 480,
    height: 270,
    caption: "Perfume bottle · chrome cap",
    alt: "3D render of a dark glass perfume bottle with a chrome cap",
    pile: { w: 185, sx: 12, sy: 40, sr: 6, x: 54, y: 4, r: 7, tape: "blue" },
  },
  {
    id: "perfume-black",
    type: "image",
    src: "/media/vfx/perfume-black.jpg",
    width: 480,
    height: 270,
    caption: "Perfume bottle · black cap",
    alt: "3D render of the perfume bottle with a black cap",
    pile: { w: 185, sx: 0, sy: 32, sr: -2, x: 108, y: 16, r: 14, tape: "orange", label: "lookdev" },
  },
];

const memecoin: PileItem[] = [
  {
    id: "wallet",
    type: "image",
    src: "/media/memecoin/wallet.jpg",
    width: 1084,
    height: 692,
    caption: "Wallet · +205.98%",
    alt: "Wallet balance of $657.21, up $442.42 (+205.98%)",
    pile: { w: 210, sx: -8, sy: 4, sr: -5, x: -84, y: 4, r: -9, tape: "yellow" },
  },
  {
    id: "pnl-chart",
    type: "image",
    src: "/media/memecoin/pnl-chart.jpg",
    width: 945,
    height: 306,
    caption: "Realized PnL",
    alt: "Realized PnL chart for SOL trades over time",
    pile: { w: 235, sx: 10, sy: 56, sr: 4, x: 0, y: -8, r: 0, tape: "blue" },
  },
  {
    id: "pnl-list",
    type: "image",
    src: "/media/memecoin/pnl-list.jpg",
    width: 267,
    height: 369,
    caption: "Top trades by PnL",
    alt: "Top trades by PnL, best +$151.4 (+167.8%)",
    pile: { w: 115, sx: 2, sy: 0, sr: -2, x: 84, y: 4, r: 9, tape: "pink" },
  },
];

const concert: PileItem[] = [
  {
    id: "circus-maximus",
    type: "image",
    src: "/media/concert/circus-maximus.jpg",
    width: 960,
    height: 540,
    caption: "Circus Maximus",
    alt: "Crowd filming the Circus Maximus screen in red light",
    pile: { w: 210, sx: -10, sy: 6, sr: -5, x: -84, y: 4, r: -9, tape: "yellow" },
  },
  {
    id: "big-screen",
    type: "image",
    src: "/media/concert/big-screen.jpg",
    width: 960,
    height: 540,
    caption: "Travis Scott on the big screen",
    alt: "Travis Scott on the big screen in blue light above the crowd",
    pile: { w: 210, sx: 12, sy: -2, sr: 4, x: 0, y: -8, r: 0, tape: "blue" },
  },
  {
    id: "crowd-clip",
    type: "video",
    src: "/media/concert/crowd-clip.mp4",
    poster: "/media/concert/crowd-clip-poster.jpg",
    width: 720,
    height: 1280,
    caption: "Live from the crowd",
    alt: "Clip from the Travis Scott show: the stage in smoke and lights",
    pile: { w: 210, sx: 0, sy: 14, sr: -1.5, x: 84, y: 4, r: 9, tape: "orange", label: "live ▶", cropWide: true },
  },
];

const winners: Media = {
  id: "winners",
  type: "image",
  src: "/images/winners-marked.jpg",
  width: 990,
  height: 466,
  caption: "Solana Fall School · winners",
  alt: "Solana Fall School winners announcement, with Fundra (Dweet Parikh) circled",
};

/** Lightbox groups. The key order within a group is the browsing order. */
export const mediaGroups = {
  vfx: { label: "VFX", items: vfx },
  memecoin: { label: "Memecoin", items: memecoin },
  concert: { label: "Travis Scott", items: concert },
  fallSchool: { label: "Fall School", items: [winners] },
};

export type MediaGroupKey = keyof typeof mediaGroups;

/* ---------- Code banner snippets (spec §7.2) ---------- */

export const snippets: { file: string; code: string }[] = [
  {
    file: "ownership.rs",
    code: `fn main() {
    let love = "Solana";
    let me = love; // moved
    println!("I don't own anything anymore.");
}`,
  },
  {
    file: "debugging.rs",
    code: `fn main() {
    loop { code(); debug();
        panic!("Why is this not working?"); }
}`,
  },
  {
    file: "solana_dev.rs",
    code: `fn main() {
    let (balance, bugs) = (0, u64::MAX);
    println!("{bugs} bugs, {balance} SOL");
}`,
  },
  {
    file: "main.rs",
    code: `fn main() {
    let career = "Solana Developer";
    loop { learn(); build(); ship(); debug(); }
}`,
  },
  {
    file: "chaos.rs",
    code: `fn main() { match my_life() {
    Ok(_) => println!("Shipped!"),
    Err(_) => panic!("Works on my machine"),
} }`,
  },
  {
    file: "balance.rs",
    code: `fn main() {
    let mut balance = 0;
    while balance == 0 { build_on_solana(); }
}`,
  },
];

/* ---------- Emoji used by the sticker gun and confetti ---------- */

export const emojiPath = (name: string) => `/emoji/${name}.png`;

/** The 23 sticker emoji (everything except the two moons). */
export const stickerEmoji = [
  "technologist", "nerd", "goat", "fire", "pizza", "beer", "laptop", "moneywings",
  "moneybag", "medal", "runner", "anger", "skull", "devil", "rickshaw", "lifter",
  "moneymouth", "slot", "guitar", "ticket", "motorcycle", "lotus", "racecar",
];

export const confettiEmoji = ["medal", "fire", "moneywings"];

/* ---------- Margin decorations (spec §8) ---------- */

export type Side = "left" | "right";

/** `offset` is the gap in px between the decoration and the sheet edge. */
export type Placement = { side: Side; offset: number; top: number; size: number; rot: number };

export type EmojiSection =
  | "hero"
  | "bio"
  | "projects"
  | "experience"
  | "education"
  | "offTheClock"
  | "footer";

const emoji = (
  name: string,
  side: Side,
  offset: number,
  top: number,
  size: number,
  rot: number,
) => ({ name, side, offset, top, size, rot });

export const emojiPlacements: Record<EmojiSection, (Placement & { name: string })[]> = {
  hero: [
    emoji("technologist", "left", 72, 20, 74, -8),
    emoji("nerd", "left", 175, 210, 58, 10),
    // The goat's position is final
    emoji("goat", "right", 150, -6, 68, 6),
  ],
  bio: [
    emoji("fire", "left", 82, 250, 56, -6),
    emoji("pizza", "right", 74, 30, 66, 12),
    emoji("beer", "right", 172, 230, 62, -9),
  ],
  projects: [
    emoji("laptop", "left", 84, 40, 72, -5),
    emoji("moneywings", "left", 172, 230, 66, 9),
    emoji("moneybag", "left", 76, 420, 64, -11),
  ],
  experience: [
    emoji("medal", "left", 92, 60, 68, 7),
    emoji("runner", "left", 172, 340, 66, -4),
    emoji("anger", "right", 84, 110, 52, 14),
    emoji("skull", "right", 172, 300, 58, -10),
    emoji("devil", "right", 92, 500, 58, 8),
  ],
  education: [
    emoji("lifter", "left", 142, -4, 68, 5),
    emoji("rickshaw", "right", 92, 6, 74, -6),
  ],
  offTheClock: [
    emoji("moneymouth", "left", 152, 24, 60, -7),
    emoji("slot", "left", 96, 560, 68, 6),
    emoji("guitar", "right", 80, 34, 76, -14),
    emoji("ticket", "right", 170, 260, 72, 8),
    emoji("motorcycle", "right", 74, 470, 74, -5),
  ],
  footer: [emoji("lotus", "left", 110, 30, 72, 4), emoji("racecar", "right", 88, 56, 78, -6)],
};

const logo = (
  name: string,
  side: Side,
  offset: number,
  top: number,
  size: number,
  rot: number,
  tape: Marker,
) => ({ name, src: `/tech/${name}.png`, side, offset, top, size, rot, tape });

export const stackLogos = [
  logo("rust", "left", 150, 36, 62, -8, "yellow"),
  logo("anchor", "left", 48, 118, 54, 6, "blue"),
  logo("typescript", "left", 128, 212, 50, -4, "pink"),
  logo("bun", "left", 40, 282, 58, 9, "mint"),
  logo("sql", "left", 150, 350, 66, -3, "orange"),
  logo("solana", "right", 56, 24, 50, 7, "pink"),
  logo("react", "right", 150, 96, 58, -6, "yellow"),
  logo("next", "right", 42, 186, 54, -10, "mint"),
  logo("node", "right", 136, 262, 66, 5, "blue"),
  logo("webrtc", "right", 54, 340, 50, -7, "orange"),
];

export const marginNotes = {
  intro: ["← that's me,", "rust brain, TS hands"],
  honest: ["the honest", "version →"],
  stickerHint: ["psst… click the empty", "paper for stickers"],
  projects: ["code's open,", "go poke around"],
  sideQuest: { lead: "side questing:", word: "MAX" },
};

/* ---------- Page content ---------- */

const github = "https://github.com/dweetparikh";
const email = "dweet.parikh16@gmail.com";
/** TODO: replace with the real repository URL for each project. */
const repoPlaceholder = github;

/** Vercel sets the second variable at build time; set the first for a custom domain. */
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export type Project = {
  name: string;
  logo: {
    src: string;
    variant: "icon" | "onBlack";
    width: number;
    height: number;
    /** Leave out to treat the logo as decorative. */
    alt?: string;
  } | null;
  badge: { text: string; color: "orange" | "mint" } | null;
  description: string;
  tags: string[];
  demo: string | null;
  code: string;
  /** Leave out when there is no live site; the link is then not shown. */
  live?: string;
};

const projectList: Project[] = [
  {
    name: "Baska",
    logo: { src: "/logos/baska.png", variant: "icon", width: 512, height: 512 },
    badge: { text: "HACKATHON", color: "orange" },
    description:
      "Tokenized-stock mutual funds for everyday investors who know SIPs and FDs but not crypto.",
    tags: ["Rust", "Anchor", "Solana", "TypeScript", "Next.js"],
    demo: "https://www.youtube.com/watch?v=7YmxOpETxBA&t=13s",
    code: "https://github.com/DweetParikh/Baska",
    live: "https://baskaonchain.vercel.app",
  },
  {
    name: "Fundra",
    logo: { src: "/logos/fundra.jpg", variant: "onBlack", width: 284, height: 299 },
    badge: { text: "WINNER", color: "mint" },
    description:
      "Milestone-gated crowdfunding in any SPL token. PDA-held vault, weighted votes per tranche, refunds anyone can trigger, Metaplex Core receipts.",
    tags: ["Rust", "Anchor", "Metaplex Core", "React"],
    demo: "https://x.com/DweetParikh/status/2112207826697515373",
    code: "https://github.com/DweetParikh/Fundra",
    live: "https://fundraonchain.vercel.app/",
  },
  {
    name: "BundleFi",
    logo: {
      src: "/logos/bundlefi.png",
      variant: "icon",
      width: 1024,
      height: 1024,
      alt: "BundleFi logo",
    },
    badge: null,
    description:
      "On-chain mutual funds: baskets of tokenized stocks, share tokens at NAV, in-kind redemption and a keeper bot for prices and rebalancing.",
    tags: ["Anchor", "TypeScript", "Next.js"],
    demo: null,
    code: "https://github.com/DweetParikh/BundleFi",
    live: "https://bundlefi.vercel.app",
  },
];

export const site = {
  meta: {
    title: "Dweet Parikh",
    description:
      "Solana developer writing Rust, Anchor and TypeScript. Top 5 and Demo Day winner at Solana Fall School 2026 with Fundra.",
    url: siteUrl,
    twitterCreator: "@DweetParikh",
    ogHighlight: "Top 5 · Solana Fall School 2026",
  },
  skipLink: "Skip to content",
  themeColor: {
    light: "#F5F4EF",
    dark: "#0F0F0D",
  },
  themeToggle: {
    toDark: "Switch to dark mode",
    toLight: "Switch to light mode",
    lightIcon: "/emoji/fullmoon.png",
    darkIcon: "/emoji/newmoon.png",
  },
  email,
  newTabHint: "(opens in new tab)",

  nav: {
    logoText: "DP",
    homeLabel: "Dweet Parikh, home",
    links: [
      { label: "Projects", href: "#projects" },
      { label: "Stack", href: "#stack" },
      { label: "Experience", href: "#experience" },
      { label: "Education", href: "#education" },
    ] satisfies Link[],
    github: { label: "GitHub ↗", href: github } satisfies Link,
  },

  measure: "860",

  proofCard: {
    media: winners,
    caption: "Solana Fall School · winners",
    hint: "that's me! ↑ · click to open",
  },

  logoLoop: {
    command: "cargo build",
    cursor: "▌",
    check: "✓",
    done: "Finished DP",
  },

  lightbox: {
    backdropLabel: "Close viewer",
    hint: "← → to browse · esc to close",
    previous: "Previous item",
    next: "Next item",
    close: "✕ close",
  },

  stickerGun: {
    label: "Slap a random emoji sticker onto the page margin",
    reset: (count: number) => `↺ peel off ${count} ${count === 1 ? "sticker" : "stickers"}`,
  },

  hero: {
    name: "Dweet Parikh",
    subtitle: "stacking code day by day",
    photo: { src: "/images/dweet.jpg", alt: "Dweet Parikh", size: 460 },
    codeDirectory: "src/",
    initialSnippet: "main.rs",
    codeDescription:
      "fn main() loops through learn, build, ship and debug: a rotating set of joke Rust snippets.",
    sticker: {
      lines: ["Fall School", "2026", "WINNER!"],
      label: "Fall School 2026 winner. Open the winners announcement",
    },
  },

  info: {
    skills: [
      { word: "Rust", logos: ["Rust"] },
      { word: "Anchor", logos: ["Anchor"] },
      { word: "TypeScript", logos: ["TypeScript"] },
      { word: "Full-stack", logos: ["React", "Next.js", "Node.js", "Bun", "SQL"] },
    ],
    location: "India · remote or on-site",
    socials: [
      { label: "X", href: "https://x.com/DweetParikh" },
      { label: "GitHub", href: github },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/dweetparikh/" },
    ] satisfies Link[],
  },

  bio: {
    file: "~/dweet/BIO.md",
    edited: "last edited: just now",
    heading: "Gm, I'm Dweet",
    first:
      "I'm a Solana developer who speaks fluent Rust, Anchor and TypeScript, and mostly polite English to the borrow checker. I spent fifteen  at 100xDevs building DEXs and crypto payment gateways, then seven weeks at Solana School discovering that every problem is a PDA if you squint hard enough.",
    second: {
      before: "I came out ",
      highlight: "Top 5",
      after:
        " with Fundra, a crowdfunding app that locks your money in escrow until the backers vote — trust issues, but make it on-chain. It got a live demo on the Solana Developers X account, which I'm choosing to count as being on TV.",
    },
    third:
<<<<<<< HEAD
      "Now I'm looking for a role writing programs, not tutorials , as long as there's a terminal. Will debug for chai; will write tests for better chai.",
=======
      "Now I'm looking for a role writing programs, not tutorials, as long as there's a terminal. Will debug for pizza; will write tests for better pizza + redbull.",
>>>>>>> 64b62b7e1fbd0722980edf39bd60f2849e1085ac
  },

  projects: {
    heading: "Projects",
    demoLabel: "▶ watch demo",
    liveLabel: "live ↗",
    liveAriaLabel: (name: string) => `Open the live ${name} site (opens in new tab)`,
    codeLabel: "code ↗",
    items: projectList,
  },

  stack: {
    heading: "Stack",
    subheading: "on-chain + full-stack",
    rows: [
      { label: "On-chain", chips: ["Rust", "Anchor", "Pinocchio", "Token-2022", "Transfer Hooks"] },
      { label: "Solana tooling", chips: ["Metaplex Core", "Codama", "Geyser", "LiteSVM"] },
      { label: "Frontend", chips: ["TypeScript", "React", "Next.js", "DOM", "Styling React apps"] },
      {
        label: "Backend",
        chips: ["Node.js", "Bun", "Cloudflare Workers", "HTTP servers", "WebSockets", "WebRTC"],
      },
      { label: "Databases", chips: ["SQL", "NoSQL", "ORMs"] },
    ],
  },

  experience: {
    heading: "Experience",
    entries: [
      {
        title: "Solana School · Fall Class",
        logo: "/logos/solana-developers.jpg",
        location: "Remote, India",
        meta: {
          role: "Fellow · ",
          highlight: "Top 5 & Demo Day winner",
          dates: "08.2026 – 10.2026",
        },
        summary: "Selected for a 7-week hands-on program on building and shipping on Solana.",
        bullets: [
          "Built a strong grasp of Solana architecture, PDAs and Anchor program development, including vault and escrow patterns.",
          "Worked with Token-2022, transfer hooks, native Rust, Pinocchio and compute-unit optimization for efficient programs.",
          "Explored Metaplex, Codama, IDLs, client generation and Geyser-based indexing with real-time data streams.",
        ],
        tags: ["Anchor", "Token-2022", "Pinocchio", "Metaplex", "Codama", "Geyser"],
      },
      {
        title: "100xDevs · Web3 Cohort",
        logo: "/logos/100xdevs.jpg",
        location: "Remote, India",
        meta: { role: "Fellow", highlight: null, dates: "08.2024 – 11.2025" },
        summary: null,
        bullets: [
          "Completed the 100xDevs Web3 Cohort with hands-on full-stack and blockchain development.",
          "Built real-time applications, crypto payment gateways and decentralized exchanges (DEXs).",
          "Sharpened Rust, smart contracts and token standards including ERC-20 and ERC-721.",
        ],
        tags: ["Rust", "Smart Contracts", "ERC-20", "ERC-721", "Node.js", "React"],
      },
    ],
  },

  education: {
    heading: "Education",
    title: "Bachelor of Computer Applications",
    location: "Mumbai, India",
    school: "Smt. P. D. Hinduja Trust's K.P.B. Hinduja College of Commerce (YCMOU)",
    dates: "2023 – 2026",
  },

  offTheClock: {
    heading: "Off the clock",
    aside: "the non-Rust parts of me",
    hint: "hover to fan out · click to open ↓",
    openPrefix: "Open",
    cards: [
      {
        kind: "photos" as const,
        title: "VFX & animation",
        marker: "blue" as const,
        copy: "Keyframes before code frames.",
        ticket: null,
        group: "vfx" as const,
        pileHeight: 270,
        pileLabel: "VFX and animation work. Hover or focus to fan the photos out.",
      },
      {
        kind: "photos" as const,
        title: "Memecoin trading",
        marker: "orange" as const,
        copy: "Receipts, not vibes. Read the contract first. Always.",
        ticket: null,
        group: "memecoin" as const,
        pileHeight: 250,
        pileLabel: "Memecoin trading receipts. Hover or focus to fan the photos out.",
      },
      {
        kind: "photos" as const,
        title: "Travis Scott · live",
        marker: "yellow" as const,
        copy: "Hip hop on loop ♪",
        /** TODO: replace [CITY] with the concert city. */
        ticket: "ADMIT ONE · CIRCUS MAXIMUS · 19.11.2025 · [MUMBAI]",
        group: "concert" as const,
        pileHeight: 210,
        pileLabel: "Travis Scott concert photos. Hover or focus to fan the photos out.",
      },
      {
        kind: "note" as const,
        title: "Video editing",
        marker: "pink" as const,
        rotate: 1.4,
        copy: "I cut my own demo videos.",
      },
      {
        kind: "note" as const,
        title: "Social media",
        marker: "mint" as const,
        rotate: -0.8,
        copy: "Ran marketing. Now I post the builds.",
      },
    ],
  },

  footer: {
    note: {
      before:
        "Looking for a role where I'm writing programs, please ",
      circled: "reach me",
      after: " if this page doesn't say enough",
    },
    runnerNote: "rest mode ↓",
    lotus: "/emoji/lotus.png",
    runner: "/emoji/runner.png",
  },
} as const;
