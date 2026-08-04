import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

import { Navbar } from "../components/common/Navbar";
import { HeroSection } from "../components/HomeComponents/HeroSection";
import { CategoryExplore } from "../components/HomeComponents/CategoryExplore";
import { WhyChooseUs } from "../components/HomeComponents/WhyChooseUs";
import { PopularPizzas } from "../components/HomeComponents/PopularPizzas";
import { SpecialOffers } from "../components/HomeComponents/SpecialOffers";
import { CustomerReviews } from "../components/HomeComponents/CustomerReviews";
import { Footer } from "../components/common/Footer";
import { PageLoader } from "../components/common/PageLoader";

export const Home = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // 1.2 Seconds Delay for Smooth Loading Feeling
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading ? (
          <PageLoader key="loader" />
        ) : (
          <motion.div
            key="home-content"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="min-h-screen bg-white"
          >
            {/* 1. Top Navigation */}
            <Navbar />

            {/* 2. Hero Banner */}
            <HeroSection />

            {/* 3. Category Quick Explore */}
            <CategoryExplore />

            {/* 4. Brand USPs */}
            <WhyChooseUs />

            {/* 5. Live Backend Dynamic Pizzas */}
            <PopularPizzas />

            {/* 6. Promotional Discount Offer Banner */}
            <SpecialOffers />

            {/* 7. Social Proof Reviews */}
            <CustomerReviews />

            {/* 8. Tomato Red Footer */}
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};