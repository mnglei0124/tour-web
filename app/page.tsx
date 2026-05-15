"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ToursSection from "@/components/ToursSection";
import ParallaxBanner from "@/components/ParallaxBanner";
import WhyChooseUs from "@/components/WhyChooseUs";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";
import BookingModal from "@/components/BookingModal";

export default function Home() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedTour, setSelectedTour] = useState<string | undefined>();

  const handleBookNow = () => {
    setSelectedTour(undefined);
    setBookingOpen(true);
  };

  const handleBookTour = (tourId: string) => {
    setSelectedTour(tourId);
    setBookingOpen(true);
  };

  return (
    <>
      <Header onBookNow={handleBookNow} />
      <main>
        <Hero onBookNow={handleBookNow} />
        <ToursSection onBookTour={handleBookTour} />
        <ParallaxBanner />
        <WhyChooseUs />
        <Testimonials />
      </main>
      <Footer />
      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        preselectedTour={selectedTour}
      />
    </>
  );
}
