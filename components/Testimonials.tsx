"use client";

import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useState, useEffect, useCallback } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const testimonials = [
  {
    name: "Sarah Chen",
    country: "Singapore",
    avatar: "SC",
    rating: 5,
    tour: "Gobi Desert Explorer",
    text: "An absolutely magical experience! Sleeping under the stars in the Gobi and riding camels across the sand dunes was a dream come true. Our guide Batbayar was incredible — his storytelling made every moment unforgettable.",
    color: "from-primary to-primary-light",
  },
  {
    name: "James Wilson",
    country: "United Kingdom",
    avatar: "JW",
    rating: 5,
    tour: "Eagle Hunter Experience",
    text: "The eagle hunting demonstration left me speechless. The connection between the Kazakh hunters and their golden eagles is something you have to see to believe. Nora Tour made it possible and exceeded all expectations.",
    color: "from-[#6366F1] to-[#8B5CF6]",
  },
  {
    name: "Yuki Tanaka",
    country: "Japan",
    avatar: "YT",
    rating: 5,
    tour: "Khövsgöl Lake Retreat",
    text: "Khövsgöl Lake is the most beautiful place I've ever seen. The crystal-clear water, the surrounding mountains — it felt like another world. The nomadic family stay was the highlight of my life.",
    color: "from-accent to-accent-light",
  },
  {
    name: "Emily Rodriguez",
    country: "Canada",
    avatar: "ER",
    rating: 5,
    tour: "Nomadic Life Immersion",
    text: "Living with a herder family changed my perspective on life. Making airag, herding sheep, and watching the sunset over the steppe — these memories are priceless. Thank you Nora Tour!",
    color: "from-[#EC4899] to-[#F43F5E]",
  },
  {
    name: "Kim Min-ho",
    country: "South Korea",
    avatar: "KM",
    rating: 5,
    tour: "Winter Mongolia",
    text: "겨울 몽골은 정말 환상적이었습니다! The frozen Khövsgöl Lake and reindeer herder visit were highlights. Nora Tour's winter gear preparation was excellent. Would absolutely do it again!",
    color: "from-primary-dark to-primary",
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const header = useScrollReveal<HTMLDivElement>();

  const next = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 < 0 ? testimonials.length - 1 : prev - 1));
  };

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(next, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, next]);

  return (
    <section id="reviews" className="py-28 bg-surface relative overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/3 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 left-1/4 w-64 h-64 bg-accent/3 rounded-full blur-[100px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div
          ref={header.ref}
          className={`text-center mb-16 reveal ${header.isVisible ? "visible" : ""}`}
        >
          <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-primary/8 text-primary text-sm font-semibold mb-5 border border-primary/10">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            Testimonials
          </span>
          <h2
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-dark mb-6 leading-tight"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            What Our Travelers{" "}
            <span className="text-gradient">Say</span>
          </h2>
          <p className="text-text-muted text-lg max-w-2xl mx-auto leading-relaxed">
            Real stories from real adventurers who experienced Mongolia with us.
          </p>
        </div>

        {/* Featured Testimonial */}
        <div
          className="max-w-4xl mx-auto mb-12"
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
        >
          <div className="relative bg-white rounded-3xl p-8 sm:p-12 shadow-xl shadow-primary/5 overflow-hidden">
            {/* Decorative background */}
            <div className={`absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl ${testimonials[currentIndex].color} opacity-5 rounded-full -translate-y-1/2 translate-x-1/2`} />

            {/* Quote icon */}
            <div className={`inline-flex w-14 h-14 rounded-2xl bg-gradient-to-br ${testimonials[currentIndex].color} items-center justify-center mb-8 shadow-lg`}>
              <Quote className="w-6 h-6 text-white" />
            </div>

            {/* Rating */}
            <div className="flex items-center gap-1 mb-6">
              {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-accent text-accent" />
              ))}
            </div>

            {/* Quote text */}
            <blockquote
              className="text-xl sm:text-2xl text-dark/80 leading-relaxed mb-8 font-medium"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              &ldquo;{testimonials[currentIndex].text}&rdquo;
            </blockquote>

            {/* Author */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${testimonials[currentIndex].color} flex items-center justify-center text-white font-bold text-base shadow-lg`}>
                  {testimonials[currentIndex].avatar}
                </div>
                <div>
                  <p className="font-bold text-dark text-base">{testimonials[currentIndex].name}</p>
                  <p className="text-text-muted text-sm">{testimonials[currentIndex].country}</p>
                </div>
              </div>
              <span className="hidden sm:inline-block px-4 py-1.5 rounded-full bg-primary/8 text-primary text-xs font-semibold">
                {testimonials[currentIndex].tour}
              </span>
            </div>
          </div>
        </div>

        {/* Mini Cards + Navigation */}
        <div className="flex flex-col items-center gap-8">
          {/* Mini preview cards */}
          <div className="flex items-center justify-center gap-3 flex-wrap">
            {testimonials.map((t, i) => (
              <button
                key={t.name}
                onClick={() => setCurrentIndex(i)}
                className={`flex items-center gap-2.5 px-4 py-2.5 rounded-full transition-all duration-400 cursor-pointer ${
                  i === currentIndex
                    ? "bg-white shadow-lg shadow-primary/10 scale-105"
                    : "bg-white/50 hover:bg-white/80"
                }`}
              >
                <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white text-[11px] font-bold`}>
                  {t.avatar}
                </div>
                <span className={`text-sm font-medium hidden sm:inline ${i === currentIndex ? "text-dark" : "text-text-muted"}`}>
                  {t.name.split(" ")[0]}
                </span>
              </button>
            ))}
          </div>

          {/* Arrow Navigation */}
          <div className="flex items-center gap-3">
            <button
              onClick={prev}
              className="w-12 h-12 rounded-full bg-white border border-gray-200 hover:border-primary hover:bg-primary/5 flex items-center justify-center text-text-muted hover:text-primary transition-all duration-300 cursor-pointer shadow-sm"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="text-sm text-text-muted font-medium px-2">
              {currentIndex + 1} / {testimonials.length}
            </span>
            <button
              onClick={next}
              className="w-12 h-12 rounded-full bg-white border border-gray-200 hover:border-primary hover:bg-primary/5 flex items-center justify-center text-text-muted hover:text-primary transition-all duration-300 cursor-pointer shadow-sm"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
