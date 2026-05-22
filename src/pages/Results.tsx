import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { caseStudies } from "@/data/caseStudies";
import { getAnonTitle } from "@/components/CaseStudies";
import nailsImg from "@/assets/result-nails.jpg";
import cakeImg from "@/assets/result-cake.jpg";
import medspaImg from "@/assets/result-medspa.jpg";
import dentalImg from "@/assets/result-dental.jpg";
import autoImg from "@/assets/result-auto.jpg";
import roofingImg from "@/assets/roofer.jpg";

const imageBySlug: Record<string, string> = {
  "nail-salon": nailsImg,
  "roofing-company": roofingImg,
  "bakery": cakeImg,
  "medspa": medspaImg,
  "dental-clinic": dentalImg,
  "luxury-auto": autoImg,
};

const filterDefs = [
  { code: "All", label: "all" },
  { code: "SMM", label: "social" },
  { code: "MA", label: "media ads" },
  { code: "WD", label: "web" },
  { code: "GD", label: "brand" },
  { code: "SEO", label: "seo" },
  { code: "VP", label: "video" },
];

const filters = filterDefs.map((f) => ({
  ...f,
  count:
    f.code === "All"
      ? caseStudies.length
      : caseStudies.filter((p) => p.category.includes(f.code)).length,
}));

const Results = () => {
  const [active, setActive] = useState("All");
  const navigate = useNavigate();
  const filtered =
    active === "All"
      ? caseStudies
      : caseStudies.filter((p) => p.category.includes(active));

  const goToContact = () => {
    navigate("/");
    setTimeout(() => {
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Results — Revenhaus",
    description: "Anonymized marketing case studies across beauty, home services, medical, healthcare, and automotive.",
    url: "https://revenhaus.co/results",
  };

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Results — Anonymized Case Studies | Revenhaus"
        description="Real outcomes from anonymized client work — ROAS, lead growth, and revenue lifts across beauty, home services, medical, and automotive."
        path="/results"
        jsonLd={collectionSchema}
      />
      <Navbar />


      {/* Hero */}
      <section className="pt-32 md:pt-40 pb-12 md:pb-20 border-b border-foreground/10">
        <div className="container mx-auto px-5 md:px-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-mono-display text-xs lowercase text-foreground/60 hover:text-foreground mb-8 transition-colors"
          >
            <ArrowLeft className="w-3 h-3" />
            back to home
          </Link>

          <div className="flex items-center gap-3 mb-6 font-mono-display text-[10px] md:text-xs lowercase tracking-spaced text-foreground/60">
            <span className="w-2 h-2 rounded-full bg-primary" />
            <span>[ proof, not promises ]</span>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-[18vw] sm:text-[14vw] lg:text-[10vw] leading-[0.9] lowercase text-foreground tracking-tight mb-6"
          >
            <em className="italic text-primary">results</em>
          </motion.h1>

          <p className="text-base md:text-xl text-foreground/70 max-w-2xl">
            Real outcomes from businesses across beauty, home services,
            healthcare, food, and automotive. Client identities withheld — the
            numbers speak for themselves.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 md:py-10 border-b border-foreground/10 sticky top-[68px] bg-background/85 backdrop-blur-md z-30">
        <div className="container mx-auto px-5 md:px-6">
          <div className="flex flex-wrap gap-2 md:gap-3">
            {filters.map((f) => {
              const isActive = active === f.code;
              return (
                <button
                  key={f.code}
                  onClick={() => setActive(f.code)}
                  className={`flex items-center gap-2 px-3 py-1.5 md:px-5 md:py-2.5 rounded-full border transition-all lowercase ${
                    isActive
                      ? "bg-primary text-primary-foreground border-primary"
                      : "border-foreground/20 text-foreground hover:border-foreground"
                  }`}
                >
                  <span className="font-mono-display text-[10px] md:text-xs opacity-60">
                    [{f.count}]
                  </span>
                  <span className="font-mono-display text-[11px] md:text-sm">
                    {f.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="py-14 md:py-24">
        <div className="container mx-auto px-5 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {filtered.map((p, i) => {
              const title = getAnonTitle(p.slug, p.industry);
              const img = imageBySlug[p.slug];
              return (
                <motion.div
                  key={p.slug}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: (i % 6) * 0.05 }}
                >
                  <Link
                    to={`/results/${p.slug}`}
                    className="group flex flex-col h-full bg-card border border-foreground/15 rounded-2xl overflow-hidden hover:border-primary transition-colors"
                  >
                    {/* Image */}
                    <div className="relative aspect-[4/3] overflow-hidden bg-foreground/5">
                      {img && (
                        <img
                          src={img}
                          alt={`${title} result`}
                          width={1024}
                          height={768}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/10 to-transparent" />
                      <div className="absolute top-4 left-4">
                        <span className="font-mono-display text-[10px] lowercase tracking-spaced text-foreground bg-background/80 backdrop-blur border border-foreground/15 rounded-full px-3 py-1">
                          {p.industry}
                        </span>
                      </div>
                      <div className="absolute bottom-4 left-4">
                        <div className="font-display text-4xl md:text-5xl lowercase text-primary leading-none tracking-tight drop-shadow-lg">
                          {p.metric}
                        </div>
                      </div>
                    </div>

                    {/* Body */}
                    <div className="flex flex-col flex-1 p-6 md:p-7">
                      <h3 className="font-display text-xl md:text-2xl lowercase text-foreground mb-3 leading-tight">
                        {title}
                      </h3>
                      <p className="text-sm md:text-[15px] text-foreground/70 leading-relaxed line-clamp-3 mb-6">
                        {p.outcome}
                      </p>
                      <div className="mt-auto flex flex-wrap items-center gap-x-2 gap-y-1 pt-4 border-t border-foreground/10">
                        {p.services.map((s, idx) => (
                          <span key={s} className="flex items-center gap-2">
                            {idx > 0 && (
                              <span className="text-foreground/25 text-[10px]">·</span>
                            )}
                            <span className="font-mono-display text-[10px] lowercase tracking-spaced text-foreground/55">
                              {s}
                            </span>
                          </span>
                        ))}
                        <span className="ml-auto font-mono-display text-[10px] lowercase tracking-spaced text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                          read more →
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>

          {/* CTA */}
          <div className="mt-20 md:mt-28 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-t border-foreground/10 pt-14">
            <p className="font-display italic text-3xl md:text-5xl lowercase text-foreground">
              want results like these?
            </p>
            <button
              onClick={goToContact}
              className="group inline-flex items-center gap-3 bg-foreground text-background px-7 py-4 rounded-full lowercase text-sm hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              start your project
              <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Results;
