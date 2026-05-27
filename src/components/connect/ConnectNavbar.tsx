import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import ThemeToggle from "../ThemeToggle";

const ConnectNavbar = () => {
  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 bg-background/85 backdrop-blur-md border-b border-foreground/10"
    >
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        {/* Connect Logo — single element: "revenhaus" with "connect" in orange, smaller, raised */}
        <Link to="/connect" className="flex items-center gap-2 group">
          <span className="w-2.5 h-2.5 rounded-full bg-primary" />
          <span className="font-display text-2xl text-foreground tracking-tight lowercase inline-flex items-baseline gap-1.5">
            revenhaus
            <span className="text-primary text-[0.5rem] font-semibold tracking-wider uppercase relative -top-2">
              connect
            </span>
          </span>
        </Link>

        {/* Right side */}
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link
            to="/"
            title="Back to revenhaus.co"
            className="hidden md:inline-flex items-center gap-1.5 text-xs text-foreground/40 hover:text-foreground/70 transition-colors"
          >
            <ExternalLink className="w-3 h-3" />
            revenhaus.co
          </Link>
        </div>
      </div>
    </motion.nav>
  );
};

export default ConnectNavbar;
