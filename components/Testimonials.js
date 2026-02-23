"use client";

import React from "react";

const testimonials = [
  {
    id: 1,
    name: "Sarah M.",
    location: "London, United Kingdom",
    rating: 5,
    text: "Absolutely breathtaking. The ocean view from our suite was unlike anything we'd experienced. Staff were attentive without being intrusive — pure luxury.",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
  },
  {
    id: 2,
    name: "James K.",
    location: "Sydney, Australia",
    rating: 5,
    text: "The beachfront villa exceeded every expectation. Waking to the sound of waves and stepping directly onto our private beach felt surreal. We'll be back.",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
  },
  {
    id: 3,
    name: "Anika R.",
    location: "Berlin, Germany",
    rating: 5,
    text: "From the airport pickup to the Ayurvedic spa treatments, every touchpoint was seamless. Sri Lanka is magical and Villa Sea Breeze made it unforgettable.",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80",
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="vsb-testimonials">
      <div className="vsb-blob vsb-blob-tl" aria-hidden="true" />
      <div className="vsb-blob vsb-blob-br" aria-hidden="true" />

      <div className="vsb-testimonials-inner">
        <div className="vsb-header">
          <div className="vsb-eyebrow">
            <span className="vsb-eyebrow-line" />
            Guest Reviews
          </div>
          <h2 className="vsb-heading">
            What Our <em>Guests Say</em>
          </h2>
          <p className="vsb-subheading">
            Don't just take our word for it — hear from those who have
            experienced the magic of Villa Sea Breeze firsthand.
          </p>
        </div>

        <div className="vsb-testimonials-grid">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="vsb-testimonial-card">
              <div className="vsb-stars">
                {"★".repeat(testimonial.rating)}
                {"☆".repeat(5 - testimonial.rating)}
              </div>
              <p className="vsb-testimonial-text">"{testimonial.text}"</p>
              <div className="vsb-testimonial-author">
                <div className="vsb-testimonial-avatar">
                  <img src={testimonial.avatar} alt={testimonial.name} />
                </div>
                <div className="vsb-testimonial-info">
                  <div className="vsb-testimonial-name">{testimonial.name}</div>
                  <div className="vsb-testimonial-location">
                    {testimonial.location}
                  </div>
                </div>
              </div>
              <span className="vsb-card-bar" aria-hidden="true" />
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=Jost:wght@300;400;500;600&display=swap');

        .vsb-testimonials {
          font-family: 'Jost', sans-serif;
          background: #e8f4fd;
          padding: 7rem 5rem;
          position: relative;
          overflow: hidden;
        }

        .vsb-blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          pointer-events: none;
          opacity: 0.06;
        }
        .vsb-blob-tl { width: 480px; height: 480px; background: #1b6fc8; top: -120px; left: -120px; }
        .vsb-blob-br { width: 560px; height: 560px; background: #1b6fc8; bottom: -160px; right: -160px; }

        .vsb-testimonials-inner {
          position: relative;
          z-index: 1;
          max-width: 1280px;
          margin: 0 auto;
        }

        .vsb-header {
          text-align: center;
          margin-bottom: 3.5rem;
        }

        .vsb-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 0.7rem;
          font-size: 0.62rem;
          font-weight: 600;
          letter-spacing: 0.32em;
          text-transform: uppercase;
          color: #1b6fc8;
          margin-bottom: 1rem;
        }
        .vsb-eyebrow-line { display: block; width: 28px; height: 1px; background: #1b6fc8; }

        .vsb-heading {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(2.8rem, 5vw, 4.5rem);
          font-weight: 300;
          line-height: 1.05;
          color: #0a2850;
          margin: 0 0 1rem;
        }
        .vsb-heading em { font-style: italic; color: #1b6fc8; }

        .vsb-subheading {
          font-size: 0.9rem;
          font-weight: 300;
          color: #5a7a9a;
          max-width: 460px;
          margin: 0 auto;
          line-height: 1.75;
        }

        .vsb-testimonials-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
        }

        .vsb-testimonial-card {
          position: relative;
          background: #ffffff;
          border-radius: 4px;
          padding: 2rem 1.75rem;
          box-shadow: 0 10px 30px rgba(0,0,0,0.05);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          animation: vsbFadeUp 0.5s ease both;
          border: 1px solid rgba(200,218,235,0.5);
        }

        .vsb-testimonial-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 20px 40px rgba(0,0,0,0.1);
        }

        .vsb-card-bar {
          position: absolute;
          bottom: 0; left: 0; right: 0;
          height: 2px;
          background: linear-gradient(to right, #1b6fc8, #6ab4e8);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.4s cubic-bezier(0.16,1,0.3,1);
        }
        .vsb-testimonial-card:hover .vsb-card-bar { transform: scaleX(1); }

        .vsb-stars {
          color: #f5a623;
          font-size: 0.85rem;
          margin-bottom: 1rem;
          letter-spacing: 2px;
        }

        .vsb-testimonial-text {
          font-size: 0.92rem;
          font-weight: 300;
          color: #5a7a9a;
          line-height: 1.75;
          font-style: italic;
          margin: 0 0 1.5rem;
        }

        .vsb-testimonial-author {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .vsb-testimonial-avatar {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          overflow: hidden;
          border: 2px solid rgba(27,111,200,0.15);
          flex-shrink: 0;
        }

        .vsb-testimonial-avatar img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .vsb-testimonial-name {
          font-size: 0.85rem;
          font-weight: 600;
          color: #0a2850;
          margin: 0 0 0.2rem;
        }

        .vsb-testimonial-location {
          font-size: 0.74rem;
          color: #8aabcc;
        }

        @keyframes vsbFadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        @media (max-width: 1100px) {
          .vsb-testimonials { padding: 5rem 3rem; }
        }

        @media (max-width: 860px) {
          .vsb-testimonials { padding: 4rem 1.5rem; }
          .vsb-testimonials-grid { grid-template-columns: 1fr; }
        }

        @media (max-width: 480px) {
          .vsb-testimonial-card { padding: 1.5rem; }
        }
      `}</style>
    </section>
  );
};

export default Testimonials;
