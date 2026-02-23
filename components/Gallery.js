"use client";

import React, { useState } from "react";

const galleryImages = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800&q=80",
    alt: "Beachfront pool at sunset",
    title: "Beachfront Infinity Pool",
    category: "pool",
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&q=80",
    alt: "Luxury ocean suite",
    title: "Ocean View Suite",
    category: "rooms",
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80",
    alt: "Private beach with palms",
    title: "Private Beach Access",
    category: "beach",
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    alt: "Aerial villa view",
    title: "Villa Aerial Perspective",
    category: "pool",
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
    alt: "Fine dining setup",
    title: "Sunset Fine Dining",
    category: "dining",
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&q=80",
    alt: "Spa treatment room",
    title: "Ayurvedic Wellness Spa",
    category: "spa",
  },
  {
    id: 7,
    src: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80",
    alt: "Villa interior",
    title: "Beachfront Villa Interior",
    category: "rooms",
  },
  {
    id: 8,
    src: "https://images.unsplash.com/photo-1561501900-3701fa6a0864?w=800&q=80",
    alt: "Sri Lanka coastline",
    title: "Kepungoda Coastline",
    category: "beach",
  },
  {
    id: 9,
    src: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&q=80",
    alt: "Beach dinner",
    title: "Private Beach Dinner",
    category: "dining",
  },
];

const categories = [
  { id: "all", label: "All" },
  { id: "beach", label: "Beach" },
  { id: "pool", label: "Pool" },
  { id: "rooms", label: "Rooms" },
  { id: "dining", label: "Dining" },
  { id: "spa", label: "Spa" },
];

// Which images get wide/tall spans
const wideIds = new Set([1, 4]);
const tallIds = new Set([6]);

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [lightbox, setLightbox] = useState(null); // image id

  const filtered =
    activeCategory === "all"
      ? galleryImages
      : galleryImages.filter((img) => img.category === activeCategory);

  const currentIdx =
    lightbox !== null ? filtered.findIndex((img) => img.id === lightbox) : -1;
  const currentImg = currentIdx >= 0 ? filtered[currentIdx] : null;

  const openLightbox = (id) => {
    setLightbox(id);
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    setLightbox(null);
    document.body.style.overflow = "";
  };

  const navigate = (dir) => {
    if (currentIdx < 0) return;
    const next =
      dir === "prev"
        ? currentIdx > 0
          ? currentIdx - 1
          : filtered.length - 1
        : currentIdx < filtered.length - 1
          ? currentIdx + 1
          : 0;
    setLightbox(filtered[next].id);
  };

  // keyboard nav
  React.useEffect(() => {
    const handler = (e) => {
      if (!lightbox) return;
      if (e.key === "ArrowLeft") navigate("prev");
      if (e.key === "ArrowRight") navigate("next");
      if (e.key === "Escape") closeLightbox();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [lightbox, currentIdx]);

  return (
    <section id="gallery" className="vsb-gallery">
      <div className="vsb-blob vsb-blob-tl" aria-hidden="true" />
      <div className="vsb-blob vsb-blob-br" aria-hidden="true" />

      <div className="vsb-gallery-inner">
        {/* ── Header ── */}
        <div className="vsb-header">
          <div className="vsb-eyebrow">
            <span className="vsb-eyebrow-line" />
            Visual Journey
          </div>
          <h2 className="vsb-heading">
            Life at <em>Villa Sea Breeze</em>
          </h2>
          <p className="vsb-subheading">
            Immerse yourself in the beauty of our paradise through captivating
            moments captured by guests and our professional photography team.
          </p>
        </div>

        {/* ── Filters ── */}
        <div className="vsb-filters" role="tablist">
          {categories.map((cat) => (
            <button
              key={cat.id}
              role="tab"
              aria-selected={activeCategory === cat.id}
              className={`vsb-filter${activeCategory === cat.id ? " vsb-filter-active" : ""}`}
              onClick={() => setActiveCategory(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* ── Masonry-style grid ── */}
        <div className="vsb-grid">
          {filtered.map((img, i) => {
            const isWide = wideIds.has(img.id);
            const isTall = tallIds.has(img.id);
            return (
              <div
                key={img.id}
                className={`vsb-tile${isWide ? " vsb-tile-wide" : ""}${isTall ? " vsb-tile-tall" : ""}`}
                style={{ animationDelay: `${i * 0.05}s` }}
                onClick={() => openLightbox(img.id)}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="vsb-tile-img"
                />
                <div className="vsb-tile-overlay" />
                <div className="vsb-tile-info">
                  <span className="vsb-tile-cat">{img.category}</span>
                  <h3 className="vsb-tile-title">{img.title}</h3>
                </div>
                <div className="vsb-tile-expand" aria-hidden="true">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    stroke="currentColor"
                  >
                    <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                  </svg>
                </div>
                <span className="vsb-tile-bar" aria-hidden="true" />
              </div>
            );
          })}
        </div>

        {/* ── View all CTA ── */}
        {activeCategory !== "all" && (
          <div className="vsb-view-all">
            <button
              className="vsb-view-btn"
              onClick={() => setActiveCategory("all")}
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                stroke="currentColor"
              >
                <rect x="3" y="3" width="7" height="7" />
                <rect x="14" y="3" width="7" height="7" />
                <rect x="3" y="14" width="7" height="7" />
                <rect x="14" y="14" width="7" height="7" />
              </svg>
              View Full Gallery
            </button>
          </div>
        )}
      </div>

      {/* ── Lightbox ── */}
      {currentImg && (
        <div
          className="vsb-lightbox"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="vsb-lightbox-inner"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close */}
            <button
              className="vsb-lb-btn vsb-lb-close"
              onClick={closeLightbox}
              aria-label="Close"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                strokeWidth="1.5"
                strokeLinecap="round"
                stroke="currentColor"
              >
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>

            {/* Counter */}
            <div className="vsb-lb-counter">
              {currentIdx + 1} / {filtered.length}
            </div>

            {/* Prev */}
            <button
              className="vsb-lb-btn vsb-lb-prev"
              onClick={() => navigate("prev")}
              aria-label="Previous"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                stroke="currentColor"
              >
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>

            {/* Image */}
            <img
              src={currentImg.src}
              alt={currentImg.alt}
              className="vsb-lb-img"
            />

            {/* Next */}
            <button
              className="vsb-lb-btn vsb-lb-next"
              onClick={() => navigate("next")}
              aria-label="Next"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                stroke="currentColor"
              >
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>

            {/* Caption */}
            <div className="vsb-lb-caption">
              <p className="vsb-lb-title">{currentImg.title}</p>
              <p className="vsb-lb-sub">{currentImg.alt}</p>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=Jost:wght@300;400;500;600&display=swap');

        /* ── Section ── */
        .vsb-gallery {
          font-family: 'Jost', sans-serif;
          background: #f4f8fc;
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

        /* ── Inner container ── */
        .vsb-gallery-inner {
          position: relative;
          z-index: 1;
          max-width: 1280px;
          margin: 0 auto;
        }

        /* ── Header ── */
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

        /* ── Filters ── */
        .vsb-filters {
          display: flex;
          justify-content: center;
          gap: 0.5rem;
          flex-wrap: wrap;
          margin-bottom: 3rem;
        }

        .vsb-filter {
          padding: 0.5rem 1.25rem;
          font-family: 'Jost', sans-serif;
          font-size: 0.63rem;
          font-weight: 600;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #5a7a9a;
          background: #fff;
          border: 1px solid rgba(200,218,235,0.7);
          border-radius: 2px;
          cursor: pointer;
          transition: all 0.25s ease;
        }
        .vsb-filter:hover {
          color: #0a2850;
          background: #f0f6fc;
          border-color: rgba(27,111,200,0.3);
        }
        .vsb-filter-active {
          color: #fff;
          background: #1b6fc8;
          border-color: #1b6fc8;
          box-shadow: 0 4px 16px rgba(27,111,200,0.3);
        }
        .vsb-filter-active:hover { color: #fff; background: #1b6fc8; }

        /* ── Grid ── */
        .vsb-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          grid-auto-rows: 260px;
          gap: 1px;
          background: rgba(200,218,235,0.5);
          border: 1px solid rgba(200,218,235,0.5);
          border-radius: 4px;
          overflow: hidden;
          margin-bottom: 1.5rem;
        }

        /* ── Tile ── */
        .vsb-tile {
          position: relative;
          overflow: hidden;
          cursor: pointer;
          background: #e8f0f8;
          animation: vsbFadeUp 0.5s ease both;
        }

        .vsb-tile-wide { grid-column: span 2; }
        .vsb-tile-tall { grid-row: span 2; }

        .vsb-tile-img {
          width: 100%; height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.8s cubic-bezier(0.16,1,0.3,1);
        }
        .vsb-tile:hover .vsb-tile-img { transform: scale(1.07); }

        /* Gradient overlay */
        .vsb-tile-overlay {
          position: absolute; inset: 0;
          background: linear-gradient(to top, rgba(10,25,50,0.75) 0%, rgba(10,25,50,0.1) 50%, transparent 100%);
          opacity: 0;
          transition: opacity 0.4s ease;
        }
        .vsb-tile:hover .vsb-tile-overlay { opacity: 1; }

        /* Info */
        .vsb-tile-info {
          position: absolute;
          bottom: 1.25rem; left: 1.25rem; right: 1.25rem;
          transform: translateY(6px);
          opacity: 0;
          transition: all 0.4s cubic-bezier(0.16,1,0.3,1);
        }
        .vsb-tile:hover .vsb-tile-info { opacity: 1; transform: translateY(0); }

        .vsb-tile-cat {
          display: inline-block;
          font-size: 0.55rem;
          font-weight: 700;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.65);
          margin-bottom: 0.3rem;
        }

        .vsb-tile-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.15rem;
          font-weight: 300;
          color: #fff;
          margin: 0;
          line-height: 1.2;
        }

        /* Expand icon top-right */
        .vsb-tile-expand {
          position: absolute;
          top: 1rem; right: 1rem;
          width: 32px; height: 32px;
          border-radius: 2px;
          background: rgba(255,255,255,0.15);
          border: 1px solid rgba(255,255,255,0.25);
          backdrop-filter: blur(8px);
          display: flex; align-items: center; justify-content: center;
          color: #fff;
          opacity: 0;
          transition: opacity 0.3s, background 0.3s;
        }
        .vsb-tile:hover .vsb-tile-expand { opacity: 1; }
        .vsb-tile-expand:hover { background: rgba(255,255,255,0.25); }

        /* Bottom accent bar */
        .vsb-tile-bar {
          position: absolute;
          bottom: 0; left: 0; right: 0;
          height: 2px;
          background: linear-gradient(to right, #1b6fc8, #6ab4e8);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.4s cubic-bezier(0.16,1,0.3,1);
        }
        .vsb-tile:hover .vsb-tile-bar { transform: scaleX(1); }

        /* ── View all ── */
        .vsb-view-all {
          display: flex;
          justify-content: center;
          margin-top: 1.5rem;
        }

        .vsb-view-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1.75rem;
          font-family: 'Jost', sans-serif;
          font-size: 0.65rem;
          font-weight: 600;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #0a2850;
          background: #fff;
          border: 1px solid rgba(200,218,235,0.8);
          border-radius: 2px;
          cursor: pointer;
          transition: background 0.3s, box-shadow 0.3s, transform 0.2s;
        }
        .vsb-view-btn:hover {
          background: #1b6fc8;
          border-color: #1b6fc8;
          color: #fff;
          box-shadow: 0 6px 24px rgba(27,111,200,0.28);
          transform: translateY(-1px);
        }
        .vsb-view-btn svg { stroke: currentColor; transition: stroke 0.3s; }

        /* ── Lightbox ── */
        .vsb-lightbox {
          position: fixed; inset: 0;
          z-index: 9999;
          background: rgba(6,15,30,0.97);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .vsb-lightbox-inner {
          position: relative;
          width: 100%; height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 4rem 5rem;
        }

        .vsb-lb-img {
          max-width: 100%;
          max-height: 80vh;
          object-fit: contain;
          border-radius: 3px;
          box-shadow: 0 40px 100px rgba(0,0,0,0.5);
        }

        /* Shared button style */
        .vsb-lb-btn {
          position: absolute;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 44px; height: 44px;
          background: rgba(255,255,255,0.08);
          border: 1px solid rgba(255,255,255,0.15);
          border-radius: 2px;
          color: #fff;
          cursor: pointer;
          transition: background 0.25s, border-color 0.25s;
          backdrop-filter: blur(8px);
        }
        .vsb-lb-btn:hover {
          background: rgba(27,111,200,0.4);
          border-color: rgba(27,111,200,0.6);
        }

        .vsb-lb-close  { top: 1.5rem; right: 1.5rem; }
        .vsb-lb-prev   { left: 1.5rem; top: 50%; transform: translateY(-50%); }
        .vsb-lb-next   { right: 1.5rem; top: 50%; transform: translateY(-50%); }
        .vsb-lb-counter {
          position: absolute;
          top: 1.75rem; left: 1.75rem;
          font-size: 0.65rem;
          font-weight: 500;
          letter-spacing: 0.18em;
          color: rgba(255,255,255,0.35);
        }

        .vsb-lb-caption {
          position: absolute;
          bottom: 1.75rem; left: 50%;
          transform: translateX(-50%);
          text-align: center;
          white-space: nowrap;
        }
        .vsb-lb-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.1rem;
          font-weight: 300;
          color: rgba(255,255,255,0.85);
          margin: 0 0 0.2rem;
        }
        .vsb-lb-sub {
          font-size: 0.68rem;
          font-weight: 300;
          color: rgba(255,255,255,0.35);
          margin: 0;
          letter-spacing: 0.06em;
        }

        /* ── Animation ── */
        @keyframes vsbFadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        /* ── Responsive ── */
        @media (max-width: 1100px) {
          .vsb-gallery { padding: 5rem 3rem; }
        }

        @media (max-width: 860px) {
          .vsb-gallery { padding: 4rem 1.5rem; }
          .vsb-grid { grid-template-columns: repeat(2, 1fr); grid-auto-rows: 220px; }
          .vsb-tile-wide { grid-column: span 2; }
          .vsb-tile-tall { grid-row: span 1; }
          .vsb-lightbox-inner { padding: 4rem 1rem; }
        }

        @media (max-width: 540px) {
          .vsb-grid { grid-template-columns: 1fr; grid-auto-rows: 200px; }
          .vsb-tile-wide { grid-column: span 1; }
        }
      `}</style>
    </section>
  );
};

export default Gallery;
