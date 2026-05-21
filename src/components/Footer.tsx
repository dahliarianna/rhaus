import { useState } from "react";
import { Link } from "react-router-dom";
import { Linkedin, Instagram, Twitter, ArrowUpRight } from "lucide-react";

const Footer = () => {
  const year = new Date().getFullYear();
  const [showTerms, setShowTerms] = useState(false);

  const scrollTo = (id: string) => {
    if (window.location.pathname === "/") {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    } else {
      window.location.href = `/#${id}`;
    }
  };

  const whoWeServe = [
    "Consumer Goods",
    "Entertainment",
    "Financial Services",
    "Healthcare",
    "Legal",
    "Nonprofit",
    "SaaS & Startups",
    "Luxury Beauty",
    "Home Services",
    "Medical Aesthetics",
    "Premium Dental",
    "Exotic Auto",
    "Hospitality",
    "Real Estate",
  ];

  const services = [
    { label: "Media Ads", id: "services" },
    { label: "Social Media", id: "services" },
    { label: "SEO & Content", id: "services" },
    { label: "Web Design", id: "services" },
    { label: "Brand Strategy", id: "services" },
    { label: "Video & Production", id: "services" },
    { label: "Growth Analytics", id: "services" },
    { label: "Marketing Ops", id: "services" },
    { label: "Consulting", id: "services" },
    { label: "Financing", id: "services" },
    { label: "PR & Influence", id: "services" },
    { label: "Full Service", id: "services" },
  ];

  const company = [
    { label: "About Us", id: "about" },
    { label: "Services", id: "services" },
    { label: "Results", id: "case-studies" },
    { label: "Contact", id: "contact" },
    { label: "Careers", href: "#contact" },
  ];

  const resources = [
    { label: "Insights", href: "/forum" },
    { label: "Case Studies", id: "case-studies" },
    { label: "FAQ", id: "faq" },
    { label: "Process", id: "process" },
    { label: "Testimonials", id: "testimonials" },
  ];

  return (
    <footer className="bg-foreground text-background pt-20 pb-10">
      <div className="container mx-auto px-6">
        {/* CTA header */}
        <div className="mb-16">
          <div className="flex items-center gap-2 mb-8">
            <span className="w-3 h-3 rounded-full bg-primary" />
            <span className="font-display text-3xl lowercase">revenhaus</span>
          </div>
          <h3 className="font-display text-5xl md:text-7xl lowercase leading-[0.95] mb-8">
            ready to <em className="italic text-primary">illuminate</em>
            <br />
            your brand?
          </h3>
          <a
            href="/#contact"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("contact");
            }}
            className="group inline-flex items-center gap-3 bg-primary text-primary-foreground px-7 py-4 rounded-full lowercase text-sm hover:bg-background hover:text-foreground transition-colors"
          >
            get started
            <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform" />
          </a>
        </div>

        {/* Multi-column link grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-10 mb-20">
          {/* Who We Serve */}
          <div className="col-span-2 md:col-span-3 lg:col-span-2">
            <h4 className="font-mono-display text-xs lowercase tracking-spaced text-background/60 mb-5">
              [ who we serve ]
            </h4>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5">
              {whoWeServe.map((item) => (
                <li key={item} className="lowercase text-background/80 text-sm">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-mono-display text-xs lowercase tracking-spaced text-background/60 mb-5">
              [ services ]
            </h4>
            <ul className="space-y-2.5">
              {services.map((s) => (
                <li key={s.label}>
                  <button
                    onClick={() => scrollTo(s.id)}
                    className="lowercase text-background/80 hover:text-primary transition-colors text-sm"
                  >
                    {s.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-mono-display text-xs lowercase tracking-spaced text-background/60 mb-5">
              [ company ]
            </h4>
            <ul className="space-y-2.5">
              {company.map((c) => (
                <li key={c.label}>
                  {c.id ? (
                    <button
                      onClick={() => scrollTo(c.id)}
                      className="lowercase text-background/80 hover:text-primary transition-colors text-sm"
                    >
                      {c.label}
                    </button>
                  ) : (
                    <a
                      href={c.href}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollTo("contact");
                      }}
                      className="lowercase text-background/80 hover:text-primary transition-colors text-sm"
                    >
                      {c.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-mono-display text-xs lowercase tracking-spaced text-background/60 mb-5">
              [ resources ]
            </h4>
            <ul className="space-y-2.5">
              {resources.map((r) => (
                <li key={r.label}>
                  {r.href ? (
                    <Link
                      to={r.href}
                      className="lowercase text-background/80 hover:text-primary transition-colors text-sm"
                    >
                      {r.label}
                    </Link>
                  ) : (
                    <button
                      onClick={() => scrollTo(r.id!)}
                      className="lowercase text-background/80 hover:text-primary transition-colors text-sm"
                    >
                      {r.label}
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-mono-display text-xs lowercase tracking-spaced text-background/60 mb-5">
              [ contact ]
            </h4>
            <ul className="space-y-2.5 text-background/80 lowercase text-sm mb-6">
              <li>support@revenhaus.co</li>
              <li>+1 (281) 236-2660</li>
              <li>houston, tx</li>
            </ul>
            <h4 className="font-mono-display text-xs lowercase tracking-spaced text-background/60 mb-3">
              [ follow ]
            </h4>
            <div className="flex gap-3">
              {[Linkedin, Instagram, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-full border border-background/30 flex items-center justify-center hover:bg-primary hover:border-primary transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Guarantee banner */}
        <div className="mb-16 border border-background/20 rounded-2xl p-8 md:p-10">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <div className="font-mono-display text-xs lowercase tracking-spaced text-primary mb-3">
                [ our promise ]
              </div>
              <p className="font-display text-3xl md:text-5xl lowercase text-background leading-tight">
                guarantee results or <em className="italic text-primary">we work for free</em>
              </p>
            </div>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="group inline-flex items-center gap-3 bg-background text-foreground px-7 py-4 rounded-full lowercase text-sm hover:bg-primary hover:text-primary-foreground transition-colors shrink-0"
            >
              claim your guarantee
              <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform" />
            </a>
          </div>
        </div>

        {/* Giant wordmark — scrolling */}
        <div className="border-t border-background/15 pt-10">
          <div className="overflow-hidden">
            <div
              className="flex whitespace-nowrap animate-[marquee_30s_linear_infinite] font-display text-[22vw] leading-none lowercase tracking-tighter text-background/95"
              style={{ willChange: "transform" }}
            >
              <span className="pr-[0.15em]">revenhaus<span className="text-primary">.</span></span>
              <span className="pr-[0.15em]">revenhaus<span className="text-primary">.</span></span>
              <span className="pr-[0.15em]">revenhaus<span className="text-primary">.</span></span>
              <span className="pr-[0.15em]">revenhaus<span className="text-primary">.</span></span>
            </div>
          </div>
        </div>

        {/* Hidden terms & conditions */}
        {showTerms && (
          <div className="mb-10 border border-background/15 rounded-xl p-6 md:p-8 text-background/70 text-sm leading-relaxed space-y-4">
            <h4 className="font-display text-xl lowercase text-background mb-4">terms & conditions</h4>
            <p>By engaging Revenhaus for marketing services, the client agrees to the following terms.</p>
            <p>All fees are outlined in the signed proposal. Payment is due according to the schedule provided.</p>
            <p>The client agrees to provide necessary assets, access, and feedback in a timely manner.</p>
            <p>Revenhaus reserves the right to pause work if payment is more than 14 days overdue.</p>
            <p>Either party may terminate with 30 days written notice.</p>
            {/* <p className="text-background/40">
              guarantee results in 90 days or we work for free for 1 month.
            </p> */}
          </div>
        )}

        <div className="mt-10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono-display lowercase tracking-spaced text-background/50">
          <span>© {year} revenhaus. all rights reserved.</span>
          <div className="flex gap-6">
            <a href="#" className="hover:text-background">privacy</a>
            <button
              onClick={() => setShowTerms(!showTerms)}
              className="hover:text-background lowercase"
            >
              {showTerms ? "close terms" : "terms"}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
