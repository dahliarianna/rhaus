import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Calendar, X } from "lucide-react";

const FloatingCTA = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show after scrolling past the hero section (roughly 500px)
      const scrolled = window.scrollY > 500;
      setIsVisible(scrolled && !isDismissed);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isDismissed]);

  const handleDismiss = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsDismissed(true);
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 100, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 100, scale: 0.8 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          className="fixed bottom-6 right-6 z-50"
        >
          <div className="relative group">
            {/* Glow effect */}
            <div className="absolute inset-0 bg-gold/30 rounded-full blur-xl group-hover:bg-gold/50 transition-all duration-300" />
            
            {/* Main button */}
            <a
              href="#contact"
              className="relative flex items-center gap-3 px-6 py-4 bg-gradient-to-r from-gold to-gold-light text-charcoal font-semibold rounded-full shadow-2xl shadow-gold/30 hover:shadow-gold/50 transition-all duration-300 group-hover:scale-105"
            >
              <Calendar className="w-5 h-5" />
              <span className="hidden sm:inline">Book a Call</span>
              <span className="sm:hidden">Book</span>
            </a>

            {/* Dismiss button */}
            <button
              onClick={handleDismiss}
              className="absolute -top-2 -right-2 w-6 h-6 bg-charcoal border border-gold/30 rounded-full flex items-center justify-center text-foreground/60 hover:text-foreground hover:border-gold/50 transition-all duration-200"
              aria-label="Dismiss"
            >
              <X className="w-3 h-3" />
            </button>

            {/* Pulse animation */}
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute inset-0 rounded-full border-2 border-gold/30"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default FloatingCTA;
