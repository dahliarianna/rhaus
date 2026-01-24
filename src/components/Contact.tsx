import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Message Sent!",
        description: "We'll get back to you within 24 hours.",
      });
      (e.target as HTMLFormElement).reset();
    }, 1000);
  };

  return (
    <section id="contact" className="py-32 bg-background relative overflow-hidden">
      {/* Giant background text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <span className="text-[25vw] font-display font-bold text-foreground/[0.02] uppercase tracking-tighter select-none">
          TALK
        </span>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-gold text-sm font-bold tracking-[0.3em] uppercase block mb-4">
            [Contact]
          </span>
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold uppercase tracking-tighter">
            Be bold.
            <span className="text-gradient-gold"> Let's talk.</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left - Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <p className="text-xl md:text-2xl text-foreground leading-relaxed">
              Ready to transform your brand? Let's discuss how we can help you achieve extraordinary results.
            </p>

            <div className="space-y-6 pt-8">
              {[
                { label: "Email", value: "hello@brandprecision.com", href: "mailto:hello@brandprecision.com" },
                { label: "Phone", value: "+1 (555) 123-4567", href: "tel:+15551234567" },
                { label: "Location", value: "New York, NY", href: "#" },
              ].map((item, index) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="group flex items-center justify-between border-b border-border/30 pb-6 cursor-pointer"
                >
                  <div>
                    <span className="text-xs text-muted-foreground uppercase tracking-widest block mb-1">
                      {item.label}
                    </span>
                    <span className="text-xl md:text-2xl font-display font-medium text-foreground group-hover:text-gold transition-colors">
                      {item.value}
                    </span>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-gold group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Right - Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs text-muted-foreground uppercase tracking-widest mb-3">
                    First Name *
                  </label>
                  <Input
                    required
                    placeholder="John"
                    className="bg-transparent border-0 border-b border-border/50 rounded-none px-0 py-4 text-lg focus:border-gold focus-visible:ring-0 placeholder:text-muted-foreground/50"
                  />
                </div>
                <div>
                  <label className="block text-xs text-muted-foreground uppercase tracking-widest mb-3">
                    Last Name *
                  </label>
                  <Input
                    required
                    placeholder="Doe"
                    className="bg-transparent border-0 border-b border-border/50 rounded-none px-0 py-4 text-lg focus:border-gold focus-visible:ring-0 placeholder:text-muted-foreground/50"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-xs text-muted-foreground uppercase tracking-widest mb-3">
                  Email *
                </label>
                <Input
                  type="email"
                  required
                  placeholder="john@company.com"
                  className="bg-transparent border-0 border-b border-border/50 rounded-none px-0 py-4 text-lg focus:border-gold focus-visible:ring-0 placeholder:text-muted-foreground/50"
                />
              </div>
              
              <div>
                <label className="block text-xs text-muted-foreground uppercase tracking-widest mb-3">
                  Company
                </label>
                <Input
                  placeholder="Your Company"
                  className="bg-transparent border-0 border-b border-border/50 rounded-none px-0 py-4 text-lg focus:border-gold focus-visible:ring-0 placeholder:text-muted-foreground/50"
                />
              </div>
              
              <div>
                <label className="block text-xs text-muted-foreground uppercase tracking-widest mb-3">
                  Tell us why you want to go bold *
                </label>
                <Textarea
                  required
                  placeholder="Tell us about your project..."
                  rows={4}
                  className="bg-transparent border-0 border-b border-border/50 rounded-none px-0 py-4 text-lg focus:border-gold focus-visible:ring-0 resize-none placeholder:text-muted-foreground/50"
                />
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gold hover:bg-gold-light text-background font-bold uppercase tracking-wider text-lg py-8 mt-8 group"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-2 transition-transform" />
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
