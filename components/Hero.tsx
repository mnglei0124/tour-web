"use client";

import { ChevronDown, MapPin, Play } from "lucide-react";
import { useState, useEffect, useCallback } from "react";

interface HeroProps {
  onBookNow: () => void;
}

const heroSlides = [
  {
    image: "https://images.unsplash.com/photo-1590142313820-61074fa7ba5c?q=80&w=2070&auto=format&fit=crop",
    title: "Vast Mongolian Steppes",
  },
  {
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=2070&auto=format&fit=crop",
    title: "Mountain Wilderness",
  },
  {
    image: "https://images.unsplash.com/photo-1476231682828-37e571bc172f?q=80&w=2070&auto=format&fit=crop",
    title: "Golden Landscapes",
  },
  {
    image: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?q=80&w=2070&auto=format&fit=crop",
    title: "Nomadic Camps",
  },
];

const categories = [
  { label: "Gobi Desert", emoji: "🏜️", count: "12 Tours" },
  { label: "Khövsgöl Lake", emoji: "🏔️", count: "8 Tours" },
  { label: "Central Mongolia", emoji: "🌿", count: "15 Tours" },
  { label: "Winter Tours", emoji: "❄️", count: "6 Tours" },
  { label: "Nomadic Life", emoji: "🐎", count: "9 Tours" },
];

export default function Hero({ onBookNow }: HeroProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  }, []);

  useEffect(() => {
    setIsLoaded(true);
    const interval = setInterval(nextSlide, 6000);
    return () => clearInterval(interval);
  }, [nextSlide]);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Slides with Ken Burns */}
      {heroSlides.map((slide, index) => (
        <div
          key={slide.title}
          className="absolute inset-0 transition-opacity duration-[2000ms] ease-in-out"
          style={{ opacity: index === currentSlide ? 1 : 0 }}
        >
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url('${slide.image}')`,
              animation: index === currentSlide ? "kenburns 8s ease-out forwards" : "none",
              transform: "scale(1)",
            }}
          />
        </div>
      ))}

      {/* Multi-layer gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark/80 via-dark/30 to-dark/90" />
      <div className="absolute inset-0 bg-gradient-to-r from-dark/50 via-transparent to-dark/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-dark/70 via-transparent to-transparent" />

      {/* Animated decorative elements */}
      <div className="absolute top-20 right-1/4 w-80 h-80 bg-primary/8 rounded-full blur-[100px] animate-float" />
      <div className="absolute bottom-40 left-1/6 w-60 h-60 bg-accent/8 rounded-full blur-[80px] animate-float" style={{ animationDelay: "3s" }} />
      <div className="absolute top-1/2 right-10 w-40 h-40 bg-primary-light/6 rounded-full blur-[60px] animate-float" style={{ animationDelay: "5s" }} />

      {/* Subtle grid pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)`,
        backgroundSize: "80px 80px",
      }} />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-24 pb-20">
        {/* Badge */}
        <div
          className={`inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full glass mb-10 transition-all duration-1000 ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-light opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary-light"></span>
          </span>
          <span className="text-sm text-white/90 font-medium tracking-wide">
            Mongolia&apos;s #1 Rated Tour Operator
          </span>
          <div className="flex -space-x-1.5">
            {[...Array(5)].map((_, i) => (
              <span key={i} className="text-accent text-xs">★</span>
            ))}
          </div>
        </div>

        {/* Headline */}
        <h1
          className={`text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white leading-[1.05] mb-8 transition-all duration-1000 delay-200 ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          Discover the
          <br />
          <span className="relative inline-block">
            <span className="text-gradient">Untamed Beauty</span>
            <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 300 12" fill="none">
              <path d="M2 8 Q75 2 150 6 T298 4" stroke="url(#underline-grad)" strokeWidth="3" strokeLinecap="round" fill="none" />
              <defs>
                <linearGradient id="underline-grad" x1="0" y1="0" x2="300" y2="0">
                  <stop offset="0%" stopColor="#0D6E6E" />
                  <stop offset="50%" stopColor="#0FA888" />
                  <stop offset="100%" stopColor="#D4A853" />
                </linearGradient>
              </defs>
            </svg>
          </span>
          <br />
          <span className="text-white/90">of Mongolia</span>
        </h1>

        {/* Subtitle */}
        <p
          className={`text-lg sm:text-xl text-white/60 max-w-2xl mx-auto mb-12 leading-relaxed transition-all duration-1000 delay-400 ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          Journey through endless steppes, ancient deserts, and pristine lakes
          with our expert local guides. Authentic experiences that stay with you forever.
        </p>

        {/* CTA Buttons */}
        <div
          className={`flex flex-col sm:flex-row items-center justify-center gap-4 mb-20 transition-all duration-1000 delay-500 ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <button
            onClick={onBookNow}
            className="group relative px-10 py-4.5 bg-gradient-to-r from-primary to-primary-light text-white font-semibold rounded-full text-lg overflow-hidden shadow-2xl shadow-primary/25 hover:shadow-primary/40 transform hover:scale-105 transition-all duration-500 cursor-pointer"
          >
            <span className="relative z-10 flex items-center gap-2">
              Book Your Adventure
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-primary-light to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </button>

          <a
            href="#tours"
            className="group flex items-center gap-3 px-8 py-4.5 text-white/80 font-medium rounded-full border border-white/15 hover:border-white/30 hover:bg-white/5 backdrop-blur-sm transition-all duration-400"
          >
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors">
              <Play className="w-4 h-4 ml-0.5" />
            </div>
            Watch Our Story
          </a>
        </div>

        {/* Category Pills */}
        <div
          className={`grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 max-w-4xl mx-auto transition-all duration-1000 delay-700 ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {categories.map((cat) => (
            <a
              key={cat.label}
              href="#tours"
              className="group flex flex-col items-center gap-1.5 px-5 py-4 rounded-2xl glass hover:bg-white/15 transition-all duration-400 cursor-pointer"
            >
              <span className="text-2xl group-hover:scale-125 transition-transform duration-300">{cat.emoji}</span>
              <span className="text-sm text-white/90 font-semibold transition-colors">
                {cat.label}
              </span>
              <span className="text-[10px] text-white/40 font-medium uppercase tracking-wider">
                {cat.count}
              </span>
            </a>
          ))}
        </div>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-28 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`transition-all duration-500 rounded-full cursor-pointer ${
              index === currentSlide
                ? "w-8 h-2 bg-gradient-to-r from-primary-light to-accent"
                : "w-2 h-2 bg-white/30 hover:bg-white/50"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce-gentle">
        <span className="text-[10px] text-white/30 uppercase tracking-[0.3em] font-medium">
          Scroll
        </span>
        <ChevronDown className="w-5 h-5 text-white/40" />
      </div>

      {/* Bottom Curve */}
      <div className="absolute -bottom-1 left-0 right-0">
        <svg viewBox="0 0 1440 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path
            d="M0 100L60 90C120 80 240 60 360 50C480 40 600 40 720 45C840 50 960 60 1080 65C1200 70 1320 70 1380 70L1440 70V100H0Z"
            fill="white"
          />
        </svg>
      </div>

      {/* Side decoration */}
      <div className="absolute left-6 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-4 z-10">
        <div className="w-px h-16 bg-gradient-to-b from-transparent to-white/20" />
        <span className="text-[10px] text-white/30 uppercase tracking-[0.3em] font-medium" style={{ writingMode: "vertical-lr" }}>
          Explore Mongolia
        </span>
        <div className="w-px h-16 bg-gradient-to-b from-white/20 to-transparent" />
      </div>
    </section>
  );
}
