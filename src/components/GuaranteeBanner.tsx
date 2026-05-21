import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const GuaranteeBanner = () => {
  return (
    <section className="py-10 md:py-16 bg-background">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="border border-foreground/20 rounded-2xl p-8 md:p-12"
        >
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="space-y-4">
              <div className="font-mono-display text-xs lowercase tracking-spaced text-primary">
                [ our promise ]
              </div>
              <p className="font-display text-3xl md:text-5xl text-foreground leading-tight max-w-xl">
                Guaranteed results or{" "}
                <em className="italic text-primary">we work for free</em>
              </p>
            </div>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="group inline-flex items-center gap-3 bg-background text-foreground px-7 py-4 rounded-full lowercase border border-foreground/20 text-sm hover:bg-primary hover:text-primary-foreground transition-colors shrink-0"
            >
              claim your guarantee
              <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default GuaranteeBanner;
