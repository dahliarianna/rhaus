import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      toast({ title: "message sent", description: "we'll be in touch within 24 hours." });
      (e.target as HTMLFormElement).reset();
    }, 900);
  };

  return (
    <section id="contact" className="py-24 md:py-40 bg-background">
      <div className="container mx-auto px-6">
        <div className="flex items-center gap-3 mb-8 font-mono-display text-xs lowercase tracking-spaced text-foreground/60">
          <span className="w-2 h-2 rounded-full bg-primary" />
          <span>[ contact us ]</span>
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-[18vw] sm:text-[14vw] lg:text-[8vw] leading-[0.95] lowercase text-foreground tracking-tight mb-12 md:mb-20"
        >
          let's <em className="italic text-primary">talk</em>
        </motion.h2>

        {/* Calendly booking */}
        <div className="mb-16 md:mb-24">
          <div className="flex items-center gap-3 mb-4 font-mono-display text-xs lowercase tracking-spaced text-foreground/60">
            <span className="w-2 h-2 rounded-full bg-primary" />
            <span>[ book a call ]</span>
          </div>
          <p className="font-display text-2xl md:text-4xl lowercase text-foreground mb-6">
            pick a time that works — <em className="italic text-primary">no forms required</em>.
          </p>
          <div className="rounded-2xl overflow-hidden border border-foreground/15 bg-background">
            <iframe
              src="https://calendly.com/revenhaus/intro?hide_landing_page_details=1&hide_gdpr_banner=1"
              title="Book a call with Revenhaus"
              className="w-full h-[680px] md:h-[720px]"
              loading="lazy"
            />
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          <div className="lg:col-span-5 space-y-10">
            <div className="inline-flex items-center gap-3 bg-primary/10 border border-primary/30 rounded-full px-5 py-2.5">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="font-mono-display text-xs lowercase tracking-spaced text-primary">
                guarantee results or we work for free
              </span>
            </div>
            <p className="text-lg text-foreground/80 leading-relaxed">
              tell us about your brand. we'll come back within 24 hours with a thought,
              a question, or a calendar link.
            </p>

            <div className="space-y-px bg-foreground/15 border border-foreground/15">
              {[
                { label: "[ email ]", value: "hello@revenhaus.com", href: "mailto:hello@revenhaus.com" },
                { label: "[ phone ]", value: "+1 (555) 123-4567", href: "tel:+15551234567" },
                { label: "[ studio ]", value: "new york, ny", href: "#" },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="bg-background flex items-center justify-between p-6 group hover:bg-primary/5 transition-colors"
                >
                  <div>
                    <div className="font-mono-display text-xs lowercase tracking-spaced text-foreground/60 mb-1">
                      {item.label}
                    </div>
                    <div className="font-display text-2xl lowercase text-foreground group-hover:text-primary transition-colors">
                      {item.value}
                    </div>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-foreground/40 group-hover:text-primary group-hover:rotate-45 transition-all" />
                </a>
              ))}
            </div>
          </div>

          <form onSubmit={onSubmit} className="lg:col-span-7 space-y-6">
            <div className="grid sm:grid-cols-2 gap-6">
              <Field label="[ first name ]" name="first" required placeholder="john" />
              <Field label="[ last name ]" name="last" required placeholder="doe" />
            </div>
            <Field label="[ email ]" name="email" type="email" required placeholder="john@brand.com" />
            <Field label="[ company ]" name="company" placeholder="your company" />
            <div>
              <label className="block font-mono-display text-xs lowercase tracking-spaced text-foreground/60 mb-3">
                [ what do you want to build? ]
              </label>
              <textarea
                required
                rows={5}
                placeholder="tell us about your project..."
                className="w-full bg-transparent border-0 border-b border-foreground/30 px-0 py-3 text-lg lowercase placeholder:text-foreground/30 focus:outline-none focus:border-primary transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="group inline-flex items-center gap-3 bg-primary text-primary-foreground px-8 py-5 rounded-full lowercase hover:bg-foreground hover:text-background transition-colors disabled:opacity-50"
            >
              {submitting ? "sending..." : "send message"}
              <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

const Field = ({
  label,
  name,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) => (
  <div>
    <label className="block font-mono-display text-xs lowercase tracking-spaced text-foreground/60 mb-3">
      {label}
    </label>
    <input
      name={name}
      type={type}
      required={required}
      placeholder={placeholder}
      className="w-full bg-transparent border-0 border-b border-foreground/30 px-0 py-3 text-lg lowercase placeholder:text-foreground/30 focus:outline-none focus:border-primary transition-colors"
    />
  </div>
);

export default Contact;
