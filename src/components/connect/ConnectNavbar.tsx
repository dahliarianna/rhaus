import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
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
            <span className="text-primary text-[0.6rem] font-semibold tracking-wider uppercase relative -top-2">
              connect
            </span>
          </span>
        </Link>

        {/* Right side — back to main site + theme toggle */}
        <div className="flex items-center gap-4">
          <ThemeToggle />
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm lowercase text-foreground/60 hover:text-foreground transition-colors font-mono-display tracking-spaced"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            revenhaus.co
          </Link>
        </div>
      </div>
    </motion.nav>
  );
};

export default ConnectNavbar;
