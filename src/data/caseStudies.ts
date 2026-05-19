export interface CaseStudy {
  slug: string;
  name: string;
  industry: string;
  services: string[];
  category: string[];
  metric: string;
  challenge: string;
  approach: string[];
  outcome: string;
  testimonial: { quote: string; author: string };
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "lumiere-nail-spa",
    name: "lumière nail spa",
    industry: "luxury beauty",
    services: ["smm", "ads", "web"],
    category: ["SMM", "MA", "WD"],
    metric: "+520% bookings",
    challenge:
      "a 3-location luxury nail studio was dependent on walk-ins, with a website that converted under 1% of visitors and no organized social presence.",
    approach: [
      "rebuilt the booking flow into a single-step funnel with deposit capture",
      "launched a meta + tiktok creative engine producing 12 ugc cuts per week",
      "ran retargeting around lifestyle moments — weddings, birthdays, brunch",
    ],
    outcome:
      "in 90 days, online bookings grew 520%, average ticket increased 38%, and the brand opened a 4th location funded entirely by ad-driven revenue.",
    testimonial: {
      quote: "we went from praying for walk-ins to a 3-week waitlist.",
      author: "owner, lumière",
    },
  },
  {
    slug: "ironclad-roofing",
    name: "ironclad roofing co.",
    industry: "high-ticket home services",
    services: ["ads", "ops", "seo"],
    category: ["MA", "MO", "SEO"],
    metric: "$8.4M pipeline",
    challenge:
      "a regional roofing operator was paying $480 per lead through home-services aggregators with poor close rates.",
    approach: [
      "built a direct-response google + meta system with storm-event triggers",
      "installed a crm + speed-to-lead automation hitting leads in under 90 seconds",
      "launched a city-page seo strategy targeting 24 high-intent service queries",
    ],
    outcome:
      "lead cost dropped to $74, close rate doubled to 31%, and $8.4M in pipeline closed inside the first 12 months.",
    testimonial: {
      quote: "they rebuilt our entire growth engine. we stopped buying leads.",
      author: "ceo, ironclad",
    },
  },
  {
    slug: "maison-gateau",
    name: "maison gâteau",
    industry: "luxury cake design",
    services: ["brand", "web", "smm"],
    category: ["GD", "WD", "SMM"],
    metric: "+340% orders",
    challenge:
      "a couture cake designer had press features but no system to convert attention into $1,800+ orders.",
    approach: [
      "repositioned the brand from 'bakery' to 'edible couture' with a new identity",
      "shipped a portfolio-led site with a curated inquiry form, not a cart",
      "produced cinematic reels around weddings and editorial collaborations",
    ],
    outcome:
      "monthly orders grew 340%, average order value climbed from $620 to $1,940, and the studio was booked out 5 months ahead.",
    testimonial: {
      quote: "they understood that selling luxury is about restraint, not noise.",
      author: "founder, maison gâteau",
    },
  },
  {
    slug: "elite-med-spa",
    name: "elite med spa",
    industry: "medical aesthetics",
    services: ["ads", "funnel"],
    category: ["MA", "WD"],
    metric: "6.2x roas",
    challenge:
      "a med spa group was spending $40k/mo on meta with a 1.4x roas and inconsistent show rates.",
    approach: [
      "rewrote the offer around a single hero treatment with a clear price anchor",
      "built a 3-step booking funnel with deposit + automated reminders",
      "isolated winning creative through a weekly iteration cadence",
    ],
    outcome:
      "roas climbed to 6.2x within 75 days, no-show rate fell from 22% to 6%, and the group expanded into a second market.",
    testimonial: {
      quote: "the spend tripled, but profit per appointment quadrupled.",
      author: "director of growth, elite",
    },
  },
  {
    slug: "noir-dental-studio",
    name: "noir dental studio",
    industry: "premium dental",
    services: ["brand", "ads"],
    category: ["GD", "MA"],
    metric: "+280% new patients",
    challenge:
      "a high-end cosmetic dental practice felt like every other dentist online — generic, clinical, forgettable.",
    approach: [
      "developed a black-and-gold visual system that read more hotel than clinic",
      "ran a hyper-targeted local ad strategy with treatment-specific creative",
      "rebuilt the consult booking experience around concierge expectations",
    ],
    outcome:
      "new patient volume grew 280%, average treatment plan rose 41%, and the practice now operates with a 6-week consult waitlist.",
    testimonial: {
      quote: "patients walk in already sold. that's a different kind of agency.",
      author: "lead dentist, noir",
    },
  },
  {
    slug: "atlas-luxury-auto",
    name: "atlas luxury auto",
    industry: "exotic auto",
    services: ["video", "ads"],
    category: ["VP", "MA"],
    metric: "$12M in sales",
    challenge:
      "an independent exotic dealership relied on referrals and walk-ins from a small affluent pool.",
    approach: [
      "produced cinematic vehicle films treated as standalone short content",
      "built a private-buyer waitlist with sms-first nurture",
      "ran allow-listed creator content with collectors and motorsport accounts",
    ],
    outcome:
      "$12M in attributed sales over 9 months, with 38% of buyers coming from outside the dealer's home state.",
    testimonial: {
      quote: "they treated our inventory like art. buyers responded.",
      author: "owner, atlas",
    },
  },
];

export const getCaseStudy = (slug: string) =>
  caseStudies.find((c) => c.slug === slug);
