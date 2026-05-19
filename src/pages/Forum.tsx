import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, MessageCircle, Eye, TrendingUp } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface Post {
  slug: string;
  title: string;
  category: string;
  author: string;
  excerpt: string;
  replies: number;
  views: string;
  trending?: boolean;
}

const posts: Post[] = [
  {
    slug: "ai-creative-2026",
    title: "ai-generated creative is now hitting 4x the ctr of stock — here's what's working",
    category: "creative",
    author: "diego morales",
    excerpt:
      "we tested 1,200 ad variants across 14 high-ticket accounts last quarter. ai-assisted ugc paired with human-edited hooks consistently outperformed static stock by 380%.",
    replies: 47,
    views: "12.4k",
    trending: true,
  },
  {
    slug: "meta-bidding-shifts",
    title: "meta's advantage+ shifts: how to keep cpms under control in q1 2026",
    category: "paid media",
    author: "james bennett",
    excerpt:
      "meta keeps quietly tightening the dials on advantage+ shopping. campaigns that worked in october are bleeding 30% margin today. here's the new structure.",
    replies: 89,
    views: "28.1k",
    trending: true,
  },
  {
    slug: "high-ticket-funnels",
    title: "the death of the long funnel for high-ticket services",
    category: "strategy",
    author: "mei tanaka",
    excerpt:
      "12-step nurtures are dead for $5k+ offers. our data shows direct-to-call flows beating multi-step funnels by 2.4x lifetime value.",
    replies: 62,
    views: "18.7k",
  },
  {
    slug: "tiktok-shop-luxury",
    title: "should luxury brands sell on tiktok shop?",
    category: "social",
    author: "amara okafor",
    excerpt:
      "the short answer: not on the platform. the long answer involves a private link strategy that protects brand equity while capturing intent.",
    replies: 34,
    views: "9.2k",
  },
  {
    slug: "seo-after-ai-overviews",
    title: "seo isn't dead — but the old playbook is. what to do after ai overviews",
    category: "seo",
    author: "omar haddad",
    excerpt:
      "organic traffic is down 22% across our portfolio. conversions are up 14%. here's why intent is finally winning over volume.",
    replies: 71,
    views: "21.3k",
    trending: true,
  },
  {
    slug: "guarantee-pricing",
    title: "why we put our guarantee in the headline — and what it did to inbound",
    category: "growth",
    author: "dary kadyrova",
    excerpt:
      "a guarantee in the hero of a marketing site is supposed to look desperate. ours tripled qualified inbound. here's the math behind the decision.",
    replies: 58,
    views: "16.8k",
  },
  {
    slug: "creator-deals-2026",
    title: "creator allow-listing > influencer posts: the 2026 playbook",
    category: "creative",
    author: "priya sharma",
    excerpt:
      "one-off posts are a tax. allow-listed creator content treated as paid creative is now the single highest-roi channel for premium brands.",
    replies: 41,
    views: "11.6k",
  },
  {
    slug: "lead-speed",
    title: "speed-to-lead is still the most underrated growth lever in 2026",
    category: "operations",
    author: "james bennett",
    excerpt:
      "leads contacted in under 90 seconds close at 4.2x the rate of leads contacted in 5 minutes. yet 78% of high-ticket operators still respond in over an hour.",
    replies: 53,
    views: "14.9k",
  },
];

const categories = ["all", "paid media", "creative", "seo", "strategy", "social", "growth", "operations"];

const Forum = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-32 md:pt-40 pb-20">
        <div className="container mx-auto px-5 md:px-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-mono-display text-[11px] md:text-xs lowercase tracking-spaced text-foreground/60 hover:text-primary mb-10"
          >
            <ArrowLeft className="w-4 h-4" /> back to revenhaus
          </Link>

          <div className="flex items-center gap-3 mb-6 font-mono-display text-[10px] md:text-xs lowercase tracking-spaced text-foreground/60">
            <span className="w-2 h-2 rounded-full bg-primary" />
            <span>[ the forum · marketing trends ]</span>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-[14vw] sm:text-[10vw] lg:text-[7vw] leading-[0.95] lowercase text-foreground tracking-tight mb-6"
          >
            the <em className="italic text-primary">forum</em>
          </motion.h1>

          <p className="text-base md:text-lg text-foreground/70 max-w-2xl mb-12">
            field notes from the revenhaus team on{" "}
            <strong className="font-bold text-foreground">paid media, creative, seo, and growth strategy</strong> —
            updated weekly with what's actually working for high-ticket brands.
          </p>

          <div className="flex flex-wrap gap-2 mb-10">
            {categories.map((c) => (
              <button
                key={c}
                className="font-mono-display text-[11px] md:text-xs lowercase tracking-spaced px-3 py-1.5 md:px-4 md:py-2 rounded-full border border-foreground/15 hover:border-primary hover:text-primary transition-colors"
              >
                {c}
              </button>
            ))}
          </div>

          <div className="space-y-3">
            {posts.map((p, i) => (
              <motion.article
                key={p.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                className="group border border-foreground/15 rounded-2xl p-5 md:p-7 hover:border-primary transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3 mb-3 flex-wrap">
                  <span className="font-mono-display text-[10px] md:text-[11px] lowercase tracking-spaced bg-foreground text-background px-2.5 py-1 rounded-full">
                    {p.category}
                  </span>
                  {p.trending && (
                    <span className="font-mono-display text-[10px] md:text-[11px] lowercase tracking-spaced text-primary inline-flex items-center gap-1">
                      <TrendingUp className="w-3 h-3" /> trending
                    </span>
                  )}
                  <span className="font-mono-display text-[10px] md:text-[11px] lowercase tracking-spaced text-foreground/50">
                    by {p.author}
                  </span>
                </div>
                <h2 className="font-display text-xl md:text-3xl lowercase text-foreground leading-tight mb-3 group-hover:text-primary transition-colors">
                  {p.title}
                </h2>
                <p className="text-sm md:text-base text-foreground/70 leading-relaxed mb-4">{p.excerpt}</p>
                <div className="flex items-center gap-5 font-mono-display text-[10px] md:text-xs lowercase tracking-spaced text-foreground/50">
                  <span className="inline-flex items-center gap-1.5">
                    <MessageCircle className="w-3 h-3" /> {p.replies} replies
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Eye className="w-3 h-3" /> {p.views} views
                  </span>
                </div>
              </motion.article>
            ))}
          </div>

          <div className="mt-16 border border-foreground/15 rounded-2xl p-8 md:p-12 text-center">
            <p className="font-mono-display text-[10px] md:text-xs lowercase tracking-spaced text-foreground/60 mb-3">
              [ get the weekly drop ]
            </p>
            <h3 className="font-display text-3xl md:text-5xl lowercase text-foreground mb-6">
              what's <em className="italic text-primary">actually working</em> this week
            </h3>
            <Link
              to="/#contact"
              className="inline-flex items-center gap-3 bg-foreground text-background px-7 py-4 rounded-full lowercase text-sm hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              subscribe to the forum
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Forum;
