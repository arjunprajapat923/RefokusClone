"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { playFair } from "@/components/fonts";
import { ChevronRight, ChevronLeft } from "lucide-react";

const variants = {
  enter: {
    opacity: 0,
    scale: 1.2,
  },
  center: {
    opacity: 1,
    scale: 1,
  },
  exit: {
    opacity: 0,
    scale: 0.8,
  },
};

export interface ImageInfo {
  src: string;
}

interface AnimatedImageCarouselProps {
  images: ImageInfo[];
  interval?: number;
}

export default function EventPageAnimatedCarousel({
  images,
  interval = 5000,
}: AnimatedImageCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!images || images.length === 0) return;

    const intervalId = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, interval);

    return () => clearInterval(intervalId);
  }, [images, interval]);

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const handlePrevious = () => {
    setCurrentIndex(
      (prevIndex) => (prevIndex - 1 + images.length) % images.length,
    );
  };

  return (
    <div className="relative w-full h-full overflow-hidden">
      <AnimatePresence initial={false} mode="wait">
        <motion.div
          key={currentIndex}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            opacity: { duration: 0.5 },
            scale: { duration: 0.5 },
          }}
          className="absolute inset-0"
        >
          <Image
            src={images[currentIndex].src}
            alt={`Carousel Image ${currentIndex + 1}`}
            fill
            priority
            className="object-cover rounded-xl"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black opacity-70 rounded-xl" />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.3 }}
            className="absolute bottom-0 left-0 right-0 p-5 sm:p-7 text-white"
          >
            {/* <h2 className={`text-2xl font-bold mb-2 ${playFair.className}`}>
              {images[currentIndex].title}
            </h2> */}
            {/* <p className="text-sm text-neutral-300 max-w-xl line-clamp-2">{images[currentIndex].description}</p> */}
          </motion.div>
        </motion.div>
      </AnimatePresence>
      <button
        onClick={handlePrevious}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-50 text-gray-800 p-2 rounded-full z-10 hover:bg-opacity-75 transition-all duration-200"
      >
        <ChevronLeft />
      </button>
      <button
        onClick={handleNext}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-50 text-gray-800 p-2 rounded-full z-10 hover:bg-opacity-75 transition-all duration-200"
      >
        <ChevronRight />
      </button>
    </div>
  );
}
