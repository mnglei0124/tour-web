"use client";

import { Mountain, Mail, MapPin, Phone, Instagram, Facebook, Youtube, ArrowRight, Heart } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function Footer() {
  const cta = useScrollReveal<HTMLDivElement>();
  const content = useScrollReveal<HTMLDivElement>({ threshold: 0.1 });

  return (
    <footer className="relative bg-dark text-white overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)`,
        backgroundSize: "40px 40px",
      }} />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[150px]" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-accent/5 rounded-full blur-[120px]" />

      {/* CTA Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div
          ref={cta.ref}
          className={`relative -top-20 rounded-3xl overflow-hidden reveal-scale ${cta.isVisible ? "visible" : ""}`}
        >
          {/* Background gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary-light to-primary gradient-animate" />

          {/* Decorative shapes */}
          <div className="absolute top-0 right-0 w-60 h-60 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-44 h-44 bg-white/8 rounded-full translate-y-1/3 -translate-x-1/4" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-white/[0.03] rounded-full" />

          {/* Content */}
          <div className="relative z-10 py-16 px-8 sm:px-16 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-white/80 text-xs font-medium mb-6 backdrop-blur-sm border border-white/10">
              <Heart className="w-3.5 h-3.5 fill-white/80" />
              Join 2,500+ Happy Travelers
            </div>
            <h3
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Ready for the Adventure
              <br />
              of a Lifetime?
            </h3>
            <p className="text-white/60 mb-10 max-w-xl mx-auto text-lg">
              Let us craft an unforgettable Mongolia experience, tailored just for you.
            </p>
            <a
              href="#home"
              className="group inline-flex items-center gap-3 px-10 py-5 bg-white text-primary font-bold rounded-full hover:shadow-2xl hover:shadow-white/20 hover:scale-105 transition-all duration-500 text-lg"
            >
              Start Planning Your Trip
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </div>

      {/* Footer Content */}
      <div
        ref={content.ref}
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 -mt-6 reveal ${content.isVisible ? "visible" : ""}`}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Brand — wider column */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-primary-light flex items-center justify-center shadow-lg shadow-primary/20">
                <Mountain className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-bold text-xl leading-none">NORA TOUR</p>
                <p className="text-primary-light text-[10px] tracking-[0.3em] uppercase font-medium mt-0.5">
                  Mongolia
                </p>
              </div>
            </div>
            <p className="text-white/40 text-sm leading-relaxed mb-8 max-w-xs">
              Your gateway to Mongolia&apos;s most extraordinary landscapes and
              cultural experiences. Trusted by travelers worldwide since 2014.
            </p>
            <div className="flex items-center gap-2.5">
              {[
                { icon: Instagram, href: "#", label: "Instagram" },
                { icon: Facebook, href: "#", label: "Facebook" },
                { icon: Youtube, href: "#", label: "YouTube" },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-11 h-11 rounded-xl bg-white/[0.04] hover:bg-primary/20 border border-white/[0.06] hover:border-primary/30 flex items-center justify-center text-white/40 hover:text-primary-light transition-all duration-400"
                >
                  <social.icon className="w-4.5 h-4.5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="font-semibold mb-7 text-white/90 text-sm uppercase tracking-wider">
              Explore
            </h4>
            <div className="space-y-1">
              {["Home", "Tours", "About Us", "Contact", "Blog", "FAQs"].map(
                (link) => (
                  <a
                    key={link}
                    href="#"
                    className="group flex items-center gap-2 py-2 text-sm text-white/35 hover:text-primary-light transition-all duration-300"
                  >
                    <span className="w-0 h-px bg-primary-light group-hover:w-3 transition-all duration-300" />
                    {link}
                  </a>
                )
              )}
            </div>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3">
            <h4 className="font-semibold mb-7 text-white/90 text-sm uppercase tracking-wider">
              Contact Us
            </h4>
            <div className="space-y-5">
              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-lg bg-white/[0.04] border border-white/[0.06] flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4 text-primary-light" />
                </div>
                <div>
                  <p className="text-sm text-white/50 leading-relaxed">
                    Chinggis Avenue 15,
                    <br />
                    Ulaanbaatar 14240, Mongolia
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3.5">
                <div className="w-9 h-9 rounded-lg bg-white/[0.04] border border-white/[0.06] flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4 text-primary-light" />
                </div>
                <p className="text-sm text-white/50">+976 7011-1234</p>
              </div>
              <div className="flex items-center gap-3.5">
                <div className="w-9 h-9 rounded-lg bg-white/[0.04] border border-white/[0.06] flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-primary-light" />
                </div>
                <p className="text-sm text-white/50">info@noratour.mn</p>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-3">
            <h4 className="font-semibold mb-7 text-white/90 text-sm uppercase tracking-wider">
              Newsletter
            </h4>
            <p className="text-sm text-white/35 mb-5 leading-relaxed">
              Get exclusive deals and travel inspiration delivered to your inbox.
            </p>
            <div className="space-y-3">
              <input
                type="email"
                placeholder="Your email address"
                className="w-full px-4 py-3.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white text-sm placeholder:text-white/25 focus:border-primary/40 focus:bg-white/[0.06] focus:outline-none transition-all duration-300"
              />
              <button className="w-full py-3.5 bg-gradient-to-r from-primary to-primary-light rounded-xl text-white text-sm font-semibold hover:shadow-lg hover:shadow-primary/20 transition-all duration-400 cursor-pointer flex items-center justify-center gap-2 group">
                Subscribe
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-16 mb-8 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-white/25 text-center sm:text-left space-y-1">
            <p>© {new Date().getFullYear()} Nora Tour Mongolia. All rights reserved.</p>
            <p>
              Business Registration No. 711-04-03411 · Tourism License #MN-2014-0892
            </p>
          </div>
          <div className="flex items-center gap-6 text-xs text-white/25">
            <a href="#" className="hover:text-white/50 transition-colors duration-300">Privacy</a>
            <span className="w-1 h-1 rounded-full bg-white/15" />
            <a href="#" className="hover:text-white/50 transition-colors duration-300">Terms</a>
            <span className="w-1 h-1 rounded-full bg-white/15" />
            <a href="#" className="hover:text-white/50 transition-colors duration-300">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
