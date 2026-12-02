import { Link } from "react-router-dom";
import { supporticonUploads } from "@/assets/supporticon-uploads";
import { Mail, MapPin, Phone, Linkedin, Instagram, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { OPEN_COOKIE_SETTINGS_EVENT } from "@/components/CookieConsentBanner";

const quickLinks = [
  { name: "Home", path: "/" },
  { name: "Features", path: "/features" },
  { name: "Product", path: "/product" },
  { name: "Resources", path: "/resources" },
  { name: "Pricing", path: "/pricing" },
  { name: "About", path: "/about" },
];

export const SiteFooter = () => {
  return (
    <footer className="relative overflow-hidden bg-[#060905] pt-16 pb-8 text-white">
      {/* Top gradient fade */}
      <div className="absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent" />

      <div className="container relative z-10 mx-auto px-4 md:px-8">

        {/* Main grid: Brand | Quick Links | Head Office */}
        <div className="mb-14 grid grid-cols-1 items-start gap-10 md:grid-cols-[1.2fr_0.8fr_1fr] lg:gap-16">

          {/* Brand column */}
          <div className="flex flex-col gap-6">
            <Link to="/" className="flex items-center gap-3 group">
              <img
                src={supporticonUploads.logo}
                alt="Supporticon logo"
                className="h-10 w-auto opacity-90 transition-opacity group-hover:opacity-100"
                style={{ filter: "brightness(1.2) saturate(1.3)" }}
              />
            </Link>
            <p className="max-w-[280px] text-sm leading-relaxed text-white/80">
              Empowering support teams with AI that works for people, not just metrics.
            </p>

            {/* Socials */}
            <div className="flex gap-2.5 mt-1">
              {[
                { 
                  icon: Linkedin, 
                  label: "LinkedIn", 
                  href: "https://www.linkedin.com/company/106249765/admin/?lipi=urn%3Ali%3Apage%3Ad_flagship3_feed%3BGfhHwxNXTL%2Buq%2BfN3HFQjQ%3D%3D" 
                },
                { 
                  icon: Instagram, 
                  label: "Instagram", 
                  href: "https://www.instagram.com/supporticon/" 
                },
              ].map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  whileHover={{ scale: 1.12 }}
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 text-white/70 transition-all duration-200 hover:border-white/50 hover:bg-white/10 hover:text-white"
                >
                  <s.icon size={16} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-5">
            <h3 className="text-sm font-bold uppercase tracking-widest text-emerald-400">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-2.5">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="group flex items-center gap-1 text-sm text-white transition-colors duration-200 hover:text-emerald-300"
                  >
                    {link.name}
                    <ArrowUpRight className="w-3 h-3 opacity-0 -translate-y-0.5 translate-x-0.5 group-hover:opacity-100 transition-all duration-200" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>


          {/* Head Office */}
          <div className="flex flex-col gap-5">
            <h3 className="text-sm font-bold uppercase tracking-widest text-emerald-400">
              Head Office
            </h3>
            <ul className="flex flex-col gap-5">
              <li className="flex gap-3 items-start">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span className="text-sm leading-relaxed text-white">
                  7-14/4, Madam Sandhu,
                  <br />
                  Tharamangalam, Salem,
                  <br />
                  TamilNadu, India
                </span>
              </li>
              <li className="flex gap-3 items-center">
                <Mail className="h-4 w-4 shrink-0 text-emerald-400" />
                <a
                  href="mailto:founder@supporticon.com"
                  className="text-sm text-white transition-colors duration-200 hover:text-emerald-300"
                >
                  founder@supporticon.com
                </a>
              </li>
              <li className="flex gap-3 items-center">
                <Phone className="h-4 w-4 shrink-0 text-emerald-400" />
                <span className="text-sm text-white">+91 866 734 7679</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-emerald-800/60" />

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-3 pt-7 text-center md:flex-row">
          <p className="text-xs font-medium text-white/80">
            Copyright &copy; 2025 supporticon.com. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link
              to="/legal?section=privacy"
              className="text-xs text-white/80 transition-colors duration-200 hover:text-emerald-300"
            >
              Privacy Policy
            </Link>
            <Link
              to="/legal?section=cookies"
              className="text-xs text-white/80 transition-colors duration-200 hover:text-emerald-300"
            >
              Cookie Policy
            </Link>
            <button
              type="button"
              onClick={() =>
                window.dispatchEvent(
                  new CustomEvent(OPEN_COOKIE_SETTINGS_EVENT),
                )
              }
              className="text-xs text-white/80 transition-colors duration-200 hover:text-emerald-300"
            >
              Cookie Settings
            </button>
            <Link
              to="/legal?section=terms"
              className="text-xs text-white/80 transition-colors duration-200 hover:text-emerald-300"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default SiteFooter;
