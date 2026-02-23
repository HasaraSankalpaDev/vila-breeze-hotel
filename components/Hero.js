"use client";

import React, { useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination, EffectFade } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";

const slides = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=1920&q=80",
    alt: "Luxury beachfront pool",
    label: "Infinity Pool",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=1920&q=80",
    alt: "Ocean view suite",
    label: "Ocean Suite",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1920&q=80",
    alt: "Tropical beach resort",
    label: "Private Beach",
  },
  {
    id: 4,
    image:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1920&q=80",
    alt: "Luxury hotel room",
    label: "Deluxe Villa",
  },
  {
    id: 5,
    image:
      "https://images.unsplash.com/photo-1561501900-3701fa6a0864?w=1920&q=80",
    alt: "Sri Lanka coastline",
    label: "Coastline Views",
  },
];

const Hero = () => {
  const scrollToSection = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const top = element.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <section className="vsb-hero" id="home">
      {/* ── Swiper ── */}
      <Swiper
        modules={[Autoplay, Navigation, Pagination, EffectFade]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        autoplay={{
          delay: 5500,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        navigation={{
          prevEl: ".vsb-prev",
          nextEl: ".vsb-next",
        }}
        pagination={{
          el: ".vsb-pagination",
          clickable: true,
          renderBullet: (index, className) =>
            `<button class="${className} vsb-bullet" aria-label="Go to slide ${index + 1}"></button>`,
        }}
        loop
        speed={1100}
        className="vsb-swiper"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="vsb-slide">
              <img
                src={slide.image}
                alt={slide.alt}
                className="vsb-slide-img"
              />
              <div className="vsb-slide-overlay" />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* ── Hero content ── */}
      <div className="vsb-content">
        <span className="vsb-eyebrow ">
          Kepungoda · Sri Lanka · Beachfront Luxury
        </span>

        <h1 className="vsb-title">
          Villa <em>Sea Breeze</em>
        </h1>

        <p className="vsb-subtitle">
          Where turquoise tides meet timeless elegance on the shores of Sri
          Lanka
        </p>

        <div className="vsb-actions">
          <a
            href="#rooms"
            className="vsb-btn-primary"
            onClick={(e) => scrollToSection(e, "rooms")}
          >
            Explore Rooms
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M3 7h8M7 3l4 4-4 4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
          <a
            href="#contact"
            className="vsb-btn-ghost"
            onClick={(e) => scrollToSection(e, "contact")}
          >
            Reserve Now
          </a>
        </div>
      </div>

      {/* ── Slide label (bottom-left) ── */}
      <div className="vsb-slide-label-wrap">
        <div className="vsb-slide-label-line" />
        <span className="vsb-slide-label-text">Maldives, Indian Ocean</span>
      </div>

      {/* ── Custom nav arrows ── */}
      <button className="vsb-arrow vsb-prev" aria-label="Previous slide">
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M15 18l-6-6 6-6" stroke="currentColor" />
        </svg>
      </button>
      <button className="vsb-arrow vsb-next" aria-label="Next slide">
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M9 18l6-6-6-6" stroke="currentColor" />
        </svg>
      </button>

      {/* ── Custom pagination ── */}
      <div className="vsb-pagination" />

      {/* ── Scroll cue ── */}
      <div
        className="vsb-scroll-cue"
        onClick={(e) => scrollToSection({ preventDefault: () => {} }, "about")}
      >
        <span className="vsb-scroll-line" />
        <span className="vsb-scroll-text">Scroll</span>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=Jost:wght@300;400;500;600&display=swap');

        /* ── Section ── */
        .vsb-hero {
          position: relative;
          width: 100%;
          height: 90vh;
          min-height: 620px;
          overflow: hidden;
          font-family: 'Jost', sans-serif;
          background: #060f1e;
        }

        /* ── Swiper fills full section ── */
        .vsb-swiper {
          position: absolute !important;
          inset: 0;
          width: 100%;
          height: 100%;
          z-index: 0;
        }

        .vsb-slide {
          position: relative;
          width: 100%;
          height: 100%;
        }

        .vsb-slide-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          transform: scale(1.04);
          transition: transform 6s ease-out;
          will-change: transform;
        }

        /* Ken-Burns on active slide */
        .swiper-slide-active .vsb-slide-img {
          transform: scale(1);
        }

        .vsb-slide-overlay {
          position: absolute;
          inset: 0;
          background:
            linear-gradient(to bottom, rgba(6,15,30,0.25) 0%, rgba(6,15,30,0.55) 60%, rgba(6,15,30,0.82) 100%),
            linear-gradient(to right, rgba(6,15,30,0.35) 0%, transparent 55%);
        }

        /* ── Hero content ── */
        .vsb-content {
          position: absolute;
          inset: 0;
          z-index: 10;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 0 1.5rem;
          padding-top: 80px;
          pointer-events: none;
            color: #ffff !important;
        }

        .vsb-eyebrow {
          font-size: 0.62rem;
          font-weight: 600;
          letter-spacing: 0.38em;
          text-transform: uppercase;
          color: #ffff !important;
          margin-bottom: 1.4rem;
          display: flex;
          align-items: center;
          gap: 0.8rem;
          animation: vsbFadeIn 1.2s ease forwards;
        }

        .vsb-eyebrow::before,
        .vsb-eyebrow::after {
          content: '';
          width: 30px;
          height: 1px;
          background: #fff;
          display: block;
            color: #ffff !important;
        }

        .vsb-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(3.5rem, 9vw, 7.5rem);
          font-weight: 300;
          line-height: 1;
          color: #fff !important;
          margin: 0 0 1.25rem;
          letter-spacing: 0.02em;
          animation: vsbFadeUp 1.1s 0.15s ease both;
        }

        .vsb-title em {
          font-style: italic;
          font-weight: 300;
          color: #8dcff5;
        }

        .vsb-subtitle {
          font-size: clamp(0.9rem, 1.8vw, 1.1rem);
          font-weight: 300;
          color: rgba(255,255,255,0.72);
          max-width: 460px;
          line-height: 1.65;
          margin: 0 0 2.5rem;
          animation: vsbFadeUp 1.1s 0.3s ease both;
        }

        /* ── Actions ── */
        .vsb-actions {
          display: flex;
          align-items: center;
          gap: 1rem;
          pointer-events: all;
          animation: vsbFadeUp 1.1s 0.45s ease both;
          flex-wrap: wrap;
          justify-content: center;
        }

        .vsb-btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.85rem 2rem;
          background: #1b6fc8;
          color: #fff;
          font-size: 0.68rem;
          font-weight: 600;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          text-decoration: none;
          border-radius: 2px;
          border: 1px solid #1b6fc8;
          transition: background 0.3s, box-shadow 0.3s, transform 0.2s;
          white-space: nowrap;
        }
        .vsb-btn-primary:hover {
          background: #0a4d96;
          border-color: #0a4d96;
          box-shadow: 0 6px 28px rgba(27,111,200,0.4);
          transform: translateY(-2px);
        }
        .vsb-btn-primary svg { transition: transform 0.3s; }
        .vsb-btn-primary:hover svg { transform: translateX(3px); }

        .vsb-btn-ghost {
          display: inline-flex;
          align-items: center;
          padding: 0.85rem 2rem;
          color: rgba(255,255,255,0.85);
          font-size: 0.68rem;
          font-weight: 500;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          text-decoration: none;
          border: 1px solid rgba(255,255,255,0.3);
          border-radius: 2px;
          backdrop-filter: blur(8px);
          transition: background 0.3s, border-color 0.3s, color 0.3s, transform 0.2s;
          white-space: nowrap;
        }
        .vsb-btn-ghost:hover {
          background: rgba(255,255,255,0.12);
          border-color: rgba(255,255,255,0.6);
          color: #fff;
          transform: translateY(-2px);
        }

        /* ── Slide label ── */
        .vsb-slide-label-wrap {
          position: absolute;
          bottom: 3.5rem;
          left: 2.5rem;
          z-index: 20;
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }
        .vsb-slide-label-line {
          width: 32px;
          height: 1px;
          background: rgba(255,255,255,0.4);
        }
        .vsb-slide-label-text {
          font-size: 0.6rem;
          font-weight: 500;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.5);
        }

        /* ── Arrows ── */
        .vsb-arrow {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          z-index: 20;
          width: 48px;
          height: 48px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(255,255,255,0.08);
          border: 1px solid rgba(255,255,255,0.2);
          border-radius: 50%;
          color: #fff;
          cursor: pointer;
          backdrop-filter: blur(10px);
          transition: background 0.25s, border-color 0.25s, transform 0.25s;
        }
        .vsb-arrow:hover {
          background: rgba(255,255,255,0.18);
          border-color: rgba(255,255,255,0.45);
          transform: translateY(-50%) scale(1.08);
        }
        .vsb-prev { left: 1.5rem; }
        .vsb-next { right: 1.5rem; }

        /* Swiper disables arrows if no loop – override */
        .vsb-arrow.swiper-button-disabled {
          opacity: 0.3;
          pointer-events: none;
        }

        /* ── Custom pagination bullets ── */
        .vsb-pagination {
          position: absolute !important;
          bottom: 2rem !important;
          left: 50% !important;
          transform: translateX(-50%) !important;
          z-index: 20;
          display: flex;
          gap: 0.5rem;
          width: auto !important;
        }

        .vsb-bullet {
          width: 22px;
          height: 2px;
          border-radius: 2px;
          background: rgba(255,255,255,0.35);
          border: none;
          cursor: pointer;
          padding: 0;
          transition: background 0.3s, width 0.35s cubic-bezier(0.16,1,0.3,1);
        }

        .vsb-bullet.swiper-pagination-bullet-active {
          background: #fff;
          width: 44px;
        }

        /* ── Scroll cue ── */
        .vsb-scroll-cue {
          position: absolute;
          right: 2.5rem;
          bottom: 3rem;
          z-index: 20;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
          cursor: pointer;
          opacity: 0.5;
          transition: opacity 0.3s;
        }
        .vsb-scroll-cue:hover { opacity: 0.9; }
        .vsb-scroll-line {
          width: 1px;
          height: 40px;
          background: linear-gradient(to bottom, transparent, rgba(255,255,255,0.8));
          animation: vsbScrollPulse 2s infinite;
        }
        .vsb-scroll-text {
          font-size: 0.55rem;
          font-weight: 500;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.7);
          writing-mode: vertical-rl;
        }

        /* ── Animations ── */
        @keyframes vsbFadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }

        @keyframes vsbFadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        @keyframes vsbScrollPulse {
          0%, 100% { transform: scaleY(1); opacity: 1; }
          50%       { transform: scaleY(0.6); opacity: 0.4; }
        }

        /* ── Responsive ── */
        @media (max-width: 640px) {
          .vsb-slide-label-wrap,
          .vsb-scroll-cue { display: none; }
          .vsb-prev { left: 0.75rem; }
          .vsb-next { right: 0.75rem; }
          .vsb-arrow { width: 40px; height: 40px; }
        }
      `}</style>
    </section>
  );
};

export default Hero;
