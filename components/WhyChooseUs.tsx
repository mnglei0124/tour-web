"use client";

import { Compass, Users, Heart, Headphones, Shield, Sparkles } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const features = [
  {
    icon: Compass,
    title: "Expert Local Guides",
    description:
      "Our Mongolian guides bring decades of experience and deep cultural knowledge to every adventure.",
    gradient: "from-primary to-primary-light",
    stat: "50+ Guides",
  },
  {
    icon: Users,
    title: "Small Groups",
    description:
      "Maximum 12 travelers per group ensures personalized attention and authentic interactions.",
    gradient: "from-primary-light to-[#14B8A6]",
    stat: "Max 12",
  },
  {
    icon: Heart,
    title: "Authentic Experiences",
    description:
      "Live with nomadic families, ride horses across steppes, and witness eagle hunting traditions.",
    gradient: "from-accent to-accent-light",
    stat: "100% Real",
  },
  {
    icon: Shield,
    title: "Safe & Insured",
    description:
      "Full travel insurance, first-aid trained guides, and satellite communication on every tour.",
    gradient: "from-[#6366F1] to-[#8B5CF6]",
    stat: "Fully Covered",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description:
      "Round-the-clock assistance from booking to return. We're always just a message away.",
    gradient: "from-[#EC4899] to-[#F43F5E]",
    stat: "Always On",
  },
  {
    icon: Sparkles,
    title: "Tailor-Made Tours",
    description:
      "Don't see the perfect fit? We design custom itineraries shaped around your dreams and schedule.",
    gradient: "from-accent-dark to-accent",
    stat: "Your Way",
  },
];

export default function WhyChooseUs() {
  const header = useScrollReveal<HTMLDivElement>();
  const grid = useScrollReveal<HTMLDivElement>({ threshold: 0.05 });
  const stats = useScrollReveal<HTMLDivElement>();

  return (
    <section id="why-us" className="py-28 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/[0.02] rounded-full blur-[1px]" />
      <div className="absolute top-20 right-0 w-80 h-80 bg-accent/3 rounded-full blur-[100px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div
          ref={header.ref}
          className={`text-center mb-20 reveal ${header.isVisible ? "visible" : ""}`}
        >
          <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-accent/8 text-accent-dark text-sm font-semibold mb-5 border border-accent/10">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            Why Nora Tour
          </span>
          <h2
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-dark mb-6 leading-tight"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Why Travelers{" "}
            <span className="text-gradient">Choose Us</span>
          </h2>
          <p className="text-text-muted text-lg max-w-2xl mx-auto leading-relaxed">
            We don&apos;t just plan trips — we craft life-changing journeys rooted in
            Mongolia&apos;s rich heritage and breathtaking landscapes.
          </p>
        </div>

        {/* Features Grid */}
        <div
          ref={grid.ref}
          className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 stagger-children ${grid.isVisible ? "visible" : ""}`}
        >
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group relative p-8 rounded-3xl bg-white border border-gray-100 hover:border-transparent hover:shadow-2xl hover:shadow-primary/5 transition-all duration-500"
            >
              {/* Hover gradient background */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-surface to-white opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative">
                {/* Icon + stat row */}
                <div className="flex items-start justify-between mb-6">
                  <div
                    className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg`}
                    style={{ boxShadow: "0 8px 20px -4px rgba(0,0,0,0.15)" }}
                  >
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-[10px] font-bold text-text-muted uppercase tracking-widest bg-surface px-3 py-1 rounded-full">
                    {feature.stat}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-dark mb-3 group-hover:text-primary transition-colors duration-300">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-text-muted text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>

              {/* Hover bottom bar */}
              <div className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[3px] rounded-full bg-gradient-to-r ${feature.gradient} group-hover:w-1/3 transition-all duration-700`} />
            </div>
          ))}
        </div>

        {/* Stats Bar */}
        <div
          ref={stats.ref}
          className={`mt-24 grid grid-cols-2 md:grid-cols-4 gap-1 rounded-3xl overflow-hidden reveal ${stats.isVisible ? "visible" : ""}`}
        >
          {[
            { value: "2,500+", label: "Happy Travelers", icon: "🎒" },
            { value: "45+", label: "Tour Routes", icon: "🗺️" },
            { value: "12+", label: "Years Experience", icon: "⭐" },
            { value: "4.9/5", label: "Average Rating", icon: "💎" },
          ].map((stat, i) => (
            <div
              key={stat.label}
              className={`text-center py-10 px-6 ${
                i === 0 ? "bg-dark" : i === 1 ? "bg-dark-light" : i === 2 ? "bg-dark-medium" : "bg-dark"
              }`}
            >
              <span className="text-2xl mb-3 block">{stat.icon}</span>
              <p className="text-3xl sm:text-4xl font-bold text-white mb-2">
                {stat.value}
              </p>
              <p className="text-xs text-white/40 uppercase tracking-wider font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
