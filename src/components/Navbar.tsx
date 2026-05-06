import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setIsOpen(false);
  };

  const navItems = [
    { label: "Services", id: "services" },
    { label: "Work", id: "case-studies" },
    { label: "About", id: "about" },
    { label: "Contact", id: "contact" },
  ];

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-sm border-b border-border/20"
    >
      <div className="container mx-auto px-6 py-5 flex items-center justify-between">
        {/* Logo - Bold brutalist style */}
        <motion.div 
          className="flex items-center gap-1 cursor-pointer group"
          whileHover={{ scale: 1.02 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <span className="text-3xl font-display font-bold text-gradient-gold tracking-tighter">RH</span>
          <span className="hidden sm:block text-sm text-muted-foreground uppercase tracking-[0.2em] ml-2">
            Revenhaus
          </span>
        </motion.div>

        {/* Desktop Navigation - Minimal links */}
        <div className="hidden md:flex items-center gap-12">
          {navItems.map((item, index) => (
            <motion.button
              key={item.id}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => scrollToSection(item.id)}
              className="relative text-sm uppercase tracking-[0.15em] text-muted-foreground hover:text-foreground transition-colors font-medium group"
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gold group-hover:w-full transition-all duration-300" />
            </motion.button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Button
            onClick={() => scrollToSection("contact")}
            className="hidden md:inline-flex bg-gradient-gold hover:opacity-90 text-primary-foreground font-bold uppercase tracking-wider text-sm px-6"
          >
            Let's Talk
          </Button>

          {/* Mobile Menu Button - Brutalist */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-foreground border border-border hover:border-gold transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu - Full screen takeover */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden fixed inset-0 top-[73px] bg-background z-40"
          >
            <div className="container mx-auto px-6 py-12 flex flex-col gap-2">
              {navItems.map((item, index) => (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => scrollToSection(item.id)}
                  className="text-left text-4xl font-display font-bold uppercase tracking-tight text-foreground hover:text-gold transition-colors py-4 border-b border-border/30"
                >
                  {item.label}
                </motion.button>
              ))}
              <Button
                onClick={() => scrollToSection("contact")}
                className="w-full bg-gold hover:bg-gold-light text-background font-bold uppercase tracking-wider text-lg py-6 mt-8"
              >
                Let's Talk
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
