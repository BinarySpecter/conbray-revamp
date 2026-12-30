export const SITE = {
  name: "Conbray",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://conbray.com",
  title: "Conbray — Creators × Brands | Influencer Marketing Agency, India",
  description:
    "Conbray pairs India's most trusted creators with brands built to move, and runs the campaign end to end. 50+ brands. Six verticals. No layers.",
  email: "connect@conbray-net.com",
  phoneDisplay: "+91 74280 64683",
  phoneHref: "tel:+917428064683",
  creatorFormUrl:
    "https://docs.google.com/forms/d/e/1FAIpQLSfq8HsYBpY2YUfk9p4xqU7b6ypQ9HCW9Mvg6YhTkLIdfWzJKw/viewform?usp=header",
} as const;

export const TESTIMONIAL = {
  video: "/videos/hyugalife-testimonial.mp4",
  poster: "/images/testimonials/hyugalife-testimonial-poster.jpg",
  duration: "0:55",
} as const;

export type NavLink = { label: string; href: string };

export const NAV_LINKS: NavLink[] = [
  { label: "Work", href: "/#work" },
  { label: "Services", href: "/#services" },
  { label: "Verticals", href: "/#verticals" },
  { label: "Creators", href: "/#creators" },
];

export const BUDGETS = [
  "Under ₹1 Lakh",
  "₹1L – ₹5L",
  "₹5L – ₹20L",
  "₹20L+",
] as const;

export const CATEGORIES = [
  "Fitness & Nutrition",
  "Lifestyle",
  "Beauty",
  "D2C",
  "Finance",
  "Consumer Tech",
  "Something else",
] as const;

export type CaseStudy = {
  slug: string;
  brand: string;
  logo: string;
  logoAlt: string;
  category: string;
  shortCategory: string;
  title: string;
  cardSummary: string;
  summary: string;
  accent: string;
  accentName: "signal" | "green" | "blue" | "yellow";
  image: string;
  imageAlt: string;
  imagePosition?: string;
  metrics: { value: string; label: string }[];
  facts: { label: string; value: string }[];
  brief: string;
  approach: string[];
  proof: string;
  note?: string;
  featured?: boolean;
};

export const CASES: CaseStudy[] = [
  {
    slug: "hyugalife",
    brand: "HyugaLife",
    logo: "/images/clients/hyugalife.png",
    logoAlt: "HyugaLife logo",
    category: "Creator Program · Wellness",
    shortCategory: "Creator Program",
    title: "A creator program built from scratch. Then scaled past 100.",
    cardSummary:
      "We built HyugaLife's creator program from the ground up, sourcing, vetting and managing a roster of 100+ creators across an ongoing six-month partnership.",
    summary:
      "From first shortlist to a 100+ creator roster, we built and ran HyugaLife's creator program end to end.",
    accent: "#F47B20",
    accentName: "signal",
    image: "/images/reels/hardik-hyugalife.jpg",
    imageAlt:
      "Creator Hardik Arora speaking to camera at home, still from a HyugaLife Instagram reel.",
    imagePosition: "50% 25%",
    metrics: [
      { value: "100+", label: "Creators managed" },
      { value: "6 mo", label: "Ongoing partnership" },
      { value: "Referral", label: "Referred us to another brand" },
    ],
    facts: [
      { label: "Partnership", value: "Ongoing six-month engagement" },
      { label: "Scope", value: "Sourcing, vetting, management" },
      { label: "Category", value: "Wellness" },
    ],
    brief:
      "HyugaLife's creator program was built from the ground up. That meant sourcing creators, vetting every name before it joined the roster, and managing the program as it grew to 100+ creators over an ongoing six-month partnership.",
    approach: [
      "Sourced and vetted creators against the brand, not a generic follower count.",
      "Built and managed a roster that grew to 100+ creators.",
      "Ran the program end to end across an ongoing six-month partnership.",
    ],
    proof:
      "The partnership is ongoing, the roster grew to 100+ creators, and the HyugaLife team referred us to another brand.",
    note: "Hear it straight from the HyugaLife team in the client testimonial below.",
    featured: true,
  },
  {
    slug: "mosaic-wellness",
    brand: "Mosaic Wellness",
    logo: "/images/clients/mosaic-wellness.jpg",
    logoAlt: "Mosaic Wellness logo",
    category: "GLP-1 Campaign · Multi-creator",
    shortCategory: "Influencer Campaign",
    title: "Credibility first: a multi-creator GLP-1 campaign.",
    cardSummary:
      "A multi-creator campaign for Mosaic Wellness's GLP-1 weight-loss line, where creator credibility and careful messaging matter more than reach alone.",
    summary:
      "A multi-creator campaign for Mosaic Wellness's GLP-1 weight-loss line, built around credible voices and careful messaging.",
    accent: "#0F7A5A",
    accentName: "green",
    image: "/images/site/wellness-1.jpg",
    imageAlt: "Woman in a floral saree holding a mug in a studio portrait.",
    imagePosition: "50% 35%",
    metrics: [
      { value: "GLP-1", label: "Weight-loss category" },
      { value: "Multi-creator", label: "Campaign format" },
      { value: "Credibility", label: "The brief behind the reach" },
    ],
    facts: [
      { label: "Format", value: "Multi-creator campaign" },
      { label: "Category", value: "Health & wellness" },
      { label: "Product line", value: "GLP-1 weight loss" },
    ],
    brief:
      "Mosaic Wellness needed a multi-creator campaign for its GLP-1 weight-loss line, in a category where creator credibility and careful messaging matter more than reach alone.",
    approach: [
      "Matched the campaign to creators with real authority in the health and wellness space.",
      "Kept the messaging careful and credible across a multi-creator roster.",
      "Ran the campaign across creators rather than betting everything on one voice.",
    ],
    proof:
      "A multi-creator campaign built for a category that punishes loose messaging and rewards trust. The work is shown here through creator posts from the campaign.",
  },
  {
    slug: "flipkart",
    brand: "Flipkart",
    logo: "/images/clients/flipkart.jpg",
    logoAlt: "Flipkart logo",
    category: "Live Commerce · Long-term Partnership",
    shortCategory: "Live Commerce",
    title: "Still hands-on. Flipkart's live-commerce build.",
    cardSummary:
      "An ongoing, long-term partnership helping Flipkart build out its live-commerce program. We're still hands-on today.",
    summary:
      "An ongoing, long-term partnership helping Flipkart build its live-commerce program. We are still hands-on today.",
    accent: "#2452D9",
    accentName: "blue",
    image: "/images/site/collab-2.jpg",
    imageAlt: "A phone mounted on a tripod recording a video.",
    imagePosition: "50% 50%",
    metrics: [
      { value: "Live", label: "Commerce program" },
      { value: "Ongoing", label: "Still hands-on today" },
      { value: "Long-term", label: "Partnership, not a one-off" },
    ],
    facts: [
      { label: "Partnership", value: "Ongoing and long-term" },
      { label: "Scope", value: "Live-commerce program build-out" },
      { label: "Status", value: "Still hands-on today" },
    ],
    brief:
      "Flipkart partnered with Conbray to help build out its live-commerce program. The collaboration has been ongoing and long-term, and we are still hands-on today.",
    approach: [
      "Partnered with Flipkart on an ongoing, long-term basis.",
      "Helped build out its live-commerce program.",
      "Stayed hands-on, and still are today.",
    ],
    proof:
      "The collaboration is ongoing and long-term, and we are still hands-on today.",
  },
  {
    slug: "muscleblaze",
    brand: "MuscleBlaze",
    logo: "/images/clients/muscleblaze.png",
    logoAlt: "MuscleBlaze logo",
    category: "Micro-Creator Campaign · Fitness",
    shortCategory: "Micro-Creators",
    title: "15+ fitness micro-creators, matched to the brief.",
    cardSummary:
      "We contributed to a MuscleBlaze campaign via a partner agency, running outreach and execution across a roster of 15+ micro-creators in the fitness space.",
    summary:
      "Outreach and execution across 15+ fitness micro-creators, delivered as part of a MuscleBlaze campaign via a partner agency.",
    accent: "#F2B800",
    accentName: "yellow",
    image: "/images/site/muscleblaze-fitness.jpg",
    imageAlt: "Athlete training with a cable machine in a gym.",
    imagePosition: "50% 35%",
    metrics: [
      { value: "15+", label: "Micro-creators" },
      { value: "Fitness", label: "Category focus" },
      { value: "Partner", label: "Agency collaboration" },
    ],
    facts: [
      { label: "Scope", value: "Outreach and execution" },
      { label: "Roster", value: "15+ micro-creators" },
      { label: "Category", value: "Fitness" },
    ],
    brief:
      "MuscleBlaze ran a campaign in the fitness space through a partner agency. Conbray contributed to the campaign, running outreach and execution across a roster of 15+ micro-creators.",
    approach: [
      "Ran outreach across a roster of 15+ fitness micro-creators.",
      "Ran execution for the campaign.",
      "Delivered the work via a partner agency.",
    ],
    proof:
      "15+ micro-creators activated in the fitness category, with outreach and execution run on our side.",
    note: "Delivered via a partner agency.",
  },
];

export const getCase = (slug: string) => CASES.find((item) => item.slug === slug);

export const BRANDS_MIX = [
  "HealthKart",
  "Alpino",
  "Pintola",
  "Rareism",
  "Bear House",
  "Purple",
  "Brillare",
] as const;

export const SERVICES = [
  {
    number: "01",
    title: "Creator sourcing & matching",
    summary:
      "We shortlist creators against your brief, not a generic follower count.",
    body: "Audience fit, content quality and past brand performance all factor in before a name reaches you.",
    bullets: [
      "Audience fit, content quality, past brand performance",
      "A curated shortlist with a rationale for every pick",
      "Vetted creators, never a directory dump",
    ],
    tag: "Influencer campaigns",
  },
  {
    number: "02",
    title: "Campaign management",
    summary:
      "Briefing, negotiation, approvals, schedules and usage rights, handled.",
    body: "You review outputs instead of chasing creators. We run the campaign from brief to go-live.",
    bullets: [
      "Creator briefing and negotiation",
      "Content approvals and posting schedules",
      "Usage rights sorted before go-live",
    ],
    tag: "Execution",
  },
  {
    number: "03",
    title: "Performance tracking",
    summary:
      "Reach, engagement and content performance, rolled into one clear report.",
    body: "A post-campaign report you can take straight into your next budget conversation.",
    bullets: [
      "Reach, engagement and content performance",
      "One clear post-campaign report",
      "Numbers framed for your next budget conversation",
    ],
    tag: "Reporting",
  },
  {
    number: "04",
    title: "Ambassador programs",
    summary:
      "A consistent brand face over months, not a one-off post.",
    body: "For brands that want an ongoing relationship with creators instead of a single spike in attention.",
    bullets: [
      "Long-term creator partnerships",
      "Ongoing sourcing, management and execution",
      "Built for consistency, not a one-off spike",
    ],
    tag: "Long-term",
  },
] as const;

export const PRINCIPLES = [
  {
    number: "01",
    headline: "Vetted, not just listed.",
    body: "Every creator in our network is screened for audience quality and content fit before a brand ever sees a name. You get a shortlist worth reading, not a spreadsheet to wade through.",
    stamp: "Quality over volume",
  },
  {
    number: "02",
    headline: "No layers. No telephone game.",
    body: "Most agencies buffer you from the actual work. We don't. Your brief goes straight to whoever is running the campaign, so nothing gets lost in a chain of account managers.",
    stamp: "Direct to execution",
  },
  {
    number: "03",
    headline: "Six verticals. Not all of them.",
    body: "Fitness, beauty, lifestyle, D2C, finance and consumer tech. We know these spaces well enough to find the right voices, and to push back on a bad brief.",
    stamp: "Deep, not wide",
  },
] as const;

export type Vertical = {
  slug: string;
  name: string;
  shortName: string;
  line: string;
  image: string;
  alt: string;
  position?: string;
};

export const VERTICALS: Vertical[] = [
  {
    slug: "fitness",
    name: "Fitness & Nutrition",
    shortName: "Fitness",
    line: "Trainers, athletes and nutrition creators whose audiences act on a recommendation.",
    image: "/images/site/vertical-fitness.jpg",
    alt: "Athlete doing a preacher curl on a red bench in a gym.",
    position: "50% 25%",
  },
  {
    slug: "beauty",
    name: "Beauty",
    shortName: "Beauty",
    line: "From skincare routines to full glam, creators with real credibility in the category.",
    image: "/images/site/beauty-1.jpg",
    alt: "Beauty creator smiling while holding a lip liner, compact mirror on her lap.",
    position: "50% 25%",
  },
  {
    slug: "lifestyle",
    name: "Lifestyle",
    shortName: "Lifestyle",
    line: "Everyday-life creators whose feed doubles as a product discovery channel.",
    image: "/images/site/vertical-lifestyle.jpg",
    alt: "Stylish man in a turban, sunglasses and navy floral blazer against a yellow Jaipur wall.",
    position: "50% 45%",
  },
  {
    slug: "d2c",
    name: "D2C",
    shortName: "D2C",
    line: "Creators experienced at turning a single product drop into a launch moment.",
    image: "/images/site/d2c-1.jpg",
    alt: "Shopper in a magenta salwar kameez carrying a white bag through a sunlit market.",
    position: "50% 30%",
  },
  {
    slug: "finance",
    name: "Finance",
    shortName: "Finance",
    line: "Finance and fintech explainers who make a product feature sound like useful advice.",
    image: "/images/site/finance-1.jpg",
    alt: "Finance professional in a cream tweed blazer, arms crossed.",
    position: "50% 25%",
  },
  {
    slug: "consumer-tech",
    name: "Consumer Tech",
    shortName: "Consumer Tech",
    line: "Reviewers and unboxers whose opinion audiences wait for before they buy.",
    image: "/images/site/vertical-tech.jpg",
    alt: "Smiling tech creator holding a camera against a terracotta backdrop.",
    position: "50% 10%",
  },
];

export const PROCESS = [
  {
    number: "01",
    title: "Brief",
    body: "We get clear on goals, budget and category before a single creator name comes up.",
  },
  {
    number: "02",
    title: "Shortlist",
    body: "You get a curated set of creators matched to the brief, with a rationale for each pick.",
  },
  {
    number: "03",
    title: "Execute",
    body: "We manage negotiation, briefing, content approvals and posting from our side.",
  },
  {
    number: "04",
    title: "Report",
    body: "A clear performance report lands after go-live: reach, engagement and what to do next.",
  },
] as const;

export type Reel = {
  handle: string;
  title: string;
  caption: string;
  image: string;
  video: string;
  url: string;
  alt: string;
  brand: string;
};

export const REELS: Reel[] = [
  {
    handle: "@rachna.bijlani",
    title: "Rachana Bijlani × MuscleBlaze",
    caption: "Protein oats for a schedule that never sits still.",
    image: "/images/reels/rachana-muscleblaze.jpg",
    video: "/videos/reels/rachana-muscleblaze.mp4",
    url: "https://www.instagram.com/reel/Daw4UEapNFK/",
    alt: "Creator rachna.bijlani holding a MuscleBlaze protein oats cup, still from an Instagram reel.",
    brand: "MuscleBlaze",
  },
  {
    handle: "@hardik.aroraa",
    title: "Hardik Arora × HyugaLife",
    caption: "For every gym bro: 10% off HyugaLife with code HARDIK10.",
    image: "/images/reels/hardik-hyugalife.jpg",
    video: "/videos/reels/hardik-hyugalife.mp4",
    url: "https://www.instagram.com/reel/Dd32RKdyREJ/",
    alt: "Creator hardik.aroraa speaking to camera at home, still from a HyugaLife Instagram reel.",
    brand: "HyugaLife",
  },
  {
    handle: "@dr.abhi.nextgenmd",
    title: "Dr. Abhinav Garg × GLP-1",
    caption: "Top GLP-1 questions on Reddit, answered by Dr. Abhinav Garg.",
    image: "/images/reels/dr-abhinav-glp1.jpg",
    video: "/videos/reels/dr-abhinav-glp1.mp4",
    url: "https://www.instagram.com/reel/DZKCQaqJqJb/",
    alt: "Dr. Abhinav Garg in a white coat explaining GLP-1 questions, still from an Instagram reel.",
    brand: "Health explainer",
  },
  {
    handle: "@vashu_jain_",
    title: "Vashu Jain × HyugaLife",
    caption: "App that brings health to life. A HyugaLife app reel from the gym floor.",
    image: "/images/reels/vashu-hyugalife.jpg",
    video: "/videos/reels/vashu-hyugalife.mp4",
    url: "https://www.instagram.com/reel/Dbvvk-XCyKx/",
    alt: "Fitness creator vashu_jain_ on the gym floor, still from a HyugaLife Instagram reel.",
    brand: "HyugaLife",
  },
  {
    handle: "@luckyflexx",
    title: "Lucky Flexx × HK Vitals",
    caption: "Recovery is the routine: magnesium glycinate.",
    image: "/images/reels/luckyflexx-recovery.jpg",
    video: "/videos/reels/luckyflexx-recovery.mp4",
    url: "https://www.instagram.com/reel/DUVphIrDFtP/",
    alt: "Creator luckyflexx holding a supplement capsule, still from an HK Vitals Instagram reel.",
    brand: "HK Vitals",
  },
];

export type HeroMatch = {
  creator: string;
  handle: string;
  brand: string;
  category: string;
  line: string;
  image: string;
  video: string;
  url: string;
  alt: string;
  position?: string;
};

export const HERO_MATCHES: HeroMatch[] = [
  {
    creator: "Rachana Bijlani",
    handle: "@rachna.bijlani",
    brand: "MuscleBlaze",
    category: "Fitness",
    line: "My schedule is unpredictable, but my meals don't have to be.",
    image: "/images/reels/rachana-muscleblaze.jpg",
    video: "/videos/reels/rachana-muscleblaze.mp4",
    url: "https://www.instagram.com/reel/Daw4UEapNFK/",
    alt: "Rachana Bijlani holding a MuscleBlaze cup in a creator reel.",
    position: "50% 30%",
  },
  {
    creator: "Vashu Jain",
    handle: "@vashu_jain_",
    brand: "HyugaLife",
    category: "Wellness",
    line: "App that brings health to life.",
    image: "/images/reels/vashu-hyugalife.jpg",
    video: "/videos/reels/vashu-hyugalife.mp4",
    url: "https://www.instagram.com/reel/Dbvvk-XCyKx/",
    alt: "Vashu Jain standing in a gym in a HyugaLife creator reel.",
    position: "50% 25%",
  },
  {
    creator: "Hardik Arora",
    handle: "@hardik.aroraa",
    brand: "HyugaLife",
    category: "Wellness",
    line: "Use HARDIK10 on @thehyugalife to get extra 10% off.",
    image: "/images/reels/hardik-hyugalife.jpg",
    video: "/videos/reels/hardik-hyugalife.mp4",
    url: "https://www.instagram.com/reel/Dd32RKdyREJ/",
    alt: "Hardik Arora sitting at home in a HyugaLife creator reel.",
    position: "50% 25%",
  },
  {
    creator: "Lucky Flexx",
    handle: "@luckyflexx",
    brand: "HK Vitals",
    category: "Recovery",
    line: "Best supplement for recovery.",
    image: "/images/reels/luckyflexx-recovery.jpg",
    video: "/videos/reels/luckyflexx-recovery.mp4",
    url: "https://www.instagram.com/reel/DUVphIrDFtP/",
    alt: "Creator luckyflexx holding a supplement capsule, still from an HK Vitals Instagram reel.",
    position: "50% 25%",
  },
];
