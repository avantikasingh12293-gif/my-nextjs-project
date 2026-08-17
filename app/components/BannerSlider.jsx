"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import data from "../data/data.json";

export default function BannerSlider() {
  const slides = data.banner;

  return (
    <Swiper
      modules={[Navigation, Pagination, Autoplay]}
      navigation
      pagination={{ clickable: true }}
      autoplay={{
        delay: 5000,
        disableOnInteraction: false,
      }}
      loop={true}
      speed={800}
    >
      {slides.map((slide) => (
        <SwiperSlide key={slide.id}>
          <section className="hero">

            {/* Image */}
            <div className="hero-image">
              <img
                src={slide.image}
                alt={slide.title}
              />

              <div className="image-overlay"></div>
            </div>

            {/* Content */}
            <div className="hero-content">

              <div className="eyebrow">
                {slide.eyebrow}
              </div>

              <h1>
                {slide.title}
              </h1>

              <p className="hero-description">
                {slide.description}
              </p>

              {/* Buttons */}
              <div className="hero-actions">

                <a
                  href={slide.buttonLink}
                  className="primary-btn"
                >
                  <span>{slide.buttonText}</span>
                  <span>→</span>
                </a>

                <a
                  href={slide.workLink}
                  className="play-link"
                >
                  <span className="play-button">
                    ▶
                  </span>

                  <span>
                    {slide.workText}
                  </span>
                </a>

              </div>

            </div>

            {/* Dots */}
            <div className="dots-decoration">
              {Array.from({ length: 16 }).map((_, index) => (
                <span key={index}></span>
              ))}
            </div>

            {/* Corner */}
            <div className="corner-decoration">
              <span className="corner-line horizontal"></span>
              <span className="corner-line vertical"></span>
              <span className="corner-line small-horizontal"></span>
            </div>

          </section>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}