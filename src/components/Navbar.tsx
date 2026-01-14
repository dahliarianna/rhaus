import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const Navbar = () => {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-background/80 border-b border-border/50"
    >
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl font-display font-bold text-gradient-gold">Brand</span>
          <span className="text-2xl font-display font-bold text-foreground">Precision</span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          <button
            onClick={() => scrollToSection("services")}
            className="text-muted-foreground hover:text-foreground transition-colors font-medium"
          >
            Services
          </button>
          <button
            onClick={() => scrollToSection("case-studies")}
            className="text-muted-foreground hover:text-foreground transition-colors font-medium"
          >
            Case Studies
          </button>
          <button
            onClick={() => scrollToSection("about")}
            className="text-muted-foreground hover:text-foreground transition-colors font-medium"
          >
            About
          </button>
          <button
            onClick={() => scrollToSection("contact")}
            className="text-muted-foreground hover:text-foreground transition-colors font-medium"
          >
            Contact
          </button>
        </div>

        <Button
          onClick={() => scrollToSection("contact")}
          className="bg-gradient-gold text-primary-foreground font-semibold shadow-gold hover:opacity-90 transition-opacity"
        >
          Get Started
        </Button>
      </div>
    </motion.nav>
  );
};

export default Navbar;
