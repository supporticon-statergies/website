import { useState, useRef, lazy, Suspense } from "react";
import { toast } from "sonner";
import { ShieldCheck } from "lucide-react";

const RequestDemoDialog = lazy(() => import("@/components/RequestDemoDialog"));

export const HeroSection = () => {
  const [showDemoDialog, setShowDemoDialog] = useState(false);
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const validateEmail = (val: string): boolean => {
    const trimmed = val.trim();
    if (!trimmed) {
      setEmailError("Please enter your work email");
      return false;
    }
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(trimmed)) {
      setEmailError("Please enter a valid work email address");
      return false;
    }
    setEmailError("");
    return true;
  };

  const handleTryForFree = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const isValid = validateEmail(email);
    if (!isValid) {
      const err = !email.trim()
        ? "Please enter your work email address"
        : "Please enter a valid work email address (e.g. you@company.com)";
      setEmailError(err);
      toast.error(err);
      inputRef.current?.focus();
      return;
    }
    toast.success("Redirecting to HelpDude trial signup...");
    window.open(
      `https://helpdude-ai.supporticon.com/?email=${encodeURIComponent(email.trim())}`,
      "_blank"
    );
  };

  return (
    <section className="relative w-full bg-[#eaedf2] overflow-hidden">
      <div className="relative flex flex-col items-center text-center py-12 md:py-16 lg:py-20 px-6 sm:px-10 md:px-16 lg:px-20">
        
        {/* Centered content */}
        <div className="w-full max-w-[1400px] z-10 flex flex-col items-center text-center">
          {/* Attractive badge — centered above heading */}
          <div className="relative inline-flex items-center mb-6 group">
            {/* Glowing border ring */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#3fae2a] via-[#00c6a7] to-[#3fae2a] opacity-70 blur-[6px] group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative inline-flex items-center gap-3 bg-white border border-[#c8edc2] px-6 py-3 rounded-full shadow-md">
              {/* Pulsing green dot */}
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#3fae2a] opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#3fae2a]" />
              </span>
              <span
                className="font-bold text-[15px] md:text-[16px] tracking-wide"
                style={{ background: "linear-gradient(90deg, #0f4a2c 0%, #3fae2a 50%, #00c6a7 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}
              >
                ✦ An AI-powered Customer Support platform
              </span>
            </div>
          </div>

          <h1
            className="mx-auto mb-5 max-w-[1250px] font-sans text-[32px] font-bold leading-[1.15] tracking-[-0.76px] text-[#10284a] sm:text-[42px] md:text-[48px] lg:text-[54px]"
            style={{ fontWeight: 700, fontFamily: "'Inter', sans-serif", letterSpacing: "-0.76px" }}
          >
            Making the customer <em className="not-italic text-[#287d20]">support effortless</em><br className="hidden md:block" /> for the customers and support teams.
          </h1>

          <p className="mx-auto mb-3 max-w-4xl font-sans text-[17px] leading-[1.6] text-[#475569] sm:text-[18px] md:text-[20px]">
            HelpDude help you deliver a consistent customer experiences across channels & languages.
          </p>

          <p className="mx-auto mb-8 max-w-[750px] font-sans text-center text-[16px] font-normal leading-relaxed text-[#334155] md:text-[18px]">
            An AI that knows when to{" "}
            <span className="inline-block px-1 font-semibold text-[#166534]">automate</span>{" "}
            and when to bring in a{" "}
            <span className="inline-block px-1 font-semibold text-[#0057b8]">human.</span>
          </p>

          {/* Form container */}
          <div className="bg-[#e6f4e4] rounded-[18px] p-5 sm:p-[24px_30px] w-full max-w-[850px] shadow-sm mx-auto">
            <label htmlFor="hero-work-email" className="flex items-center justify-start gap-2.5 text-[15px] font-medium text-[#10284a] mb-2.5">
              <span>✉</span> Work email address
            </label>

            <form onSubmit={handleTryForFree} className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <div className="relative flex-1">
                <input
                  id="hero-work-email"
                  ref={inputRef}
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (emailError) validateEmail(e.target.value);
                  }}
                  placeholder="you@company.com"
                  className={`w-full p-4 rounded-xl text-[16px] bg-white text-[#10284a] border outline-none transition-all ${
                    emailError
                      ? "border-red-400 focus:ring-2 focus:ring-red-300/40"
                      : "border-[#e3e9ee] focus:border-[#3fae2a] focus:ring-2 focus:ring-[#3fae2a]/20"
                  }`}
                />
                {emailError && (
                  <span className="absolute -bottom-5 left-1 text-[11px] font-semibold text-red-600 bg-white/95 px-1.5 py-0.5 rounded shadow-sm border border-red-200">
                    {emailError}
                  </span>
                )}
              </div>

              <button
                type="submit"
                className="bg-[#0f4a2c] hover:bg-[#155e39] text-white font-semibold text-[17px] px-8 py-4 sm:py-0 rounded-xl transition-all duration-200 cursor-pointer shadow-sm hover:brightness-110 active:scale-[0.98] whitespace-nowrap"
              >
                Try for free →
              </button>
            </form>

            <div className="my-4 flex items-center justify-center gap-2.5 text-[14px] font-normal text-[#10284a] md:text-[15px]">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#3fae2a]" aria-hidden="true" />
              <span>14-day free trial. No credit card required.</span>
            </div>

            <div className="flex justify-center">
              <button
                type="button"
                onClick={() => setShowDemoDialog(true)}
                className="text-[#0f4a2c] font-semibold underline text-[15px] hover:text-[#3fae2a] transition-colors cursor-pointer bg-transparent border-0 p-0"
              >
                Book a Demo →
              </button>
            </div>
          </div>

          <p className="text-slate-900 text-[15px] mt-5 text-center mx-auto">
            Explore a smarter way to support your customers.
          </p>
        </div>

      </div>

      {showDemoDialog && (
        <Suspense fallback={null}>
          <RequestDemoDialog open={showDemoDialog} onOpenChange={setShowDemoDialog} />
        </Suspense>
      )}
    </section>
  );
};

export default HeroSection;
