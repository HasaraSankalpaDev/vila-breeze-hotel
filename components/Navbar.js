"use client";

import React, { useState, useEffect } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
      const sections = [
        "home",
        "about",
        "rooms",
        "amenities",
        "gallery",
        "contact",
      ];
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => setIsOpen((v) => !v);
  const closeMenu = () => setIsOpen(false);

  const scrollToSection = (e, sectionId) => {
    e.preventDefault();
    closeMenu();
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 88;
      const top =
        element.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  const navLinks = [
    {
      id: "home",
      label: "Home",
      desc: "Welcome & overview",
      icon: <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />,
    },
    {
      id: "about",
      label: "About",
      desc: "Our story & values",
      icon: (
        <>
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="12" />
          <line x1="12" y1="16" x2="12.01" y2="16" />
        </>
      ),
    },
    {
      id: "rooms",
      label: "Rooms",
      desc: "Suites & villas",
      icon: (
        <>
          <path d="M2 22V12a2 2 0 012-2h16a2 2 0 012 2v10" />
          <path d="M2 17h20" />
          <rect x="7" y="2" width="10" height="10" rx="1" />
        </>
      ),
    },
    {
      id: "amenities",
      label: "Amenities",
      desc: "Spa, pool & dining",
      icon: (
        <>
          <path d="M17 8h1a4 4 0 010 8h-1" />
          <path d="M3 8h14v9a4 4 0 01-4 4H7a4 4 0 01-4-4V8z" />
          <line x1="6" y1="2" x2="6" y2="4" />
          <line x1="10" y1="2" x2="10" y2="4" />
          <line x1="14" y1="2" x2="14" y2="4" />
        </>
      ),
    },
    {
      id: "gallery",
      label: "Gallery",
      desc: "Photos & views",
      icon: (
        <>
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <polyline points="21 15 16 10 5 21" />
        </>
      ),
    },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Jost:wght@300;400;500;600&display=swap');

        /* ── Base ── */
        .vsb-nav {
          font-family: 'Jost', sans-serif;
          position: fixed;
          top: 0; left: 0; right: 0;
          z-index: 1000;
          background: #fff;
          border-bottom: 1px solid rgba(200,218,235,0.5);
          transition: box-shadow 0.5s ease, border-color 0.5s ease, background 0.5s ease;
        }
        .vsb-nav.scrolled {
          background: rgba(255,255,255,0.97);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          box-shadow: 0 1px 0 rgba(10,40,80,0.06), 0 8px 40px rgba(10,40,80,0.06);
          border-bottom-color: transparent;
        }

        /* ── 3-column inner: logo | links (center) | right ── */
        .vsb-inner {
          display: grid;
          grid-template-columns: 1fr auto 1fr;
          align-items: center;
          height: 80px;
          padding: 0 2.5rem;
          max-width: 1440px;
          margin: 0 auto;
          transition: height 0.4s cubic-bezier(0.16,1,0.3,1);
        }
        .vsb-nav.scrolled .vsb-inner { height: 66px; }

        /* ── Logo ── */
        .vsb-logo {
          display: flex;
          flex-direction: column;
          line-height: 1;
          text-decoration: none;
          gap: 2px;
          justify-self: start;
        }
        .vsb-logo-top {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.5rem;
          font-weight: 400;
          letter-spacing: 0.06em;
          color: #0a2850;
          transition: color 0.3s;
          white-space: nowrap;
        }
        .vsb-logo-top em { font-style: italic; font-weight: 300; color: #1b6fc8; }
        .vsb-logo-sub {
          font-size: 0.47rem;
          font-weight: 500;
          letter-spacing: 0.35em;
          text-transform: uppercase;
          color: #8aabcc;
        }
        .vsb-logo:hover .vsb-logo-top { color: #1b6fc8; }

        /* ── Centered nav links ── */
        .vsb-links {
          display: flex;
          align-items: center;
          list-style: none;
          margin: 0;
          padding: 0;
          justify-self: center;
        }
        .vsb-link {
          position: relative;
          display: inline-flex;
          align-items: center;
          padding: 0.55rem 1rem;
          font-size: 0.68rem;
          font-weight: 500;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          text-decoration: none;
          color: #4a6b8a;
          white-space: nowrap;
          transition: color 0.25s;
        }
        .vsb-link::after {
          content: '';
          position: absolute;
          bottom: 6px; left: 1rem; right: 1rem;
          height: 1px;
          background: #1b6fc8;
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.35s cubic-bezier(0.16,1,0.3,1);
        }
        .vsb-link:hover, .vsb-link.active { color: #0a2850; }
        .vsb-link:hover::after, .vsb-link.active::after { transform: scaleX(1); }

        /* ── Right side ── */
        .vsb-right {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          justify-self: end;
        }

        /* ── CTA (desktop only) ── */
        .vsb-cta {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.6rem 1.4rem;
          font-family: 'Jost', sans-serif;
          font-size: 0.65rem;
          font-weight: 600;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          text-decoration: none;
          color: #fff;
          background: #0a2850;
          border: 1px solid #0a2850;
          border-radius: 2px;
          cursor: pointer;
          white-space: nowrap;
          transition: background 0.3s, box-shadow 0.3s, transform 0.2s;
        }
        .vsb-cta:hover {
          background: #1b6fc8;
          border-color: #1b6fc8;
          box-shadow: 0 4px 20px rgba(27,111,200,0.28);
          transform: translateY(-1px);
        }
        .vsb-cta svg { transition: transform 0.3s; }
        .vsb-cta:hover svg { transform: translateX(2px); }

        /* ── Hamburger ── */
        .vsb-hamburger {
          display: none;
          flex-direction: column;
          gap: 5px;
          cursor: pointer;
          padding: 8px;
          background: none;
          border: none;
          border-radius: 4px;
          transition: background 0.2s;
        }
        .vsb-hamburger:hover { background: rgba(10,40,80,0.05); }
        .vsb-hamburger span {
          display: block;
          width: 22px; height: 1.5px;
          background: #0a2850;
          transition: all 0.4s cubic-bezier(0.16,1,0.3,1);
          transform-origin: center;
        }
        .vsb-hamburger.open span:nth-child(1) { transform: translateY(6.5px) rotate(45deg); }
        .vsb-hamburger.open span:nth-child(2) { opacity: 0; transform: scaleX(0); }
        .vsb-hamburger.open span:nth-child(3) { transform: translateY(-6.5px) rotate(-45deg); }

        /* ────────────────────────────────────────
           FULL-WIDTH DROP MENU
        ──────────────────────────────────────── */
        .vsb-drop {
          position: fixed;
          top: 80px; left: 0; right: 0;
          background: #fff;
          border-top: 1px solid rgba(200,218,235,0.5);
          box-shadow: 0 30px 80px rgba(10,40,80,0.1);
          z-index: 999;
          transform: translateY(-12px);
          opacity: 0;
          visibility: hidden;
          pointer-events: none;
          transition:
            transform 0.45s cubic-bezier(0.16,1,0.3,1),
            opacity 0.35s ease,
            visibility 0.45s ease;
        }
        .vsb-nav.scrolled ~ .vsb-drop { top: 66px; }
        .vsb-drop.open {
          transform: translateY(0);
          opacity: 1;
          visibility: visible;
          pointer-events: all;
        }

        /* Centered content inside drop */
        .vsb-drop-body {
          display: flex;
          justify-content: center;
          padding: 2.5rem 2.5rem 2rem;
        }

        .vsb-drop-grid {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 0;
          width: 100%;
          max-width: 860px;
        }

        .vsb-drop-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          padding: 1.25rem 1rem 1.5rem;
          text-decoration: none;
          border-right: 1px solid rgba(200,218,235,0.35);
          transition: background 0.2s;
          border-radius: 4px;
        }
        .vsb-drop-item:last-child { border-right: none; }
        .vsb-drop-item:hover { background: rgba(27,111,200,0.04); }

        .vsb-drop-icon {
          width: 38px; height: 38px;
          border-radius: 50%;
          background: rgba(27,111,200,0.07);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 0.7rem;
          transition: background 0.25s, transform 0.25s;
        }
        .vsb-drop-item:hover .vsb-drop-icon {
          background: rgba(27,111,200,0.14);
          transform: translateY(-2px);
        }
        .vsb-drop-icon svg { stroke: #4a6b8a; transition: stroke 0.25s; }
        .vsb-drop-item:hover .vsb-drop-icon svg { stroke: #1b6fc8; }

        .vsb-drop-label {
          font-size: 0.64rem;
          font-weight: 600;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #0a2850;
          margin-bottom: 0.3rem;
        }
        .vsb-drop-desc {
          font-size: 0.7rem;
          font-weight: 300;
          color: #7a9ab8;
          line-height: 1.4;
        }

        /* Footer bar */
        .vsb-drop-footer {
          border-top: 1px solid rgba(200,218,235,0.4);
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 2.5rem;
          padding: 0.9rem 2.5rem;
          flex-wrap: wrap;
        }
        .vsb-drop-footer-item {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.63rem;
          font-weight: 500;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #8aabcc;
        }
        .vsb-drop-footer-item svg { stroke: #8aabcc; flex-shrink: 0; }
        .vsb-drop-footer-cta {
          margin-left: 1rem;
        }

        /* ── Responsive ── */
        @media (max-width: 960px) {
          .vsb-links { display: none; }
          .vsb-nav-cta { display: none; } /* Hides reserve button on mobile */
          .vsb-hamburger { display: flex; }
          .vsb-inner { grid-template-columns: 1fr auto; }
        }
        @media (max-width: 640px) {
          .vsb-inner { padding: 0 1.25rem; }
          .vsb-drop-body { padding: 1.5rem 1rem; }
          .vsb-drop-grid { grid-template-columns: repeat(2, 1fr); gap: 0.5rem; }
          .vsb-drop-item { border-right: none; border-bottom: 1px solid rgba(200,218,235,0.3); border-radius: 6px; }
          .vsb-drop-footer { padding: 0.9rem 1rem; gap: 1rem; }
          .vsb-drop-footer-cta { margin-left: 0; }
        }
      `}</style>

      {/* ── Navbar ── */}
      <nav
        className={`vsb-nav${scrolled ? " scrolled" : ""}`}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="vsb-inner">
          {/* Logo */}
          <a
            href="#home"
            className="vsb-logo"
            onClick={(e) => scrollToSection(e, "home")}
            aria-label="Villa Sea Breeze"
          >
            <span className="vsb-logo-top">
              Villa <em>Sea Breeze</em>
            </span>
            <span className="vsb-logo-sub">Luxury Coastal Resort</span>
          </a>

          {/* Centered links */}
          <ul className="vsb-links" role="list">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={`vsb-link${activeSection === link.id ? " active" : ""}`}
                  onClick={(e) => scrollToSection(e, link.id)}
                  aria-current={activeSection === link.id ? "page" : undefined}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Right: CTA + hamburger */}
          <div className="vsb-right">
            <a
              href="#contact"
              className="vsb-cta vsb-nav-cta"
              onClick={(e) => scrollToSection(e, "contact")}
            >
              Reserve
              <svg
                width="11"
                height="11"
                viewBox="0 0 12 12"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2 6h8M6 2l4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            <button
              className={`vsb-hamburger${isOpen ? " open" : ""}`}
              onClick={toggleMenu}
              aria-expanded={isOpen}
              aria-label="Toggle menu"
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </nav>

      {/* ── Full-width Drop Menu (mobile) ── */}
      <div
        className={`vsb-drop${isOpen ? " open" : ""}`}
        aria-hidden={!isOpen}
        role="dialog"
      >
        {/* Centered grid */}
        <div className="vsb-drop-body">
          <nav className="vsb-drop-grid" aria-label="Site sections">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="vsb-drop-item"
                onClick={(e) => scrollToSection(e, link.id)}
                tabIndex={isOpen ? 0 : -1}
              >
                <span className="vsb-drop-icon">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {link.icon}
                  </svg>
                </span>
                <span className="vsb-drop-label">{link.label}</span>
                <span className="vsb-drop-desc">{link.desc}</span>
              </a>
            ))}
          </nav>
        </div>

        {/* Footer info bar */}
        <div className="vsb-drop-footer">
          <span className="vsb-drop-footer-item">
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            Maldives, Indian Ocean
          </span>
          <span className="vsb-drop-footer-item">
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.81a19.79 19.79 0 01-3.07-8.7A2 2 0 012.18 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.91 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 14.92z" />
            </svg>
            +1 800 SEA BREEZE
          </span>
          <span className="vsb-drop-footer-item">
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,13 2,6" />
            </svg>
            hello@villaseabreeze.com
          </span>
          <a
            href="#contact"
            className="vsb-cta vsb-drop-footer-cta"
            onClick={(e) => scrollToSection(e, "contact")}
            tabIndex={isOpen ? 0 : -1}
          >
            Book Now
            <svg
              width="11"
              height="11"
              viewBox="0 0 12 12"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M2 6h8M6 2l4 4-4 4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>
      </div>
    </>
  );
};

export default Navbar;
