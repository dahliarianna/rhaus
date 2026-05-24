import { useEffect } from "react";
import { Link, useParams, useNavigate, useLocation } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { getCaseStudy, caseStudies } from "@/data/caseStudies";
import { getAnonTitle } from "@/components/CaseStudies";

const stripName = (author: string) => {
  // turn "owner, lumière" into "owner"
  const parts = author.split(",");
  return parts[0]?.trim() || author;
};

const CaseStudyDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const cameFromHome = (location.state as { from?: string } | null)?.from === "home";
  const study = slug ? getCaseStudy(slug) : undefined;

  const handleBack = () => {
    if (cameFromHome) {
      navigate("/", { state: { skipIntro: true, scrollTo: "case-studies" } });
    } else {
      navigate("/results");
    }
  };

  const goToContact = () => {
    navigate("/");
    setTimeout(() => {
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    }, 150);
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!study) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-6 pt-40 pb-20 text-center">
          <h1 className="font-display text-5xl lowercase mb-4">case study not found</h1>
          <Link to="/" className="text-primary lowercase underline">back to home</Link>
        </div>
      </div>
    );
  }

  const others = caseStudies.filter((c) => c.slug !== study.slug).slice(0, 3);
  const anonTitle = getAnonTitle(study.slug, study.industry);
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `${anonTitle} — ${study.metric}`,
    description: study.outcome,
    author: { "@type": "Organization", name: "Revenhaus" },
    publisher: { "@type": "Organization", name: "Revenhaus" },
    mainEntityOfPage: `https://revenhaus.co/results/${study.slug}`,
  };

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title={`${anonTitle} — ${study.metric} | Revenhaus Results`}
        description={study.outcome.slice(0, 155)}
        path={`/results/${study.slug}`}
        type="article"
        jsonLd={articleSchema}
      />
      <Navbar />


      <article className="pt-32 md:pt-40 pb-20">
        <div className="container mx-auto px-5 md:px-6">
          <button
            onClick={handleBack}
            className="inline-flex items-center gap-2 font-mono-display text-[11px] md:text-xs lowercase tracking-spaced text-foreground/60 hover:text-primary mb-10"
          >
            <ArrowLeft className="w-4 h-4" /> {cameFromHome ? "back to home" : "back to results"}
          </button>

          <div className="flex items-center gap-3 mb-6 font-mono-display text-[10px] md:text-xs lowercase tracking-spaced text-foreground/60">
            <span className="w-2 h-2 rounded-full bg-primary" />
            <span>[ result · {study.industry} ]</span>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-[14vw] sm:text-[10vw] lg:text-[7vw] leading-[0.95] lowercase text-foreground tracking-tight mb-8"
          >
            {getAnonTitle(study.slug, study.industry)}
          </motion.h1>

          <div className="grid md:grid-cols-3 gap-px bg-foreground/15 border border-foreground/15 rounded-xl overflow-hidden mb-16">
            <div className="bg-background p-6">
              <div className="font-mono-display text-[10px] lowercase tracking-spaced text-foreground/50 mb-2">[ headline result ]</div>
              <div className="font-display text-4xl text-primary lowercase">{study.metric}</div>
            </div>
            <div className="bg-background p-6">
              <div className="font-mono-display text-[10px] lowercase tracking-spaced text-foreground/50 mb-2">[ services ]</div>
              <div className="flex flex-wrap gap-2">
                {study.services.map((s) => (
                  <span key={s} className="font-mono-display text-[11px] lowercase tracking-spaced border border-foreground/15 px-2.5 py-1 rounded-full">
                    {s}
                  </span>
                ))}
              </div>
            </div>
            <div className="bg-background p-6">
              <div className="font-mono-display text-[10px] lowercase tracking-spaced text-foreground/50 mb-2">[ industry ]</div>
              <div className="font-display text-2xl lowercase text-foreground">{study.industry}</div>
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
            <div className="lg:col-span-8 space-y-12">
              <section>
                <h2 className="font-display text-3xl md:text-5xl lowercase text-foreground mb-4">the challenge</h2>
                <p className="text-base md:text-lg text-foreground/80 leading-relaxed">{study.challenge}</p>
              </section>

              <section>
                <h2 className="font-display text-3xl md:text-5xl lowercase text-foreground mb-6">how we did it</h2>
                <ol className="space-y-5">
                  {study.approach.map((a, i) => (
                    <li key={i} className="flex gap-5 border-t border-foreground/15 pt-5">
                      <span className="font-display text-3xl md:text-4xl text-primary leading-none shrink-0">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <p className="text-base md:text-lg text-foreground/80 leading-relaxed pt-1">{a}</p>
                    </li>
                  ))}
                </ol>
              </section>

              <section>
                <h2 className="font-display text-3xl md:text-5xl lowercase text-foreground mb-4">the outcome</h2>
                <p className="text-lg md:text-2xl text-foreground leading-relaxed">
                  <strong className="font-bold">{study.outcome}</strong>
                </p>
              </section>
            </div>

            <aside className="lg:col-span-4 space-y-6">
              <blockquote className="bg-primary/10 border border-primary/20 rounded-2xl p-6 md:p-8">
                <p className="font-display italic text-2xl md:text-3xl text-foreground lowercase leading-snug">
                  "{study.testimonial.quote}"
                </p>
                <footer className="font-mono-display text-[11px] lowercase tracking-spaced text-foreground/60 mt-4">
                  — {stripName(study.testimonial.author)}
                </footer>
              </blockquote>

              <button
                onClick={goToContact}
                className="group flex items-center justify-between gap-3 bg-foreground text-background rounded-2xl p-6 hover:bg-primary hover:text-primary-foreground transition-colors w-full text-left"
              >
                <span className="font-display text-2xl lowercase">your turn?</span>
                <ArrowUpRight className="w-5 h-5 group-hover:rotate-45 transition-transform" />
              </button>
            </aside>
          </div>

          <div className="mt-24 border-t border-foreground/15 pt-12">
            <div className="font-mono-display text-[10px] lowercase tracking-spaced text-foreground/50 mb-6">
              [ other work ]
            </div>
            <div className="grid md:grid-cols-3 gap-4">
              {others.map((o) => (
                <Link
                  key={o.slug}
                  to={`/results/${o.slug}`}
                  className="group border border-foreground/15 rounded-xl p-5 hover:border-primary transition-colors"
                >
                  <div className="font-mono-display text-[10px] lowercase tracking-spaced text-primary mb-2">
                    {o.metric}
                  </div>
                  <div className="font-display text-2xl lowercase text-foreground group-hover:italic transition-all">
                    {getAnonTitle(o.slug, o.industry)}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </article>

      <Footer />
    </div>
  );
};

export default CaseStudyDetail;
