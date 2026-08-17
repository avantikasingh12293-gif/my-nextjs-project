"use client";

import { useState } from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import data from "../data/data.json";

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("ALL");

  // JSON se projects data
  const projects = data.projects;

  const categories = [
    "ALL",
    "KITCHEN",
    "BATHROOM",
    "OUTDOORS",
    "HOME OFFICE",
  ];

  // Filter projects
  const filteredProjects =
    activeCategory === "ALL"
      ? projects
      : projects.filter(
          (project) => project.category === activeCategory
        );

  return (
    <section className="projects-section">
      <div className="container">

        {/* Heading */}
        <div className="section-heading text-center">
          <h2>Our latest projects</h2>

          <div className="heading-line">
            <span></span>
            <i></i>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="categories">

          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={`category ${
                activeCategory === category ? "active" : ""
              }`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}

        </div>

        {/* Project Slider */}
        <div className="projects-wrapper">

          {/* Previous Button */}
          <button
            className="slider-btn prev-project"
            type="button"
          >
            ←
          </button>

          <Swiper
            modules={[Navigation]}
            navigation={{
              prevEl: ".prev-project",
              nextEl: ".next-project",
            }}
            spaceBetween={10}
            loop={filteredProjects.length > 4}
            breakpoints={{
              // Mobile
              0: {
                slidesPerView: 1,
              },

              // Small device
              576: {
                slidesPerView: 2,
              },

              // Tablet
              768: {
                slidesPerView: 2,
              },

              // Desktop
              992: {
                slidesPerView: 4,
              },
            }}
            className="projects-swiper"
          >

            {filteredProjects.map((project) => (
              <SwiperSlide key={project.id}>

                <div className="project-card">

                  <img
                    src={project.image}
                    alt={project.title}
                  />

                </div>

              </SwiperSlide>
            ))}

          </Swiper>

          {/* Next Button */}
          <button
            className="slider-btn next-project"
            type="button"
          >
            →
          </button>

        </div>

        {/* View All Button */}
        <div className="view-projects text-center">

          <a href="#">
            <span>View all projects</span>
            <span>→</span>
          </a>

        </div>

      </div>
    </section>
  );
}