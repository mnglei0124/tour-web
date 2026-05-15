"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { X, Send, User, Mail, Phone, MapPin, Calendar, Users, MessageSquare, CheckCircle, Sparkles } from "lucide-react";
import { useState } from "react";

const bookingSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email"),
  phone: z.string().min(8, "Please enter a valid phone number"),
  tour: z.string().min(1, "Please select a tour"),
  date: z.string().min(1, "Please select a date"),
  people: z.number().min(1, "At least 1 person required").max(20, "Maximum 20 people"),
  pickup: z.string().min(2, "Please enter your pickup location"),
  requests: z.string().optional(),
});

type BookingFormData = {
  name: string;
  email: string;
  phone: string;
  tour: string;
  date: string;
  people: number;
  pickup: string;
  requests?: string;
};

const tourOptions = [
  { value: "gobi-explorer", label: "Gobi Desert Explorer (5D/4N)", price: "$1,290" },
  { value: "khovsgol-retreat", label: "Khövsgöl Lake Retreat (4D/3N)", price: "$980" },
  { value: "terelj-park", label: "Terelj National Park (3D/2N)", price: "$590" },
  { value: "eagle-hunter", label: "Eagle Hunter Experience (6D/5N)", price: "$1,650" },
  { value: "winter-mongolia", label: "Winter Mongolia (7D/6N)", price: "$1,890" },
  { value: "nomadic-life", label: "Nomadic Life Immersion (4D/3N)", price: "$850" },
];

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedTour?: string;
}

export default function BookingModal({
  isOpen,
  onClose,
  preselectedTour,
}: BookingModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
    setError,
  } = useForm<BookingFormData>({
    defaultValues: {
      tour: preselectedTour || "",
      people: 2,
    },
  });

  const onSubmit = async (data: BookingFormData) => {
    const parsed = bookingSchema.safeParse({
      ...data,
      people: Number(data.people),
    });
    if (!parsed.success) {
      const fieldErrors = parsed.error.flatten().fieldErrors;
      for (const [field, messages] of Object.entries(fieldErrors)) {
        if (messages && messages.length > 0) {
          setError(field as keyof BookingFormData, {
            message: messages[0],
          });
        }
      }
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      if (response.ok) {
        setIsSuccess(true);
        reset();
        setTimeout(() => {
          setIsSuccess(false);
          onClose();
        }, 3000);
      }
    } catch (error) {
      console.error("Booking failed:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  const inputClasses =
    "w-full px-4 py-3.5 rounded-xl bg-surface border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none transition-all duration-300 text-dark text-sm";

  return (
    <div className="fixed inset-0 z-50">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-dark/60 backdrop-blur-md"
        style={{ animation: "fade-in-backdrop 0.4s ease-out forwards" }}
        onClick={onClose}
      />

      {/* Panel */}
      <div
        className="absolute right-0 top-0 bottom-0 w-full max-w-lg bg-white shadow-2xl overflow-y-auto"
        style={{ animation: "slide-in-right 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards" }}
      >
        {/* Header with gradient */}
        <div className="sticky top-0 z-10 bg-gradient-to-br from-dark via-dark-light to-dark-medium p-8 relative overflow-hidden">
          {/* Decorative */}
          <div className="absolute top-0 right-0 w-40 h-40 bg-primary/10 rounded-full -translate-y-1/2 translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-accent/10 rounded-full translate-y-1/2 -translate-x-1/4" />

          <div className="relative flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="w-4 h-4 text-accent" />
                <span className="text-accent text-xs font-semibold uppercase tracking-wider">
                  Premium Booking
                </span>
              </div>
              <h2
                className="text-2xl font-bold text-white mb-2"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Book Your Tour
              </h2>
              <p className="text-white/40 text-sm">
                We&apos;ll confirm within 24 hours
              </p>
            </div>
            <button
              onClick={onClose}
              className="w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-white/60 hover:text-white transition-all duration-300 cursor-pointer"
              aria-label="Close"
            >
              <X className="w-4.5 h-4.5" />
            </button>
          </div>

          {/* Progress steps */}
          <div className="relative flex items-center gap-2 mt-6">
            {["Details", "Tour", "Confirm"].map((step, i) => (
              <div key={step} className="flex items-center gap-2 flex-1">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${
                  i === 0 ? "bg-primary-light text-white" : "bg-white/10 text-white/30"
                }`}>
                  {i + 1}
                </div>
                <span className={`text-xs font-medium hidden sm:inline ${
                  i === 0 ? "text-white/80" : "text-white/25"
                }`}>
                  {step}
                </span>
                {i < 2 && <div className="flex-1 h-px bg-white/10" />}
              </div>
            ))}
          </div>
        </div>

        {/* Success State */}
        {isSuccess ? (
          <div className="flex flex-col items-center justify-center h-96 p-8 text-center">
            <div className="relative mb-8">
              <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center">
                <CheckCircle className="w-12 h-12 text-primary" />
              </div>
              <div className="absolute inset-0 w-24 h-24 rounded-full bg-primary/10 animate-ping" style={{ animationDuration: "1.5s" }} />
            </div>
            <h3
              className="text-2xl font-bold text-dark mb-3"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Booking Request Sent!
            </h3>
            <p className="text-text-muted max-w-xs">
              We&apos;ll confirm your booking via email within 24 hours. Check your inbox!
            </p>
          </div>
        ) : (
          /* Form */
          <form onSubmit={handleSubmit(onSubmit)} className="p-7 space-y-5">
            {/* Full Name */}
            <div>
              <label className="flex items-center gap-2 text-xs font-semibold text-dark uppercase tracking-wider mb-2.5">
                <User className="w-3.5 h-3.5 text-primary" />
                Full Name
              </label>
              <input
                {...register("name")}
                className={inputClasses}
                placeholder="John Doe"
              />
              {errors.name && (
                <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
                  <span className="w-1 h-1 rounded-full bg-red-500" />
                  {errors.name.message}
                </p>
              )}
            </div>

            {/* Email & Phone row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="flex items-center gap-2 text-xs font-semibold text-dark uppercase tracking-wider mb-2.5">
                  <Mail className="w-3.5 h-3.5 text-primary" />
                  Email
                </label>
                <input
                  {...register("email")}
                  type="email"
                  className={inputClasses}
                  placeholder="john@example.com"
                />
                {errors.email && (
                  <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
                    <span className="w-1 h-1 rounded-full bg-red-500" />
                    {errors.email.message}
                  </p>
                )}
              </div>
              <div>
                <label className="flex items-center gap-2 text-xs font-semibold text-dark uppercase tracking-wider mb-2.5">
                  <Phone className="w-3.5 h-3.5 text-primary" />
                  Phone
                </label>
                <input
                  {...register("phone")}
                  type="tel"
                  className={inputClasses}
                  placeholder="+82 10-1234-5678"
                />
                {errors.phone && (
                  <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
                    <span className="w-1 h-1 rounded-full bg-red-500" />
                    {errors.phone.message}
                  </p>
                )}
              </div>
            </div>

            {/* Tour Selection */}
            <div>
              <label className="flex items-center gap-2 text-xs font-semibold text-dark uppercase tracking-wider mb-2.5">
                <MapPin className="w-3.5 h-3.5 text-primary" />
                Select Tour
              </label>
              <select
                {...register("tour")}
                className={`${inputClasses} bg-white`}
              >
                <option value="">Choose a tour...</option>
                {tourOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label} — {opt.price}
                  </option>
                ))}
              </select>
              {errors.tour && (
                <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
                  <span className="w-1 h-1 rounded-full bg-red-500" />
                  {errors.tour.message}
                </p>
              )}
            </div>

            {/* Date & People */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="flex items-center gap-2 text-xs font-semibold text-dark uppercase tracking-wider mb-2.5">
                  <Calendar className="w-3.5 h-3.5 text-primary" />
                  Tour Date
                </label>
                <input
                  {...register("date")}
                  type="date"
                  className={inputClasses}
                />
                {errors.date && (
                  <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
                    <span className="w-1 h-1 rounded-full bg-red-500" />
                    {errors.date.message}
                  </p>
                )}
              </div>
              <div>
                <label className="flex items-center gap-2 text-xs font-semibold text-dark uppercase tracking-wider mb-2.5">
                  <Users className="w-3.5 h-3.5 text-primary" />
                  Travelers
                </label>
                <input
                  {...register("people")}
                  type="number"
                  min="1"
                  max="20"
                  className={inputClasses}
                />
                {errors.people && (
                  <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
                    <span className="w-1 h-1 rounded-full bg-red-500" />
                    {errors.people.message}
                  </p>
                )}
              </div>
            </div>

            {/* Pickup Location */}
            <div>
              <label className="flex items-center gap-2 text-xs font-semibold text-dark uppercase tracking-wider mb-2.5">
                <MapPin className="w-3.5 h-3.5 text-primary" />
                Pickup Location
              </label>
              <input
                {...register("pickup")}
                className={inputClasses}
                placeholder="Hotel name or address in Ulaanbaatar"
              />
              {errors.pickup && (
                <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
                  <span className="w-1 h-1 rounded-full bg-red-500" />
                  {errors.pickup.message}
                </p>
              )}
            </div>

            {/* Special Requests */}
            <div>
              <label className="flex items-center gap-2 text-xs font-semibold text-dark uppercase tracking-wider mb-2.5">
                <MessageSquare className="w-3.5 h-3.5 text-primary" />
                Special Requests
                <span className="text-text-muted font-normal normal-case tracking-normal">(optional)</span>
              </label>
              <textarea
                {...register("requests")}
                rows={3}
                className={`${inputClasses} resize-none`}
                placeholder="Dietary requirements, accessibility needs, etc."
              />
            </div>

            {/* Info box */}
            <div className="flex items-start gap-3 p-4 rounded-xl bg-primary/5 border border-primary/10">
              <Send className="w-4 h-4 text-primary mt-0.5 shrink-0" />
              <p className="text-xs text-text-muted leading-relaxed">
                After submitting, our team will review your request and send a confirmation
                email with payment details within 24 hours.
              </p>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4.5 bg-gradient-to-r from-primary to-primary-light text-white font-semibold rounded-xl hover:shadow-xl hover:shadow-primary/25 transform hover:scale-[1.01] transition-all duration-400 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none cursor-pointer text-base"
            >
              {isSubmitting ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Processing...
                </span>
              ) : (
                "Submit Booking Request"
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
