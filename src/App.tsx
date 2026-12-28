import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Results from "./pages/Results";
import ResultDetail from "./pages/CaseStudyDetail";
import { ThemeProvider } from "./components/ThemeProvider";
import { ConnectAuthProvider } from "./contexts/ConnectAuth";
import { ProtectedRoute } from "./components/connect/ProtectedRoute";
import ConnectAuth from "./pages/connect/ConnectAuth";
import ConnectIndex from "./pages/connect/ConnectIndex";
import ConnectLanding from "./pages/connect/ConnectLanding";
import InfluencerPortal from "./pages/connect/InfluencerPortal";
import BrandPortal from "./pages/connect/BrandPortal";
import AdminPortal from "./pages/connect/AdminPortal";
import AdminAuth from "./pages/connect/AdminAuth";

const queryClient = new QueryClient();

const ScrollToTop = () => {
  const location = useLocation();
  useEffect(() => {
    if (location.pathname.startsWith("/connect")) return;
    const target = (location.state as { scrollTo?: string } | null)?.scrollTo;
    if (target) {
      const tryScroll = (attempt = 0) => {
        const el = document.getElementById(target);
        if (el) el.scrollIntoView({ block: "start" });
        else if (attempt < 10) requestAnimationFrame(() => tryScroll(attempt + 1));
        else window.scrollTo(0, 0);
      };
      tryScroll();
      return;
    }
    window.scrollTo(0, 0);
  }, [location.pathname, location.state]);
  return null;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
                <BrowserRouter basename="/rhaus/">
          <ConnectAuthProvider>
            <ScrollToTop />
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/results" element={<Results />} />
              <Route path="/results/:slug" element={<ResultDetail />} />

              {/* Revenhaus Connect portal */}
              <Route path="/connect/auth" element={<ConnectAuth />} />
              <Route path="/connect" element={<ConnectLanding />} />
              <Route path="/connect/route" element={<ConnectIndex />} />
              <Route element={<ProtectedRoute allow={["influencer"]} />}>
                <Route path="/connect/influencer/*" element={<InfluencerPortal />} />
              </Route>
              <Route element={<ProtectedRoute allow={["brand"]} />}>
                <Route path="/connect/brand/*" element={<BrandPortal />} />
              </Route>
              <Route path="/connect/admin/login" element={<AdminAuth />} />
              <Route element={<ProtectedRoute allow={["admin"]} />}>
                <Route path="/connect/admin/*" element={<AdminPortal />} />
              </Route>

              <Route path="*" element={<NotFound />} />
            </Routes>
          </ConnectAuthProvider>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
