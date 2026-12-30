export const SITE = {
  name: "Conbray",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://conbray.com",
  title: "Conbray — Creators × Brands | Influencer Marketing Agency, India",
  description:
    "Conbray pairs brands with the right creators and runs campaigns end to end. 1,000+ vetted creators. 500+ creators gone live for HyugaLife. 50+ brands.",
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

export const NAV_LINKS = [
  { label: "Work", href: "/#work" },
  { label: "Services", href: "/#services" },
  { label: "Verticals", href: "/#verticals" },
  { label: "Creators", href: "/#creators" },
] as const;

export const SERVICE_LINES = ["Influencer campaigns", "Creator programmes", "Live commerce"] as const;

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
  clientMessage?: { text: string; meta: string };
  featured?: boolean;
};

export const CASES: CaseStudy[] = [
  {
    slug: "hyugalife",
    brand: "HyugaLife",
    logo: "/images/clients/hyugalife.png",
    logoAlt: "HyugaLife logo",
    category: "Creator Partnership · Wellness",
    shortCategory: "Creator Partnership",
    title: "A long-term creator partnership, built campaign by campaign.",
    cardSummary:
      "A long-term creator partnership built campaign by campaign: 500+ creators gone live, with creator sourcing, campaign execution and ongoing programme management.",
    summary:
      "A long-term creator partnership built campaign by campaign. 500+ creators gone live across 12+ months of sourcing, execution and ongoing programme management.",
    accent: "#F47B20",
    accentName: "signal",
    image: "/images/reels/hardik-hyugalife.jpg",
    imageAlt:
      "Creator Hardik Arora speaking to camera at home, still from a HyugaLife Instagram reel.",
    imagePosition: "50% 25%",
    metrics: [
      { value: "500+", label: "Creators gone live" },
      { value: "12+ mo", label: "Working together" },
      { value: "Referral", label: "Referred us to another brand" },
    ],
    facts: [
      { label: "Partnership", value: "12+ months and ongoing" },
      { label: "Scope", value: "Sourcing, campaign execution, programme management" },
      { label: "Category", value: "Wellness" },
    ],
    brief:
      "HyugaLife wanted a long-term creator partnership built campaign by campaign. That meant sourcing the right creators, executing each campaign, and managing the programme as it grew.",
    approach: [
      "Sourced creators campaign by campaign, including fresh outreach where the brief needed it.",
      "Executed campaigns end to end across the partnership.",
      "Managed the ongoing programme as 500+ creators went live over 12+ months.",
    ],
    proof:
      "500+ creators gone live over 12+ months of working together. The partnership is ongoing, and the HyugaLife team referred us to another brand.",
    note: "Hear it straight from the HyugaLife team in the client film below.",
    featured: true,
  },
  {
    slug: "gritzo",
    brand: "Gritzo",
    logo: "/images/clients/gritzo.png",
    logoAlt: "Gritzo logo",
    category: "Regional Campaign · Gujarat",
    shortCategory: "Regional Campaign",
    title: "A regional campaign across Gujarat. Tight timeline, efficient delivery.",
    cardSummary:
      "A regional campaign across Gujarat on a tight timeline: 30+ creators live at ₹0.20 cost per view, live in two weeks. Gritzo is now moving into larger campaigns with Conbray.",
    summary:
      "A regional campaign across Gujarat, delivered on a tight timeline. 30+ creators live at ₹0.20 cost per view, live in two weeks.",
    accent: "#E3A63B",
    accentName: "yellow",
    image: "/images/work/gritzo-campaign.jpg",
    imageAlt:
      "Gritzo campaign results: 30+ creators live, ₹0.20 cost per view, and two weeks to go live.",
    imagePosition: "50% 50%",
    metrics: [
      { value: "30+", label: "Creators live" },
      { value: "₹0.20", label: "Cost per view" },
      { value: "2 weeks", label: "To go live" },
    ],
    facts: [
      { label: "Region", value: "Gujarat" },
      { label: "Timeline", value: "Live in two weeks" },
      { label: "Momentum", value: "Now moving into larger campaigns with Gritzo" },
    ],
    brief:
      "Gritzo needed a regional campaign across Gujarat. The brief called for a tight timeline and efficient delivery.",
    approach: [
      "Matched 30+ creators to the brief across Gujarat.",
      "Took the campaign from brief to live in two weeks.",
      "Delivered at ₹0.20 cost per view.",
    ],
    proof:
      "Delivered on time: 30+ creators live at ₹0.20 cost per view, live within two weeks. Gritzo is now moving into larger campaigns with Conbray.",
    clientMessage: {
      text: "Nice work on taking the campaign live on time",
      meta: "Gritzo · Client message",
    },
  },
  {
    slug: "mosaic-wellness",
    brand: "Mosaic Wellness",
    logo: "/images/clients/mosaic-wellness.jpg",
    logoAlt: "Mosaic Wellness logo",
    category: "Influencer Campaign · GLP-1",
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
    title: "Flipkart's live creator programme. Still hands-on.",
    cardSummary:
      "We helped build Flipkart's live creator programme, bringing 100+ creators onto the Flipkart app. An ongoing, long-term partnership, still hands-on today.",
    summary:
      "We helped build Flipkart's live creator programme, bringing creators onto the Flipkart app. 100+ creators went live through the programme, and we are still hands-on today.",
    accent: "#2452D9",
    accentName: "blue",
    image: "/images/site/collab-2.jpg",
    imageAlt: "A phone mounted on a tripod recording a video.",
    imagePosition: "50% 50%",
    metrics: [
      { value: "100+", label: "Creators went live" },
      { value: "Live", label: "Commerce programme" },
      { value: "Ongoing", label: "Still hands-on today" },
    ],
    facts: [
      { label: "Partnership", value: "Ongoing, long-term" },
      { label: "Scope", value: "Live creator programme, Flipkart app" },
      { label: "Result", value: "100+ creators went live" },
    ],
    brief:
      "Flipkart was building out live commerce. We partnered with them to help build their live creator programme, bringing creators onto the Flipkart app.",
    approach: [
      "Helped build Flipkart's live creator programme.",
      "Brought creators onto the Flipkart app through the programme.",
      "Stayed hands-on as an ongoing, long-term partner.",
    ],
    proof:
      "100+ creators went live on the Flipkart app through the programme. The collaboration is ongoing, and we are still hands-on today.",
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

/** Remaining brand conversations named on the previous site. */
export const BRANDS_MIX = ["Alpino", "Pintola", "Rareism", "Bear House", "Brillare"] as const;

/** Named as separate brand conversations in the current agency deck. */
export const SEPARATE_CONVERSATIONS = ["Amazon", "The Whole Truth"] as const;

export const SERVICES = [
  {
    number: "01",
    title: "Creator sourcing & matching",
    summary:
      "We match creators to the brief, including fresh outreach when the right face sits outside our network.",
    body: "We have 1,000+ vetted creators. Every shortlist is built against your brief, not a generic follower count.",
    bullets: [
      "1,000+ vetted creators to start from",
      "Fresh outreach when the brief needs someone outside the network",
      "A curated shortlist with a rationale for every pick",
    ],
    tag: "Influencer campaigns",
  },
  {
    number: "02",
    title: "Campaign management",
    summary: "We handle negotiation, content, approvals and scheduled go-live.",
    body: "We run the approvals and posting schedules ourselves, so the campaign stays on track.",
    bullets: [
      "Creator negotiation and content briefing",
      "Approvals and posting schedules run by us",
      "Scheduled go-live, owned end to end",
    ],
    tag: "Execution",
  },
  {
    number: "03",
    title: "Performance tracking",
    summary: "Spend, views, reach, engagement and CPM, rolled into one clear report.",
    body: "We share what the campaign delivered and what we recommend next.",
    bullets: [
      "Spend, views, reach, engagement and CPM",
      "One clear post-campaign report",
      "What we recommend next",
    ],
    tag: "Reporting",
  },
  {
    number: "04",
    title: "Creator programmes",
    summary: "A long-term creator partnership built campaign by campaign.",
    body: "Creator sourcing, campaign execution and ongoing programme management for brands that want a consistent presence.",
    bullets: [
      "Ongoing programme management",
      "Built campaign by campaign",
      "Long-term creator relationships, not one-off posts",
    ],
    tag: "Long-term",
  },
] as const;

export const PRINCIPLES = [
  {
    number: "01",
    headline: "The right creators.",
    body: "We have 1,000+ vetted creators. If your brief needs someone outside that network, we go and find them.",
    stamp: "1,000+ vetted",
  },
  {
    number: "02",
    headline: "Deadlines mean deadlines.",
    body: "We run the approvals and posting schedules ourselves, so the campaign stays on track.",
    stamp: "Owned end to end",
  },
  {
    number: "03",
    headline: "We show up.",
    body: "Your brief goes directly to the team running it. And yes, we work Sundays when the campaign needs us.",
    stamp: "Direct to the team",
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
    body: "Tell us your goal, budget, audience and campaign timeline.",
  },
  {
    number: "02",
    title: "Shortlist",
    body: "We match creators to the brief, including fresh outreach where needed.",
  },
  {
    number: "03",
    title: "Execute",
    body: "We handle negotiation, content, approvals and scheduled go-live.",
  },
  {
    number: "04",
    title: "Report",
    body: "We share spend, views, reach, engagement, CPM and what we recommend next.",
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
