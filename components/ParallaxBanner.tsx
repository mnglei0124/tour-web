"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function ParallaxBanner() {
  const reveal = useScrollReveal<HTMLDivElement>();

  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background with parallax-like fixed attachment */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1518623489648-a173ef7824f3?q=80&w=2070&auto=format&fit=crop')",
        }}
      />
      <div className="absolute inset-0 bg-dark/80" />
      <div className="absolute inset-0 bg-gradient-to-r from-primary/30 to-accent/10" />

      {/* Noise overlay */}
      <div className="absolute inset-0 noise" />

      {/* Content */}
      <div
        ref={reveal.ref}
        className={`relative z-10 max-w-4xl mx-auto px-4 text-center reveal ${reveal.isVisible ? "visible" : ""}`}
      >
        <span className="inline-block px-5 py-2 rounded-full glass text-white/80 text-sm font-medium mb-8">
          The Nora Tour Difference
        </span>
        <h2
          className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-8 leading-tight"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          &ldquo;Travel is the only thing you buy that makes you{" "}
          <span className="text-gradient-gold">richer</span>.&rdquo;
        </h2>
        <p className="text-white/50 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
          Every journey with Nora Tour is handcrafted to immerse you in the authentic
          spirit of Mongolia — from sleeping in traditional gers on the steppe to sharing
          meals with nomadic families.
        </p>

        {/* Stats in a row */}
        <div className="grid grid-cols-3 gap-8 max-w-xl mx-auto">
          {[
            { value: "98%", label: "Satisfaction" },
            { value: "24h", label: "Response Time" },
            { value: "0", label: "Hidden Fees" },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="text-3xl font-bold text-white mb-1">{stat.value}</p>
              <p className="text-xs text-white/40 uppercase tracking-wider">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
