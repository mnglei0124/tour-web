"use client";

import { Star, Clock, MapPin, ArrowRight } from "lucide-react";
import Image from "next/image";

export interface Tour {
  id: string;
  title: string;
  location: string;
  duration: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  tag?: string;
  highlights?: string[];
}

interface TourCardProps {
  tour: Tour;
  onBook: (tourId: string) => void;
  index?: number;
}

export default function TourCard({ tour, onBook, index = 0 }: TourCardProps) {
  return (
    <div
      className="group relative bg-white rounded-3xl overflow-hidden hover-lift"
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      {/* Gradient border on hover */}
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/20 via-transparent to-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-sm scale-[1.02]" />

      {/* Image container */}
      <div className="relative h-72 overflow-hidden">
        <Image
          src={tour.image}
          alt={tour.title}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-[800ms] ease-out"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />

        {/* Multi-layer gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-dark/20 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-dark/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Location badge (bottom-left) */}
        <div className="absolute bottom-4 left-4 flex items-center gap-1.5 px-3.5 py-2 rounded-full glass text-white text-xs font-semibold tracking-wide">
          <MapPin className="w-3.5 h-3.5 text-primary-light" />
          {tour.location}
        </div>

        {/* Tag badge (top-left) */}
        {tour.tag && (
          <div className="absolute top-4 left-4">
            <div className="px-3.5 py-1.5 rounded-full bg-accent text-dark text-[11px] font-bold uppercase tracking-wider shadow-lg shadow-accent/30">
              {tour.tag}
            </div>
          </div>
        )}

        {/* Duration badge (top-right) */}
        <div className="absolute top-4 right-4 flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-dark/50 backdrop-blur-md text-white text-xs font-semibold">
          <Clock className="w-3.5 h-3.5 text-primary-light" />
          {tour.duration}
        </div>

        {/* Hover overlay with quick action */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
          <button
            onClick={() => onBook(tour.id)}
            className="px-6 py-3 bg-white/95 text-dark font-bold rounded-full text-sm transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 hover:bg-white shadow-2xl cursor-pointer flex items-center gap-2"
          >
            Quick Book
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 pb-7">
        {/* Rating row */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-1.5">
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-3.5 h-3.5 ${
                    i < Math.floor(tour.rating)
                      ? "fill-accent text-accent"
                      : "fill-gray-200 text-gray-200"
                  }`}
                />
              ))}
            </div>
            <span className="text-xs font-semibold text-dark">{tour.rating}</span>
            <span className="text-xs text-text-muted">({tour.reviews})</span>
          </div>
          {tour.highlights && (
            <div className="flex gap-1">
              {tour.highlights.slice(0, 2).map((h) => (
                <span key={h} className="text-[10px] px-2 py-0.5 rounded-full bg-surface text-text-muted font-medium">
                  {h}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Title */}
        <h3 className="text-[17px] font-bold text-dark mb-5 group-hover:text-primary transition-colors duration-300 leading-snug line-clamp-2">
          {tour.title}
        </h3>

        {/* Price & CTA */}
        <div className="flex items-end justify-between pt-4 border-t border-gray-100">
          <div>
            <span className="text-[10px] text-text-muted uppercase tracking-wider font-medium">Starting from</span>
            <div className="flex items-baseline gap-2">
              <p className="text-2xl font-bold text-primary tracking-tight">
                ${tour.price.toLocaleString()}
              </p>
              {tour.originalPrice && (
                <p className="text-sm text-text-muted line-through">
                  ${tour.originalPrice.toLocaleString()}
                </p>
              )}
            </div>
          </div>
          <button
            onClick={() => onBook(tour.id)}
            className="group/btn flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-primary to-primary-light text-white text-sm font-semibold rounded-full hover:shadow-xl hover:shadow-primary/20 transform hover:scale-105 transition-all duration-400 cursor-pointer"
          >
            Book Now
            <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
}
