"use client";

import React from "react";

const stats = [
  { number: "12+", label: "Years of Excellence" },
  { number: "8", label: "Luxury Suites" },
  { number: "98%", label: "Guest Satisfaction" },
];

const About = () => {
  const scrollToSection = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <section id="about" className="vsb-about">
      <div className="vsb-container">
        {/* ── Left: 4-image mosaic ── */}
        <div className="vsb-about-images">
          {/* A – large top-left */}
          <div className="vsb-img vsb-img-a">
            <img
              src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=900&q=80"
              alt="Villa aerial view"
            />
          </div>

          {/* B – tall right, spans 2 rows */}
          <div className="vsb-img vsb-img-b">
            <img
              src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80"
              alt="Hotel lobby"
            />
            <div className="vsb-img-badge">
              <span className="vsb-img-badge-num">
                12<sup>+</sup>
              </span>
              <span className="vsb-img-badge-lbl">
                Years of
                <br />
                Excellence
              </span>
            </div>
          </div>

          {/* C – bottom-left */}
          <div className="vsb-img vsb-img-c">
            <img
              src="https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=600&q=80"
              alt="Beachfront dining"
            />
          </div>

          {/* D – bottom-middle */}
          <div className="vsb-img vsb-img-d">
            <img
              src="https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800&q=80"
              alt="Infinity pool"
            />
          </div>
        </div>

        {/* ── Right: Content ── */}
        <div className="vsb-about-content">
          <div className="vsb-eyebrow">
            <span className="vsb-eyebrow-line" />
            Our Story
          </div>

          <h2 className="vsb-heading">
            A sanctuary{" "}
            <em>
              carved
              <br />
              by the sea
            </em>
          </h2>

          <p className="vsb-body">
            Nestled along the pristine coastline of Kepungoda, Villa Sea Breeze
            is Sri&nbsp;Lanka's most intimate beachfront retreat. Set against a
            canvas of turquoise Indian Ocean waters and swaying palms, our
            luxury villa offers an unrivalled blend of natural splendour and
            refined comfort.
          </p>
          <p className="vsb-body">
            From the moment you arrive, every detail — from hand-selected linen
            to the plunge pool shimmering at sunset — is curated to ensure your
            stay feels effortlessly exceptional.
          </p>

          {/* Stats */}
          <div className="vsb-stats">
            {stats.map((s) => (
              <div key={s.label} className="vsb-stat">
                <span className="vsb-stat-num">{s.number}</span>
                <span className="vsb-stat-lbl">{s.label}</span>
              </div>
            ))}
          </div>

          {/* CTA */}
          <a
            href="#contact"
            className="vsb-cta"
            onClick={(e) => scrollToSection(e, "contact")}
          >
            Inquire About Availability
            <svg
              width="13"
              height="13"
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
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=Jost:wght@300;400;500;600&display=swap');

        /* ── Base container for all sections ── */
        .vsb-container {
          max-width: 1280px;
          margin: 0 auto;
          width: 100%;
        }

        /* ── Section layout ── */
        .vsb-about {
          font-family: 'Jost', sans-serif;
          padding: 7rem 5rem;
          background: #f9fbfd;
          overflow: hidden;
        }

        .vsb-about .vsb-container {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 5rem;
          align-items: center;
        }

        /* ── Mosaic grid ── */
        .vsb-about-images {
          display: grid;
          grid-template-columns: 1fr 0.9fr;
          grid-template-rows: 1fr 1fr;
          gap: 0.65rem;
          height: 580px;
        }

        .vsb-img {
          position: relative;
          border-radius: 4px;
          overflow: hidden;
          box-shadow: 0 12px 40px rgba(10,40,80,0.13);
        }

        .vsb-img img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.8s cubic-bezier(0.16,1,0.3,1);
        }
        .vsb-img:hover img { transform: scale(1.05); }

        .vsb-img-a { grid-column: 1; grid-row: 1; }
        .vsb-img-b { grid-column: 2; grid-row: 1 / 3; }
        .vsb-img-c { grid-column: 1; grid-row: 2; }
        .vsb-img-d { grid-column: 1; grid-row: 2; display: none; }

        .vsb-img-badge {
          position: absolute;
          bottom: 1.25rem;
          left: 1rem;
          right: 1rem;
          background: rgba(255,255,255,0.95);
          backdrop-filter: blur(12px);
          border-radius: 3px;
          padding: 0.75rem 1rem;
          display: flex;
          align-items: center;
          gap: 0.6rem;
          box-shadow: 0 4px 20px rgba(10,40,80,0.12);
        }

        .vsb-img-badge-num {
          font-family: 'Cormorant Garamond', serif;
          font-size: 2rem;
          font-weight: 300;
          line-height: 1;
          color: #0a2850;
        }

        .vsb-img-badge-num sup {
          font-size: 0.9rem;
          color: #1b6fc8;
        }

        .vsb-img-badge-lbl {
          font-size: 0.58rem;
          font-weight: 600;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #4a6b8a;
          line-height: 1.5;
        }

        /* ── Content column ── */
        .vsb-about-content {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .vsb-eyebrow {
          display: flex;
          align-items: center;
          gap: 0.7rem;
          font-size: 0.62rem;
          font-weight: 600;
          letter-spacing: 0.32em;
          text-transform: uppercase;
          color: #1b6fc8 !important;
        }

        .vsb-eyebrow-line {
          display: block;
          width: 28px;
          height: 1px;
          background: #1b6fc8;
        }

        .vsb-heading {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(2.6rem, 4vw, 4rem);
          font-weight: 300;
          line-height: 1.08;
          color: #0a2850;
          margin: 0;
          letter-spacing: 0.01em;
        }

        .vsb-heading em {
          font-style: italic;
          font-weight: 300;
          color: #1b6fc8;
        }

        .vsb-body {
          font-size: 0.93rem;
          font-weight: 300;
          line-height: 1.8;
          color: #5a7a9a;
          margin: 0;
        }

        .vsb-stats {
          display: flex;
          padding: 1.5rem 0;
          border-top: 1px solid rgba(200,218,235,0.6);
          border-bottom: 1px solid rgba(200,218,235,0.6);
        }

        .vsb-stat {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 0.3rem;
          padding: 0 1.5rem;
          border-right: 1px solid rgba(200,218,235,0.6);
        }
        .vsb-stat:first-child { padding-left: 0; }
        .vsb-stat:last-child { border-right: none; padding-right: 0; }

        .vsb-stat-num {
          font-family: 'Cormorant Garamond', serif;
          font-size: 2.8rem;
          font-weight: 300;
          line-height: 1;
          color: #0a2850;
        }

        .vsb-stat-lbl {
          font-size: 0.58rem;
          font-weight: 600;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #8aabcc;
        }

        .vsb-cta {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          align-self: flex-start;
          padding: 0.75rem 1.75rem;
          background: #0a2850;
          color: #fff;
          font-size: 0.65rem;
          font-weight: 600;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          text-decoration: none;
          border: 1px solid #0a2850;
          border-radius: 2px;
          transition: background 0.3s, box-shadow 0.3s, transform 0.2s;
        }
        .vsb-cta:hover {
          background: #1b6fc8;
          border-color: #1b6fc8;
          box-shadow: 0 6px 24px rgba(27,111,200,0.28);
          transform: translateY(-1px);
        }
        .vsb-cta svg { transition: transform 0.3s; }
        .vsb-cta:hover svg { transform: translateX(3px); }

        /* ── Responsive ── */
        @media (max-width: 1100px) {
          .vsb-about { padding: 5rem 3rem; }
          .vsb-about .vsb-container { gap: 3rem; }
          .vsb-about-images { height: 480px; }
        }

        @media (max-width: 860px) {
          .vsb-about .vsb-container {
            grid-template-columns: 1fr;
          }
          .vsb-about { padding: 4rem 1.5rem; }
          .vsb-about-images { height: 400px; }
        }

        @media (max-width: 480px) {
          .vsb-about-images {
            grid-template-columns: 1fr;
            grid-template-rows: 260px;
            height: auto;
          }
          .vsb-img-a { grid-row: 1; grid-column: 1; }
          .vsb-img-b { display: none; }
          .vsb-img-c { display: none; }
          .vsb-stats { flex-direction: column; gap: 1rem; }
          .vsb-stat { border-right: none; border-bottom: 1px solid rgba(200,218,235,0.6); padding: 0 0 1rem; }
          .vsb-stat:last-child { border-bottom: none; }
        }
      `}</style>
    </section>
  );
};

export default About;
