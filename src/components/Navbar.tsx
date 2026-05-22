import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const scrollToSection = (id: string) => {
    if (window.location.pathname !== "/") {
      navigate("/#" + id);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
    setIsOpen(false);
  };

  const navItems = [
    { label: "about", id: "about" },
    { label: "services", id: "services" },
    { label: "contact", id: "contact" },
  ];

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 2.4 }}
      className="fixed top-0 left-0 right-0 z-50 bg-background/85 backdrop-blur-md border-b border-foreground/10"
    >
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-2 group"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-primary" />
          <span className="font-display text-2xl text-foreground tracking-tight lowercase">
            revenhaus
          </span>
        </button>

        {/* <div className="hidden md:flex items-center gap-10">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="text-sm lowercase text-foreground/70 hover:text-foreground transition-colors font-mono-display tracking-spaced"
            >
              {item.label}
            </button>
          ))}
          <Link
            to="/forum"
            className="text-sm lowercase text-foreground/70 hover:text-foreground transition-colors font-mono-display tracking-spaced"
          >
            forum
          </Link>
        </div> */}

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <button
            onClick={() => scrollToSection("contact")}
            className="hidden md:inline-flex items-center gap-2 bg-foreground text-background px-5 py-2.5 rounded-full text-sm lowercase font-medium hover:bg-primary hover:text-primary-foreground transition-colors group"
          >
            get started
            <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform" />
          </button>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-foreground"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-background border-t border-foreground/10 overflow-hidden"
          >
            <div className="container mx-auto px-6 py-8 flex flex-col gap-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="text-left font-display text-4xl text-foreground hover:text-primary transition-colors py-3 border-b border-foreground/10 lowercase"
                >
                  {item.label}
                </button>
              ))}
              <Link
                to="/results"
                onClick={() => setIsOpen(false)}
                className="text-left font-display text-4xl text-foreground hover:text-primary transition-colors py-3 border-b border-foreground/10 lowercase"
              >
                results
              </Link>
              <Link
                to="/forum"
                onClick={() => setIsOpen(false)}
                className="text-left font-display text-4xl text-foreground hover:text-primary transition-colors py-3 border-b border-foreground/10 lowercase"
              >
                forum
              </Link>
              <button
                onClick={() => scrollToSection("contact")}
                className="mt-6 inline-flex items-center justify-center gap-2 bg-foreground text-background px-6 py-4 rounded-full lowercase"
              >
                get started <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
