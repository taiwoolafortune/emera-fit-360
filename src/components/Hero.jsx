'use client'; 

import { useState, useEffect, useRef } from 'react';
import styles from './Hero.module.css';

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const carouselRef = useRef(null);

  const slides = [
    {
      id: 0,
      url: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=1600",
      alt: "Woman prepping nutritional ingredients in kitchen"
    },
    {
      id: 1,
      url: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=1600",
      alt: "Relaxed wellness setting for mindfulness and mental clarity"
    },
    {
      id: 2,
      url: "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?q=80&w=1600",
      alt: "Premium organic supplements and clean herbal products"
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  // Auto-play interval logic (pauses completely when cursor hovers over card)
  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      nextSlide();
    }, 4000);

    return () => clearInterval(timer);
  }, [isPaused]);

  // Keyboard navigation tracking loop
  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      nextSlide();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prevSlide();
    }
  };

  return (
    <section className={styles.hero}>
      <h1 className={styles.title}>Sink Into Strength.</h1>
      
      {/* Interactive Carousel Frame */}
      <div 
        ref={carouselRef}
        className={styles.bannerWrapper}
        tabIndex="0" 
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onKeyDown={handleKeyDown}
        aria-label="Product Image Carousel. Use left and right arrow keys to navigate slides."
      >
        <div 
          className={styles.sliderTrack} 
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {slides.map((slide) => (
            <div key={slide.id} className={styles.slide}>
              <img 
                src={slide.url} 
                alt={slide.alt} 
                className={styles.bannerImg}
              />
            </div>
          ))}
        </div>

        <button className={styles.ctaBtn}>Shop Fitness ➔</button>
      </div>

      {/* Swipe Dot Indicators */}
      <div className={styles.indicatorContainer}>
        {slides.map((_, index) => (
          <button
            key={index}
            aria-label={`Go to slide ${index + 1}`}
            className={`${styles.indicator} ${currentSlide === index ? styles.active : ''}`}
            onClick={() => setCurrentSlide(index)}
          />
        ))}
      </div>
    </section>
  );
}