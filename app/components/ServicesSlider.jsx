"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import data from "../data/data.json";

<Swiper
    modules={[Navigation, Autoplay]}
    navigation
    loop={true}
    spaceBetween={15}
    autoplay={{
        delay: 4000,
        disableOnInteraction: false
    }}
    breakpoints={{
        // Mobile
        0: {
            slidesPerView: 2
        },

        // Small tablet
        576: {
            slidesPerView: 2
        },

        // Tablet
        768: {
            slidesPerView: 3
        },

        // Desktop
        992: {
            slidesPerView: 4
        },

        // Large desktop
        1200: {
            slidesPerView: 5
        }
    }}
    className="services-swiper"
></Swiper>

export default function ServicesSlider() {

     const services = data.services; 
    return (
        <section className="services-section" id="services">

            <div className="container">

                {/* Heading */}
                <div className="services-heading text-center">

                    <h2>
                        Our Services
                    </h2>

                    <div className="heading-decoration">
                        <span></span>
                        <i></i>
                    </div>

                </div>


                {/* Slider */}
                <div className="services-slider-wrapper">

                    <Swiper
                        modules={[Navigation, Autoplay]}
                        navigation
                        loop={true}
                        spaceBetween={20}
                        autoplay={{
                            delay: 4000,
                            disableOnInteraction: false
                        }}
                        breakpoints={{
                            0: {
                                slidesPerView: 1
                            },

                            576: {
                                slidesPerView: 2
                            },

                            768: {
                                slidesPerView: 3
                            },

                            992: {
                                slidesPerView: 4
                            },

                            1200: {
                                slidesPerView: 5
                            }
                        }}
                        className="services-swiper"
                    >

                        {services.map((service) => (

                            <SwiperSlide key={service.id}>

                                <div className="service-card">

                                    {/* Header */}
                                    <div className="service-card-header">

                                        <div className="service-icon">

                                            <i className={service.icon}></i>

                                        </div>

                                        <h3>
                                            {service.title}
                                        </h3>

                                    </div>


                                    {/* Image */}
                                    <div className="service-image">

                                        <img
                                            src={service.image}
                                            alt={service.alt}
                                        />

                                    </div>


                                    {/* Arrow */}
                                    <a
                                        href="#"
                                        className="service-arrow"
                                        aria-label={`${service.title} services`}
                                    >
                                        →
                                    </a>

                                </div>

                            </SwiperSlide>

                        ))}

                    </Swiper>

                </div>

            </div>

        </section>
    );
}