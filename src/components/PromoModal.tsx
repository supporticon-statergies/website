import { useState, useEffect, lazy, Suspense, useCallback } from "react";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { useNavigate } from "react-router-dom";
import { X } from "lucide-react";

const RequestDemoDialog = lazy(() => import("@/components/RequestDemoDialog"));

interface PromoTemplate {
  title: string;
  description: string;
  question: string;
  primaryLabel: string;
  secondaryLabel: string;
  secondaryAction: "features" | "close";
}

const TEMPLATES: PromoTemplate[] = [
  {
    title: "Discover what HelpDude can do for your team",
    description: "You’re exploring HelpDude! Discover how our AI-powered features can simplify customer support, automate repetitive tickets, and help your team work smarter.",
    question: "Would you like to see how it works for your business?",
    primaryLabel: "Book a Demo",
    secondaryLabel: "Explore Features",
    secondaryAction: "features",
  },
  {
    title: "Still handling tickets manually?",
    description: "HelpDude’s Autopilot can automatically resolve eligible repetitive tickets, while Copilot assists your support engineers with responses.",
    question: "Want to see how much manual work your team could reduce?",
    primaryLabel: "See It in Action",
    secondaryLabel: "Maybe Later",
    secondaryAction: "close",
  },
  {
    title: "Too many channels, one support team?",
    description: "Manage customer queries from email, WhatsApp, your portal, and web chat with HelpDude.",
    question: "Curious how all your support channels can work together?",
    primaryLabel: "Book a Demo",
    secondaryLabel: "Maybe Later",
    secondaryAction: "close",
  },
  {
    title: "Could HelpDude be the right fit for your company?",
    description: "Every support team is different. Let’s explore how HelpDude can fit your workflow, ticket volume, and customer-support goals.",
    question: "Would you like a personalized walkthrough?",
    primaryLabel: "Schedule a Demo",
    secondaryLabel: "Keep Exploring",
    secondaryAction: "close",
  },
];

// Interval between unexpected pop-ups (default: 3 minutes)
const PROMO_INTERVAL_MS = 3 * 60 * 1000;

const getAssetUrl = (fileName: string) => {
  const clean = fileName.replace(/^\//, "");

  if (typeof window !== "undefined") {
    // Detect GitHub Pages repo subpath (e.g. /website/)
    const pathSegments = window.location.pathname.split("/").filter(Boolean);
    const isGithubIo = window.location.hostname.includes("github.io");

    if (isGithubIo && pathSegments.length > 0) {
      return `/${pathSegments[0]}/${clean}`;
    }

    if (pathSegments.length > 0 && pathSegments[0] === "website") {
      return `/website/${clean}`;
    }
  }

  const base = import.meta.env.BASE_URL || "/";
  const cleanBase = base.endsWith("/") ? base : `${base}/`;
  return `${cleanBase}${clean}`;
};

export function PromoModal() {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [isDemoOpen, setIsDemoOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    // Clear any stale sessionStorage keys from previous versions that blocked pop-ups
    try {
      sessionStorage.removeItem("hd_site_visit_start");
      sessionStorage.removeItem("hd_shown_milestones");
    } catch {
      // ignore
    }

    let intervalMs = PROMO_INTERVAL_MS;

    // Quick test options via URL:
    // e.g. ?promo=1 | 2 | 3 | 4 (shows immediately)
    // or ?promo_sec=10 (test with a 10s timer instead of waiting 3 minutes)
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const promoParam = params.get("promo");
      if (promoParam) {
        const pNum = parseInt(promoParam, 10);
        if (pNum >= 1 && pNum <= TEMPLATES.length) {
          setCurrentIndex(pNum - 1);
        }
        setIsOpen(true);
      }

      const secParam = params.get("promo_sec") || params.get("promo_delay");
      if (secParam) {
        const sec = parseInt(secParam, 10);
        if (!isNaN(sec) && sec > 0) {
          intervalMs = sec * 1000;
          console.log(`[PromoModal] Test mode: timer interval set to ${sec}s`);
        }
      }
    }

    console.log(
      `[PromoModal] Active: next template will appear in ${intervalMs / 1000}s (3 mins)`
    );

    let templateIndex = 0;
    const timer = setInterval(() => {
      console.log(
        `[PromoModal] Triggering template ${templateIndex + 1} of ${TEMPLATES.length}:`,
        TEMPLATES[templateIndex].title
      );
      setCurrentIndex(templateIndex);
      setIsOpen(true);
      templateIndex = (templateIndex + 1) % TEMPLATES.length;
    }, intervalMs);

    // Testing helper in browser console: window.__triggerPromoModal(1 | 2 | 3 | 4)
    (window as any).__triggerPromoModal = (num = 1) => {
      const idx = Math.max(0, Math.min(TEMPLATES.length - 1, num - 1));
      setCurrentIndex(idx);
      setIsOpen(true);
    };

    return () => {
      clearInterval(timer);
    };
  }, []);

  const handleBookDemo = useCallback(() => {
    setIsOpen(false);
    setIsDemoOpen(true);
  }, []);

  const handleClose = useCallback(() => {
    setIsOpen(false);
  }, []);

  const currentTemplate = TEMPLATES[currentIndex];

  const handleSecondaryClick = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    setIsOpen(false);
    if (
      currentTemplate.secondaryAction === "features" ||
      currentTemplate.secondaryLabel.toLowerCase().includes("feature")
    ) {
      navigate("/features");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [currentTemplate, navigate]);

  return (
    <>
      <Dialog
        open={isOpen}
        onOpenChange={(open) => {
          if (!open) handleClose();
        }}
      >
        <DialogContent className="block max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-[560px] overflow-y-auto rounded-2xl border-slate-200 bg-gradient-to-br from-white to-slate-100 p-5 text-left font-normal tracking-normal text-slate-900 shadow-2xl ![font-family:'Inter',sans-serif] sm:rounded-2xl sm:p-8">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <img
                src={getAssetUrl("helpdude_rotatingwheel_logo.png")}
                alt=""
                width={48}
                height={40}
                className="h-10 w-12 shrink-0 object-contain"
              />
              <span className="text-2xl font-bold leading-none tracking-normal text-[#101e49]">HelpDude</span>
            </div>
            <DialogClose
              type="button"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-slate-600 transition-colors hover:bg-slate-200 hover:text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </DialogClose>
          </div>

          <div className="space-y-3">
            <DialogTitle className="!tracking-[-0.02em] text-2xl font-bold leading-[1.15] text-[#101e49] sm:text-3xl">
              {currentTemplate.title}
            </DialogTitle>

            <DialogDescription className="space-y-4 text-base leading-relaxed text-slate-700 sm:text-lg" asChild>
              <div>
                <p>{currentTemplate.description}</p>
                <p className="font-semibold leading-snug text-slate-900">{currentTemplate.question}</p>
              </div>
            </DialogDescription>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <button
              type="button"
              id="promo-primary-btn"
              onClick={handleBookDemo}
              className="min-h-11 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            >
              {currentTemplate.primaryLabel}
            </button>
            <button
              type="button"
              id="promo-secondary-btn"
              onClick={handleSecondaryClick}
              className="min-h-11 rounded-lg border border-blue-700 px-5 py-2.5 text-sm font-semibold text-blue-800 transition-colors hover:bg-blue-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            >
              {currentTemplate.secondaryLabel}
            </button>
          </div>
        </DialogContent>
      </Dialog>

      {isDemoOpen && (
        <Suspense fallback={null}>
          <RequestDemoDialog open={isDemoOpen} onOpenChange={setIsDemoOpen} />
        </Suspense>
      )}
    </>
  );
}
