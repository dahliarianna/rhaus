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
    slug: "nail-salon",
    name: "nail studio",
    industry: "beauty & wellness",
    services: ["social media", "paid ads"],
    category: ["SMM", "MA", "WD"],
    metric: "+180% bookings",
    challenge:
      "A neighborhood nail studio was relying entirely on walk-ins and word of mouth, with no online booking system and a dormant Instagram.",
    approach: [
      "Set up an online booking flow with automated confirmation and reminder texts",
      "Launched a consistent content calendar — 4 posts per week across Instagram and TikTok",
      "Ran a local Meta campaign targeting women within 10 miles during peak booking windows",
    ],
    outcome:
      "Online bookings grew 180% in 60 days. The studio went from sporadic walk-ins to a consistently full schedule with a short waitlist on weekends.",
    testimonial: {
      quote: "We finally have a steady stream of clients we didn't have to chase.",
      author: "owner, nail studio",
    },
  },
  {
    slug: "roofing-company",
    name: "roofing contractor",
    industry: "home services",
    services: ["paid ads", "seo", "crm setup"],
    category: ["MA", "MO", "SEO"],
    metric: "3.1x more leads",
    challenge:
      "A local roofing company was buying leads from aggregators at high cost with low close rates and no follow-up system.",
    approach: [
      "Built a direct Google and Meta ad campaign targeting homeowners after storm events",
      "Set up a CRM with automated follow-up sequences — calls, texts, and emails within minutes of a lead coming in",
      "Created location-specific landing pages optimized for local search",
    ],
    outcome:
      "Lead volume tripled, cost per lead dropped significantly, and the close rate improved from 14% to 27% within the first 90 days.",
    testimonial: {
      quote: "We stopped buying bad leads and started getting real calls.",
      author: "owner, roofing co.",
    },
  },
  {
    slug: "bakery",
    name: "custom bakery",
    industry: "food & beverage",
    services: ["branding", "web design", "social media"],
    category: ["GD", "WD", "SMM"],
    metric: "+210% inquiries",
    challenge:
      "A custom cake and dessert business had strong word-of-mouth but no brand presence online and a website that didn't reflect the quality of their work.",
    approach: [
      "Redesigned the brand identity with a clean, editorial look that matched the product quality",
      "Built a new website with a portfolio-first layout and a simple inquiry form",
      "Launched an Instagram strategy focused on process videos and finished product reveals",
    ],
    outcome:
      "Inquiries more than doubled within 90 days. Average order value increased as the new brand positioning attracted higher-budget clients.",
    testimonial: {
      quote: "The rebrand changed the type of client we attract. It's night and day.",
      author: "founder, custom bakery",
    },
  },
  {
    slug: "medspa",
    name: "med spa",
    industry: "medical aesthetics",
    services: ["paid ads", "funnel design"],
    category: ["MA", "WD"],
    metric: "4.1x return on ad spend",
    challenge:
      "A med spa was running Meta ads with inconsistent results and a high no-show rate on consultations.",
    approach: [
      "Rebuilt the ad creative around specific treatments with clear before/after framing",
      "Added a deposit step to the booking flow to reduce no-shows",
      "Set up automated reminder sequences via text and email before each appointment",
    ],
    outcome:
      "Return on ad spend improved to 4.1x, no-show rate dropped from 28% to 9%, and monthly revenue from new clients increased by 60%.",
    testimonial: {
      quote: "The deposit requirement alone changed everything. Clients show up ready.",
      author: "practice manager, med spa",
    },
  },
  {
    slug: "dental-clinic",
    name: "dental practice",
    industry: "healthcare",
    services: ["branding", "paid ads", "web design"],
    category: ["GD", "MA", "WD"],
    metric: "+140% new patients",
    challenge:
      "A dental practice was blending in with every other clinic in the area — generic ads, a dated website, and no clear reason for patients to choose them.",
    approach: [
      "Refreshed the brand with a cleaner, more modern visual identity",
      "Rebuilt the website with patient-focused copy and a streamlined new patient form",
      "Ran targeted local ads highlighting specific services like whitening and Invisalign",
    ],
    outcome:
      "New patient volume grew 140% over 4 months. The practice filled its schedule and reduced its dependence on insurance referrals.",
    testimonial: {
      quote: "Patients come in already knowing what they want. That's new for us.",
      author: "dentist, dental practice",
    },
  },
  {
    slug: "luxury-auto",
    name: "auto dealership",
    industry: "automotive",
    services: ["video production", "paid ads", "social media"],
    category: ["VP", "MA", "SMM"],
    metric: "+95% qualified leads",
    challenge:
      "An independent used car dealership was relying on walk-ins and Craigslist listings with no consistent digital presence.",
    approach: [
      "Produced short-form video walkthroughs for each vehicle posted to Instagram and TikTok",
      "Ran retargeting ads to people who engaged with vehicle content but hadn't reached out",
      "Set up a simple DM-to-inquiry flow so interested buyers could ask questions without friction",
    ],
    outcome:
      "Qualified leads nearly doubled within 60 days. The dealership sold through inventory faster and reduced time-on-lot by an average of 3 weeks.",
    testimonial: {
      quote: "The videos do the selling before the customer even walks in.",
      author: "owner, auto dealership",
    },
  },
];

export const getCaseStudy = (slug: string) =>
  caseStudies.find((c) => c.slug === slug);
