import { useState } from "react";
import { Linkedin, Instagram, Twitter, ArrowUpRight } from "lucide-react";

const Footer = () => {
  const year = new Date().getFullYear();
  const [showTerms, setShowTerms] = useState(false);

  return (
    <footer className="bg-foreground text-background pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-10 mb-16">
          <div className="lg:col-span-6">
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
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="group inline-flex items-center gap-3 bg-primary text-primary-foreground px-7 py-4 rounded-full lowercase text-sm hover:bg-background hover:text-foreground transition-colors"
            >
              get started
              <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform" />
            </a>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-mono-display text-xs lowercase tracking-spaced text-background/60 mb-5">
              [ navigate ]
            </h4>
            <ul className="space-y-3">
              {[
                { label: "about", id: "about" },
                { label: "services", id: "services" },
                { label: "cases", id: "case-studies" },
              ].map((l) => (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    className="lowercase text-background/80 hover:text-primary transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-mono-display text-xs lowercase tracking-spaced text-background/60 mb-5">
              [ contact ]
            </h4>
            <ul className="space-y-3 text-background/80 lowercase">
              <li>hello@revenhaus.com</li>
              <li>+1 (555) 123-4567</li>
              <li>houston, tx</li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-mono-display text-xs lowercase tracking-spaced text-background/60 mb-5">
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
            <p>by engaging revenhaus for marketing services, the client agrees to the following terms.</p>
            <p>all fees are outlined in the signed proposal. payment is due according to the schedule provided.</p>
            <p>the client agrees to provide necessary assets, access, and feedback in a timely manner.</p>
            <p>revenhaus reserves the right to pause work if payment is more than 14 days overdue.</p>
            <p>either party may terminate with 30 days written notice.</p>
            <p className="text-background/40">
              guarantee results in 90 days or we work for free for 1 month.
            </p>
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
