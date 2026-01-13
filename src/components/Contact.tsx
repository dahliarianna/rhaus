import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ArrowRight, Mail, Phone, MapPin } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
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
    <section id="contact" className="py-24 bg-charcoal relative">
      <div className="absolute inset-0 bg-gradient-radial opacity-30" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-gold text-sm font-semibold tracking-wider uppercase">
              Get In Touch
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-bold mt-4 mb-6">
              Ready to <span className="text-gradient-gold">Transform</span> Your Brand?
            </h2>
            <p className="text-muted-foreground text-lg mb-10 leading-relaxed">
              Let's discuss how Brand Precision can help you achieve extraordinary 
              results. Schedule a consultation with our team today.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center">
                  <Mail className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Email Us</p>
                  <p className="text-foreground font-medium">hello@brandprecision.com</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center">
                  <Phone className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Call Us</p>
                  <p className="text-foreground font-medium">+1 (555) 123-4567</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Visit Us</p>
                  <p className="text-foreground font-medium">New York, NY</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="bg-card border border-border/50 rounded-2xl p-8 shadow-card">
              <div className="grid sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm text-muted-foreground mb-2">
                    First Name
                  </label>
                  <Input
                    required
                    placeholder="John"
                    className="bg-secondary border-border focus:border-gold"
                  />
                </div>
                <div>
                  <label className="block text-sm text-muted-foreground mb-2">
                    Last Name
                  </label>
                  <Input
                    required
                    placeholder="Doe"
                    className="bg-secondary border-border focus:border-gold"
                  />
                </div>
              </div>
              
              <div className="mb-4">
                <label className="block text-sm text-muted-foreground mb-2">
                  Email
                </label>
                <Input
                  type="email"
                  required
                  placeholder="john@company.com"
                  className="bg-secondary border-border focus:border-gold"
                />
              </div>
              
              <div className="mb-4">
                <label className="block text-sm text-muted-foreground mb-2">
                  Company
                </label>
                <Input
                  placeholder="Your Company"
                  className="bg-secondary border-border focus:border-gold"
                />
              </div>
              
              <div className="mb-6">
                <label className="block text-sm text-muted-foreground mb-2">
                  Message
                </label>
                <Textarea
                  required
                  placeholder="Tell us about your project..."
                  rows={4}
                  className="bg-secondary border-border focus:border-gold resize-none"
                />
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-gold text-primary-foreground font-semibold py-6 shadow-gold hover:opacity-90 transition-all group"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
