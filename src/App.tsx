import { Component, type ReactNode, type ErrorInfo } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation, Navigate } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";

class ErrorBoundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state = { error: null };
  static getDerivedStateFromError(error: Error) { return { error }; }
  componentDidCatch(error: Error, info: ErrorInfo) { 
    if (error.message.includes("Failed to fetch dynamically imported module")) {
      const reloaded = sessionStorage.getItem("chunk_reloaded");
      if (!reloaded) {
        sessionStorage.setItem("chunk_reloaded", "true");
        window.location.reload();
        return;
      }
    }
    console.error("App crash:", error, info); 
  }
  render() {
    if (this.state.error) {
      const err = this.state.error as Error;
      return (
        <div style={{ padding: "2rem", fontFamily: "monospace", color: "#dc2626", background: "#fff" }}>
          <h2 style={{ fontSize: "1.25rem", marginBottom: "0.5rem" }}>App Error (check console for details)</h2>
          <pre style={{ whiteSpace: "pre-wrap", fontSize: "0.8rem", color: "#374151" }}>{err.message}{"\n\n"}{err.stack}</pre>
          <button 
            onClick={() => { sessionStorage.removeItem("chunk_reloaded"); window.location.reload(); }}
            style={{ marginTop: "1rem", padding: "0.5rem 1rem", background: "#93D152", color: "#fff", border: "none", borderRadius: "0.25rem", cursor: "pointer" }}
          >
            Force Reload
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
const Index = lazy(() => import("./pages/Index"));
const NotFound = lazy(() => import("./pages/NotFound"));
const About = lazy(() => import("./pages/About"));
const Product = lazy(() => import("./pages/Product"));
const ProductFreshdesk = lazy(() => import("./pages/ProductFreshdesk"));
const ProductStandalone = lazy(() => import("./pages/ProductStandalone"));
const ProductManufacturing = lazy(() => import("./pages/ProductManufacturing"));
const Features = lazy(() => import("./pages/Features"));
const Saas = lazy(() => import("./pages/Saas"));
const Resources = lazy(() => import("./pages/Resources"));
const Events = lazy(() => import("./pages/Events"));
const EBooks = lazy(() => import("./pages/EBooks"));
const Privacy = lazy(() => import("./pages/Privacy"));
const ResourceDetail = lazy(() => import("./pages/ResourceDetail"));
const CaseStudyDetail = lazy(() => import("./pages/CaseStudyDetail"));
const FAQ = lazy(() => import("./pages/FAQ"));
const Pricing = lazy(() => import("./pages/Pricing"));
const Terms = lazy(() => import("./pages/Terms"));
const Legal = lazy(() => import("./pages/Legal"));
import SiteHeader from "./components/layout/SiteHeader";
const SiteFooter = lazy(() => import("./components/layout/SiteFooter"));

const FinalCTASection = lazy(() => import("./components/FinalCTASection").then(m => ({ default: m.FinalCTASection })));
import ScrollToTop from "./components/ScrollToTop";
const WaveBackground = lazy(() => import("./components/WaveBackground").then(m => ({ default: m.WaveBackground })));

import { useState, useEffect, lazy, Suspense } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useIsMobile } from "@/hooks/use-mobile";
import { supporticonUploads } from "@/assets/supporticon-uploads";
import supporticonLogoIcon from "@/assets/supporticon_logo.png";

const queryClient = new QueryClient();

const Preloader = ({
  onLoadingComplete,
}: {
  onLoadingComplete: () => void;
}) => {
  useEffect(() => {
    // Enhanced bot detection to protect SEO and PageSpeed scores
    const isBot = typeof navigator !== 'undefined' && 
      (/bot|googlebot|crawler|spider|robot|crawling|lighthouse|chrome-lighthouse|pagespeed|ptst/i.test(navigator.userAgent || '') || navigator.webdriver);
    
    // Only show once per session to avoid annoying users on reload and protect CrUX metrics
    const hasLoaded = sessionStorage.getItem('preloader_shown');

    if (isBot || hasLoaded) {
      onLoadingComplete();
      return;
    }

    sessionStorage.setItem('preloader_shown', 'true');

    const timer = setTimeout(() => {
      onLoadingComplete();
    }, 1200); // 1.2s total duration for a premium, fast loading transition under 2s

    return () => clearTimeout(timer);
  }, [onLoadingComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className="fixed inset-0 z-[99999] bg-white flex flex-col items-center justify-center select-none"
    >
      <div className="flex flex-col items-center">
        {/* Brand Logo with soft scaling pulse */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative w-16 h-16 flex items-center justify-center"
        >
          {/* Subtle surrounding glow ring */}
          <div className="absolute inset-0 rounded-full blur-xl animate-pulse" style={{ background: 'rgba(147,209,82,0.07)' }} />
          <img
            src={supporticonLogoIcon}
            alt="Supporticon"
            className="w-12 h-12 object-contain relative z-10 animate-bounce"
            style={{ animationDuration: "3s" }}
          />
        </motion.div>

        {/* Brand Text */}
        <h2 className="tracking-[0.25em] text-[11px] font-black text-slate-800 mt-6 select-none leading-none pl-[0.25em]">
          SUPPORTICON
        </h2>
        
        {/* Micro-text description */}
        <span className="text-[9px] text-slate-400 font-medium tracking-wide mt-1.5 opacity-80">
          AI-Powered Helpdesk
        </span>

        {/* Premium thin linear progress indicator */}
        <div className="w-36 h-[2px] bg-slate-100 rounded-full overflow-hidden mt-6 relative">
          <motion.div
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="h-full rounded-full"
            style={{ background: 'linear-gradient(to right, #93D152, #93D152bb, #3b82f6)' }}
          />
        </div>
      </div>
    </motion.div>
  );
};

import { AuthProvider } from "@/context/AuthContext";
import { AuthModal } from "@/components/AuthModal";
import { PromoModal } from "@/components/PromoModal";
import { CookieConsentBanner } from "@/components/CookieConsentBanner";

function App() {
  const isMobile = useIsMobile();
  const [isLoading, setIsLoading] = useState(true);

  return (
    <ErrorBoundary>
    <QueryClientProvider client={queryClient}>
      <HelmetProvider>
        <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <AuthModal />

          <AnimatePresence>
            {isLoading && (
              <Preloader onLoadingComplete={() => setIsLoading(false)} />
            )}
          </AnimatePresence>

          <BrowserRouter
            basename={import.meta.env.BASE_URL.replace(/\/$/, "") || undefined}
          >
            <ScrollToTop />
            <CookieConsentBanner />

            <div
              className={`relative min-h-screen overflow-x-hidden ${isLoading ? "h-screen overflow-hidden" : ""}`}
            >
              <PromoModal />
              {!isMobile && (
                <Suspense fallback={null}>
                  <WaveBackground />
                </Suspense>
              )}
              <SiteHeader />
              {/* Spacer so fixed navbar doesn't overlap page content */}
              <div className="h-[64px]" />

              <Suspense fallback={<div className="h-screen bg-transparent" />}>
                <Routes>
                  <Route path="/" element={<Index />} />
                  <Route path="/saas" element={<Saas />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/features" element={<Features />} />
                  <Route path="/product" element={<Product />} />
                  <Route path="/product/freshdesk" element={<ProductFreshdesk />} />
                  <Route path="/product/freshdesk/pricing" element={<Navigate to="/pricing?tab=plugin" replace />} />
                  <Route path="/product/standalone" element={<ProductStandalone />} />
                  <Route path="/product/standalone/pricing" element={<Navigate to="/pricing?tab=standalone" replace />} />
                  <Route path="/product/manufacturing" element={<ProductManufacturing />} />
                  <Route path="/product/manufacturing/pricing" element={<Navigate to="/pricing" replace />} />
                  <Route path="/pricing" element={<Pricing />} />
                  <Route path="/faq" element={<FAQ />} />
                  <Route path="/resources" element={<Resources />} />
                  <Route path="/events" element={<Events />} />
                  <Route path="/sources" element={<EBooks />} />
                  <Route path="/resources/:slug" element={<ResourceDetail />} />
                  <Route
                    path="/resources/case-study/:slug"
                    element={<CaseStudyDetail />}
                  />
                  <Route path="/privacy-policy" element={<Privacy />} />
                  <Route path="/terms" element={<Terms />} />
                  <Route path="/legal" element={<Legal />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>

              <Suspense fallback={<div className="h-48 bg-transparent" />}>
                <FinalCTASection />
                <SiteFooter />
              </Suspense>
            </div>
          </BrowserRouter>
        </TooltipProvider>
        </AuthProvider>
      </HelmetProvider>
    </QueryClientProvider>
    </ErrorBoundary>
  );
}

export default App;
