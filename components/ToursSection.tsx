"use client";

import TourCard, { type Tour } from "./TourCard";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const tours: Tour[] = [
  {
    id: "gobi-explorer",
    title: "Gobi Desert Explorer — Flaming Cliffs & Sand Dunes",
    location: "Gobi Desert",
    duration: "5D / 4N",
    price: 1290,
    originalPrice: 1490,
    rating: 4.9,
    reviews: 127,
    image: "https://images.unsplash.com/photo-1596796930007-5f30e0447e37?q=80&w=1200&auto=format&fit=crop",
    tag: "Best Seller",
    highlights: ["Camel Ride", "Camping"],
  },
  {
    id: "khovsgol-retreat",
    title: "Khövsgöl Lake Retreat — Blue Pearl of Mongolia",
    location: "Khövsgöl Province",
    duration: "4D / 3N",
    price: 980,
    rating: 4.8,
    reviews: 98,
    image: "https://images.unsplash.com/photo-1501555088652-021faa106b9b?q=80&w=1200&auto=format&fit=crop",
    tag: "Popular",
    highlights: ["Lake Tour", "Hiking"],
  },
  {
    id: "terelj-park",
    title: "Terelj National Park — Turtle Rock & Nomadic Stay",
    location: "Terelj National Park",
    duration: "3D / 2N",
    price: 590,
    rating: 4.7,
    reviews: 215,
    image: "https://images.unsplash.com/photo-1518623489648-a173ef7824f3?q=80&w=1200&auto=format&fit=crop",
    highlights: ["Ger Stay", "Horse Ride"],
  },
  {
    id: "eagle-hunter",
    title: "Eagle Hunter Experience — Kazakh Nomadic Tradition",
    location: "Bayan-Ölgii",
    duration: "6D / 5N",
    price: 1650,
    rating: 5.0,
    reviews: 64,
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1200&auto=format&fit=crop",
    tag: "Unique",
    highlights: ["Eagles", "Culture"],
  },
  {
    id: "winter-mongolia",
    title: "Winter Mongolia — Frozen Lakes & Reindeer Herders",
    location: "Northern Mongolia",
    duration: "7D / 6N",
    price: 1890,
    originalPrice: 2190,
    rating: 4.9,
    reviews: 41,
    image: "https://images.unsplash.com/photo-1476231682828-37e571bc172f?q=80&w=1200&auto=format&fit=crop",
    tag: "Seasonal",
    highlights: ["Reindeer", "Ice"],
  },
  {
    id: "nomadic-life",
    title: "Nomadic Life Immersion — Live with a Herder Family",
    location: "Central Mongolia",
    duration: "4D / 3N",
    price: 850,
    rating: 4.8,
    reviews: 156,
    image: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?q=80&w=1200&auto=format&fit=crop",
    highlights: ["Authentic", "Family"],
  },
];

interface ToursSectionProps {
  onBookTour: (tourId: string) => void;
}

export default function ToursSection({ onBookTour }: ToursSectionProps) {
  const header = useScrollReveal<HTMLDivElement>();
  const grid = useScrollReveal<HTMLDivElement>({ threshold: 0.05 });

  return (
    <section id="tours" className="py-28 bg-surface relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/3 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/3 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div
          ref={header.ref}
          className={`text-center mb-20 reveal ${header.isVisible ? "visible" : ""}`}
        >
          <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-primary/8 text-primary text-sm font-semibold mb-5 border border-primary/10">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            Featured Tours
          </span>
          <h2
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-dark mb-6 leading-tight"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Unforgettable{" "}
            <span className="text-gradient">Adventures</span>
          </h2>
          <p className="text-text-muted text-lg max-w-2xl mx-auto leading-relaxed">
            From the vast Gobi Desert to the pristine Khövsgöl Lake, explore
            Mongolia&apos;s most breathtaking destinations with our curated tours.
          </p>
        </div>

        {/* Tour Grid */}
        <div
          ref={grid.ref}
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 stagger-children ${grid.isVisible ? "visible" : ""}`}
        >
          {tours.map((tour, index) => (
            <TourCard key={tour.id} tour={tour} onBook={onBookTour} index={index} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div
          className="text-center mt-16"
        >
          <a
            href="#tours"
            className="inline-flex items-center gap-2 text-primary font-semibold hover:text-primary-dark transition-colors group"
          >
            View All 45+ Tours
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
