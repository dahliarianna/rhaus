import { Linkedin, Twitter, Instagram } from "lucide-react";
import Marquee from "./Marquee";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-background border-t border-border/20">
      {/* Marquee strip */}
      <div className="py-6 border-b border-border/20 overflow-hidden">
        <Marquee 
          items={["LET'S WORK", "TOGETHER", "GET IN TOUCH", "BE BOLD"]}
          direction="right"
          speed={40}
        />
      </div>

      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <span className="text-4xl font-display font-bold text-gradient-gold tracking-tighter">BP</span>
              <span className="text-sm text-muted-foreground uppercase tracking-[0.2em]">Brand Precision</span>
            </div>
            <p className="text-muted-foreground text-lg max-w-md mb-8">
              Strategic marketing for brands that refuse to be ordinary.
            </p>
            <div className="flex items-center gap-4">
              {[
                { icon: Linkedin, href: "#" },
                { icon: Twitter, href: "#" },
                { icon: Instagram, href: "#" },
              ].map((social, index) => (
                <a 
                  key={index}
                  href={social.href}
                  className="w-12 h-12 border border-border/50 flex items-center justify-center text-muted-foreground hover:border-gold hover:text-gold transition-all"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-xs uppercase tracking-widest text-gold font-bold mb-6">[Navigate]</h4>
            <ul className="space-y-4">
              {["Services", "Work", "About", "Contact"].map((link) => (
                <li key={link}>
                  <a 
                    href={`#${link.toLowerCase() === "work" ? "case-studies" : link.toLowerCase()}`}
                    className="text-muted-foreground hover:text-foreground transition-colors uppercase tracking-wider text-sm"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs uppercase tracking-widest text-gold font-bold mb-6">[Contact]</h4>
            <ul className="space-y-4">
              <li>
                <a 
                  href="mailto:hello@brandprecision.com"
                  className="text-muted-foreground hover:text-foreground transition-colors text-sm"
                >
                  hello@brandprecision.com
                </a>
              </li>
              <li>
                <a 
                  href="tel:+15551234567"
                  className="text-muted-foreground hover:text-foreground transition-colors text-sm"
                >
                  +1 (555) 123-4567
                </a>
              </li>
              <li className="text-muted-foreground text-sm">
                New York, NY
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-border/20 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-xs uppercase tracking-widest">
            © {currentYear} Brand Precision. All rights reserved.
          </p>
          <div className="flex items-center gap-8">
            {["Privacy", "Terms"].map((link) => (
              <a 
                key={link}
                href="#"
                className="text-muted-foreground hover:text-foreground transition-colors text-xs uppercase tracking-widest"
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
