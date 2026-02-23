"use client";

import React from "react";

const Footer = () => {
  const scrollToSection = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <footer className="vsb-footer">
      <div className="vsb-footer-inner">
        <div className="vsb-footer-top">
          <div className="vsb-footer-col vsb-footer-brand">
            <span className="vsb-footer-logo">
              Villa <em>Sea Breeze</em>
            </span>
            <p className="vsb-footer-desc">
              A luxury beachfront sanctuary on the shores of Kepungoda, Sri
              Lanka — where the ocean becomes your backyard and every moment is
              an indulgence.
            </p>
          </div>

          <div className="vsb-footer-col">
            <h5 className="vsb-footer-title">Quick Links</h5>
            <ul className="vsb-footer-links">
              <li>
                <a href="#home" onClick={(e) => scrollToSection(e, "home")}>
                  Home
                </a>
              </li>
              <li>
                <a href="#about" onClick={(e) => scrollToSection(e, "about")}>
                  About Us
                </a>
              </li>
              <li>
                <a href="#rooms" onClick={(e) => scrollToSection(e, "rooms")}>
                  Rooms & Suites
                </a>
              </li>
              <li>
                <a
                  href="#amenities"
                  onClick={(e) => scrollToSection(e, "amenities")}
                >
                  Amenities
                </a>
              </li>
              <li>
                <a
                  href="#gallery"
                  onClick={(e) => scrollToSection(e, "gallery")}
                >
                  Gallery
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  onClick={(e) => scrollToSection(e, "contact")}
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div className="vsb-footer-col">
            <h5 className="vsb-footer-title">Contact</h5>
            <ul className="vsb-footer-links">
              <li>
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Kepungoda, Sri Lanka
                </a>
              </li>
              <li>
                <a href="tel:+94112345678">+94 (0) 11 234 5678</a>
              </li>
              <li>
                <a href="mailto:reservations@villaseabreeze.lk">
                  reservations@villaseabreeze.lk
                </a>
              </li>
              <li>
                <span>24/7 Concierge</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="vsb-footer-bottom">
          <p className="vsb-copyright">
            &copy; {new Date().getFullYear()} Villa Sea Breeze · Kepungoda, Sri
            Lanka · All Rights Reserved
          </p>
          <div className="vsb-socials">
            <a href="#" aria-label="Instagram" className="vsb-social-link">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="18" cy="6" r="1.5" />
              </svg>
            </a>
            <a href="#" aria-label="Facebook" className="vsb-social-link">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
            <a href="#" aria-label="Twitter" className="vsb-social-link">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
              </svg>
            </a>
            <a href="#" aria-label="TripAdvisor" className="vsb-social-link">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <circle cx="12" cy="12" r="10" />
                <circle cx="8" cy="12" r="1" fill="currentColor" />
                <circle cx="16" cy="12" r="1" fill="currentColor" />
                <path d="M12 16a4 4 0 0 1-4-4" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=Jost:wght@300;400;500;600&display=swap');

        .vsb-footer {
          font-family: 'Jost', sans-serif;
          background: #0a2850;
          padding: 5rem 5rem 2.5rem;
          color: #ffffff;
        }

        .vsb-footer-inner {
          max-width: 1280px;
          margin: 0 auto;
        }

        .vsb-footer-top {
          display: grid;
          grid-template-columns: 1.6fr 1fr 1fr;
          gap: 4rem;
          margin-bottom: 3rem;
        }

        .vsb-footer-brand {
          max-width: 320px;
        }

        .vsb-footer-logo {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.6rem;
          font-weight: 400;
          color: #ffffff;
          display: block;
          margin-bottom: 1rem;
        }

        .vsb-footer-logo em {
          font-style: italic;
          color: #7ec4ef;
        }

        .vsb-footer-desc {
          font-size: 0.87rem;
          font-weight: 300;
          color: rgba(255,255,255,0.42);
          line-height: 1.75;
          margin: 0;
        }

        .vsb-footer-title {
          font-size: 0.69rem;
          font-weight: 700;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #7ec4ef;
          margin: 0 0 1.25rem;
        }

        .vsb-footer-links {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .vsb-footer-links li {
          margin-bottom: 0.65rem;
        }

        .vsb-footer-links a,
        .vsb-footer-links span {
          font-size: 0.87rem;
          font-weight: 300;
          color: rgba(255,255,255,0.48);
          text-decoration: none;
          transition: color 0.25s ease;
          cursor: pointer;
        }

        .vsb-footer-links a:hover {
          color: #ffffff;
        }

        .vsb-footer-bottom {
          border-top: 1px solid rgba(255,255,255,0.09);
          padding-top: 1.75rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .vsb-copyright {
          font-size: 0.79rem;
          color: rgba(255,255,255,0.3);
          margin: 0;
        }

        .vsb-socials {
          display: flex;
          gap: 0.65rem;
        }

        .vsb-social-link {
          width: 38px;
          height: 38px;
          background: rgba(255,255,255,0.07);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: rgba(255,255,255,0.48);
          transition: all 0.25s ease;
        }

        .vsb-social-link:hover {
          background: #1b6fc8;
          color: #ffffff;
          transform: translateY(-3px);
        }

        @media (max-width: 1100px) {
          .vsb-footer { padding: 5rem 3rem 2.5rem; }
        }

        @media (max-width: 860px) {
          .vsb-footer { padding: 4rem 1.5rem 2rem; }
          .vsb-footer-top {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
          .vsb-footer-brand { max-width: 100%; }
          .vsb-footer-bottom {
            flex-direction: column;
            gap: 1rem;
            text-align: center;
          }
        }

        @media (max-width: 480px) {
          .vsb-footer { padding: 3rem 1.5rem 1.5rem; }
          .vsb-socials { gap: 0.5rem; }
          .vsb-social-link {
            width: 34px;
            height: 34px;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
