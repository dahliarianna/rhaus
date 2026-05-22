import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, MessageCircle, Eye, TrendingUp, Search, ExternalLink } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";

interface Post {
  slug: string;
  title: string;
  category: string;
  author: string;
  excerpt: string;
  replies: number;
  views: string;
  tags: string[];
  trending?: boolean;
  sourceUrl: string;
  sourceLabel: string;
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
    tags: ["ai", "ugc", "ctr", "testing"],
    trending: true,
    sourceUrl: "https://www.thinkwithgoogle.com/marketing-strategies/automation/generative-ai-marketing/",
    sourceLabel: "think with google · generative ai in marketing",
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
    tags: ["meta", "advantage+", "cpm", "bidding"],
    trending: true,
    sourceUrl: "https://www.facebook.com/business/help/advantage-plus-shopping-campaigns",
    sourceLabel: "meta for business · advantage+ shopping",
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
    tags: ["funnels", "high-ticket", "ltv"],
    sourceUrl: "https://www.hubspot.com/state-of-marketing",
    sourceLabel: "hubspot · state of marketing report",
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
    tags: ["tiktok", "luxury", "brand"],
    sourceUrl: "https://www.businessoffashion.com/articles/marketing-pr/tiktok-shop-luxury-brands/",
    sourceLabel: "business of fashion · tiktok shop & luxury",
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
    tags: ["seo", "ai", "intent", "organic"],
    trending: true,
    sourceUrl: "https://searchengineland.com/google-ai-overviews-seo-guide-440463",
    sourceLabel: "search engine land · ai overviews seo guide",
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
    tags: ["guarantee", "copy", "inbound"],
    sourceUrl: "https://cxl.com/blog/risk-reversal/",
    sourceLabel: "cxl · risk reversal & guarantees",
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
    tags: ["creators", "ugc", "allow-listing"],
    sourceUrl: "https://www.facebook.com/business/help/2008198991121279",
    sourceLabel: "meta · partnership ads (allow-listing)",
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
    tags: ["leads", "ops", "speed"],
    sourceUrl: "https://hbr.org/2011/03/the-short-life-of-online-sales-leads",
    sourceLabel: "harvard business review · speed to lead",
  },
  {
    slug: "google-pmax-deep-dive",
    title: "performance max: when it works, when to kill it, and what to feed it",
    category: "paid media",
    author: "omar haddad",
    excerpt:
      "pmax is a black box that rewards good inputs. we break down the asset structure, audience signals, and exclusions driving 5x roas in roofing and med-spa.",
    replies: 38,
    views: "10.1k",
    tags: ["google", "pmax", "roas"],
    sourceUrl: "https://support.google.com/google-ads/answer/10724817",
    sourceLabel: "google ads · about performance max",
  },
  {
    slug: "email-revival",
    title: "email is having a moment again — here's the new send cadence that's working",
    category: "growth",
    author: "mei tanaka",
    excerpt:
      "with attribution windows shrinking, owned audiences matter more than ever. this 3-2-1 cadence is driving 32% of revenue for our luxury clients.",
    replies: 29,
    views: "8.4k",
    tags: ["email", "retention", "owned"],
    sourceUrl: "https://www.klaviyo.com/blog/email-marketing-benchmarks",
    sourceLabel: "klaviyo · email benchmarks",
  },
  {
    slug: "brand-vs-perf",
    title: "the brand vs performance war is over — both sides lost",
    category: "strategy",
    author: "diego morales",
    excerpt:
      "the winners aren't picking sides. they're building creative systems where every brand asset is also a performance asset.",
    replies: 64,
    views: "19.6k",
    tags: ["brand", "performance", "creative"],
    sourceUrl: "https://www.marketingweek.com/les-binet-peter-field-long-short-term-marketing/",
    sourceLabel: "marketing week · binet & field on brand + performance",
  },
  {
    slug: "landing-page-density",
    title: "high-density landing pages are out-converting minimalist ones 2:1",
    category: "creative",
    author: "amara okafor",
    excerpt:
      "the swiss-minimal landing trend hit a wall. dense, info-rich pages with clear price anchoring are winning for considered purchases.",
    replies: 47,
    views: "13.2k",
    tags: ["cro", "landing", "pricing"],
    sourceUrl: "https://unbounce.com/conversion-benchmark-report/",
    sourceLabel: "unbounce · conversion benchmark report",
  },
];

const categories = ["all", "paid media", "creative", "seo", "strategy", "social", "growth", "operations"];
const PAGE_SIZE = 5;

const Forum = () => {
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [page, setPage] = useState(1);

  const allTags = useMemo(() => {
    const set = new Set<string>();
    posts.forEach((p) => p.tags.forEach((t) => set.add(t)));
    return Array.from(set).sort();
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (activeTag && !p.tags.includes(activeTag)) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.author.toLowerCase().includes(q) ||
        p.tags.some((t) => t.includes(q))
      );
    });
  }, [category, query, activeTag]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const visible = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const resetPage = () => setPage(1);

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Forum — Marketing Trends & Tactics | Revenhaus"
        description="Discussions on paid media, creative trends, AI in marketing, attribution, and what's working for high-ticket brands."
        path="/forum"
      />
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

          <p className="text-base md:text-lg text-foreground/70 max-w-2xl mb-10">
            field notes from the revenhaus team on{" "}
            <strong className="font-bold text-foreground">paid media, creative, seo, and growth strategy</strong> —
            updated weekly with what's actually working for high-ticket brands.
          </p>

          {/* Search */}
          <div className="relative max-w-xl mb-8">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/40" />
            <input
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                resetPage();
              }}
              placeholder="search posts, authors, tags..."
              className="w-full bg-transparent border border-foreground/15 rounded-full pl-11 pr-5 py-3 text-sm lowercase placeholder:text-foreground/40 focus:outline-none focus:border-primary transition-colors"
            />
          </div>

          {/* Categories */}
          <div className="flex flex-wrap gap-2 mb-5">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => {
                  setCategory(c);
                  resetPage();
                }}
                className={`font-mono-display text-[11px] md:text-xs lowercase tracking-spaced px-3 py-1.5 md:px-4 md:py-2 rounded-full border transition-colors ${
                  category === c
                    ? "bg-foreground text-background border-foreground"
                    : "border-foreground/15 hover:border-primary hover:text-primary"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-10">
            <span className="font-mono-display text-[10px] md:text-[11px] lowercase tracking-spaced text-foreground/50 self-center mr-1">
              [ tags ]
            </span>
            {allTags.map((t) => (
              <button
                key={t}
                onClick={() => {
                  setActiveTag(activeTag === t ? null : t);
                  resetPage();
                }}
                className={`font-mono-display text-[10px] md:text-[11px] lowercase tracking-spaced px-2.5 py-1 rounded-md border transition-colors ${
                  activeTag === t
                    ? "bg-primary text-primary-foreground border-primary"
                    : "border-foreground/15 text-foreground/70 hover:border-foreground/50"
                }`}
              >
                #{t}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between mb-6 font-mono-display text-[10px] md:text-xs lowercase tracking-spaced text-foreground/60">
            <span>
              [ {filtered.length} post{filtered.length === 1 ? "" : "s"} ]
            </span>
            <span>
              [ page {currentPage} of {totalPages} ]
            </span>
          </div>

          <div className="space-y-3">
            {visible.length === 0 && (
              <div className="border border-dashed border-foreground/20 rounded-2xl p-10 text-center text-foreground/60 lowercase">
                no posts match those filters.
              </div>
            )}
            {visible.map((p, i) => (
              <motion.article
                key={p.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                onClick={() => window.open(p.sourceUrl, "_blank", "noopener,noreferrer")}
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
                <a
                  href={p.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="block"
                >
                  <h2 className="font-display text-xl md:text-3xl lowercase text-foreground leading-tight mb-3 group-hover:text-primary transition-colors">
                    {p.title}
                  </h2>
                </a>
                <p className="text-sm md:text-base text-foreground/70 leading-relaxed mb-4">{p.excerpt}</p>
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  {p.tags.map((t) => (
                    <button
                      key={t}
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveTag(activeTag === t ? null : t);
                        resetPage();
                      }}
                      className="font-mono-display text-[10px] lowercase tracking-spaced text-foreground/60 hover:text-primary"
                    >
                      #{t}
                    </button>
                  ))}
                </div>
                <div className="flex items-center justify-between gap-4 flex-wrap">
                  <div className="flex items-center gap-5 font-mono-display text-[10px] md:text-xs lowercase tracking-spaced text-foreground/50">
                    <span className="inline-flex items-center gap-1.5">
                      <MessageCircle className="w-3 h-3" /> {p.replies} replies
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Eye className="w-3 h-3" /> {p.views} views
                    </span>
                  </div>
                  <a
                    href={p.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1.5 font-mono-display text-[10px] md:text-xs lowercase tracking-spaced text-primary hover:underline"
                  >
                    <ExternalLink className="w-3 h-3" /> {p.sourceLabel}
                  </a>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-10 flex items-center justify-center gap-2 flex-wrap">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="font-mono-display text-[11px] lowercase tracking-spaced px-4 py-2 rounded-full border border-foreground/15 disabled:opacity-40 hover:border-primary hover:text-primary transition-colors"
              >
                prev
              </button>
              {Array.from({ length: totalPages }).map((_, i) => {
                const n = i + 1;
                return (
                  <button
                    key={n}
                    onClick={() => setPage(n)}
                    className={`font-mono-display text-[11px] lowercase tracking-spaced w-9 h-9 rounded-full border transition-colors ${
                      n === currentPage
                        ? "bg-foreground text-background border-foreground"
                        : "border-foreground/15 hover:border-primary hover:text-primary"
                    }`}
                  >
                    {n}
                  </button>
                );
              })}
              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="font-mono-display text-[11px] lowercase tracking-spaced px-4 py-2 rounded-full border border-foreground/15 disabled:opacity-40 hover:border-primary hover:text-primary transition-colors"
              >
                next
              </button>
            </div>
          )}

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
