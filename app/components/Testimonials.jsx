"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import data from "../data/data.json";

export default function Testimonials() {
  const testimonials = data.testimonials;

  return (
    <section className="testimonials-section">

      {/* Bootstrap Full Width Container */}
      <div className="container-fluid px-3 px-md-4 px-lg-5">

        {/* Heading */}
        <div className="testimonials-heading text-center">

          <h2>What our clients say</h2>

          <div className="orange-line">
            <span></span>
            <i></i>
          </div>

        </div>


        {/* Slider */}
        <div className="testimonials-container">

          <Swiper
            modules={[Pagination, Autoplay]}

            slidesPerView={1}

            spaceBetween={20}

            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
            }}

            pagination={{
              clickable: true,
            }}

            breakpoints={{
              // Mobile
              0: {
                slidesPerView: 1,
                spaceBetween: 15,
              },

              // Tablet
              768: {
                slidesPerView: 2,
                spaceBetween: 20,
              },

              // Desktop
              992: {
                slidesPerView: 3,
                spaceBetween: 30,
              },
            }}

            className="testimonials-swiper"
          >

            {testimonials.map((testimonial) => (

              <SwiperSlide key={testimonial.id}>

                <div className="testimonial-card">

                  {/* Quote */}
                  <div className="quote">
                    “
                  </div>

                  {/* Text */}
                  <p className="testimonial-text">
                    {testimonial.text}
                  </p>

                  {/* Divider */}
                  <div className="testimonial-divider"></div>

                  {/* Client */}
                  <div className="client-info">

                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                    />

                    <div>
                      <h3>{testimonial.name}</h3>

                      <span>
                        {testimonial.role}
                      </span>
                    </div>

                  </div>

                </div>

              </SwiperSlide>

            ))}

          </Swiper>

        </div>

      </div>

    </section>
  );
}