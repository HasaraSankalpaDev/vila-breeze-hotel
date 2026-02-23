"use client";

import React from "react";

const rooms = [
  {
    id: 1,
    name: "Ocean View Suite",
    description:
      "Wake to panoramic ocean vistas from your private balcony. King-size bed, rainfall shower, and direct beach access included.",
    price: 280,
    badge: "Most Popular",
    badgeBg: "#1565a8",
    image:
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
    features: ["King Bed", "Ocean Balcony", "Free WiFi", "Mini Bar"],
  },
  {
    id: 2,
    name: "Beachfront Villa",
    description:
      "Step directly onto the sand from your private terrace. Plunge pool, outdoor dining space, and butler service included.",
    price: 480,
    badge: "Exclusive",
    badgeBg: "#0a3d6b",
    image:
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800&q=80",
    features: [
      "Plunge Pool",
      "Butler Service",
      "Private Terrace",
      "Beach Access",
    ],
  },
  {
    id: 3,
    name: "Garden Retreat",
    description:
      "Tranquility amid lush tropical gardens with a four-poster bed, open-air bathroom, and private garden patio for yoga.",
    price: 175,
    badge: "Serene Escape",
    badgeBg: "#2e7d6b",
    image:
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&q=80",
    features: ["Four-Poster Bed", "Garden View", "Open Bath", "Yoga Deck"],
  },
];

const Rooms = () => {
  const scrollToContact = (e) => {
    e.preventDefault();
    const el = document.getElementById("contact");
    if (el) {
      const top = el.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <section id="rooms" className="vsb-rooms">
      <div className="vsb-container">
        <div className="vsb-section-header">
          <div className="vsb-eyebrow">
            <span className="vsb-eyebrow-line" />
            Accommodations
          </div>
          <h2 className="vsb-heading">
            Rooms & <em>Suites</em>
          </h2>
        </div>

        <div className="vsb-rooms-grid">
          {rooms.map((room) => (
            <div key={room.id} className="vsb-room-card">
              <div className="vsb-room-img">
                <img src={room.image} alt={room.name} />
                <span
                  className="vsb-room-badge"
                  style={{ background: room.badgeBg }}
                >
                  {room.badge}
                </span>
              </div>
              <div className="vsb-room-body">
                <h3>{room.name}</h3>
                <p>{room.description}</p>
                <div className="vsb-room-feats">
                  {room.features.map((feature) => (
                    <span key={feature} className="vsb-feat-pill">
                      {feature}
                    </span>
                  ))}
                </div>
                <div className="vsb-room-footer">
                  <div className="vsb-price-block">
                    <strong>${room.price}</strong>
                    <span>per night</span>
                  </div>
                  <a
                    href="#contact"
                    className="vsb-btn-book"
                    onClick={scrollToContact}
                  >
                    Book Now
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=DM+Sans:wght@300;400;500;600&display=swap');

        .vsb-rooms {
          font-family: 'DM Sans', sans-serif;
          background: #f0f8ff;
          padding: 96px 5vw;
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

        .vsb-container {
          max-width: 1180px;
          margin: 0 auto;
        }

        .vsb-section-header {
          text-align: center;
          margin-bottom: 54px;
        }

        .vsb-tag {
          display: inline-block;
          font-size: 0.68rem;
          font-weight: 600;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: #1565a8;
          margin-bottom: 12px;
        }
 .vsb-heading {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(2.8rem, 5vw, 4.5rem);
          font-weight: 300;
          line-height: 1.05;
          color: #0a2850;
          margin: 0 0 1rem;
        }
        .vsb-heading em { font-style: italic; color: #1b6fc8; }
        .vsb-section-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(2rem, 3.8vw, 3rem);
          font-weight: 300;
         color: #0a2850;
          line-height: 1.15;
          margin: 0;
        }

        .vsb-section-title em {
          font-style: italic;
          color: #1e88d8;
        }

        .vsb-rooms-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 28px;
        }

        .vsb-room-card {
          background: #ffffff;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 4px 24px rgba(10,61,107,0.10);
          transition: transform 0.35s, box-shadow 0.35s;
          border: 1px solid #d0e4f5;
        }

        .vsb-room-card:hover {
          transform: translateY(-7px);
          box-shadow: 0 12px 48px rgba(10,61,107,0.16);
        }

        .vsb-room-img {
          height: 230px;
          position: relative;
          overflow: hidden;
        }

        .vsb-room-img img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.55s;
        }

        .vsb-room-card:hover .vsb-room-img img {
          transform: scale(1.07);
        }

        .vsb-room-badge {
          position: absolute;
          top: 14px;
          left: 14px;
          color: #ffffff;
          font-size: 0.63rem;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          padding: 5px 13px;
          border-radius: 50px;
          background: #1565a8;
        }

        .vsb-room-body {
          padding: 26px 28px;
        }

        .vsb-room-body h3 {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.5rem;
          font-weight: 400;
          color: #0a3d6b;
          margin: 0 0 8px;
        }

        .vsb-room-body p {
          font-size: 0.87rem;
          font-weight: 300;
          color: #5a7a9a;
          line-height: 1.7;
          margin: 0 0 18px;
        }

        .vsb-room-feats {
          display: flex;
          flex-wrap: wrap;
          gap: 7px;
          margin-bottom: 20px;
        }

        .vsb-feat-pill {
          font-size: 0.69rem;
          font-weight: 500;
          color: #1565a8;
          background: #e8f4fd;
          padding: 4px 12px;
          border-radius: 50px;
        }

        .vsb-room-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-top: 1px solid #d0e4f5;
          padding-top: 18px;
        }

        .vsb-price-block {
          display: flex;
          flex-direction: column;
        }

        .vsb-price-block strong {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.8rem;
          font-weight: 400;
          color: #1565a8;
          line-height: 1.2;
        }

        .vsb-price-block span {
          font-size: 0.74rem;
          color: #5a7a9a;
        }

        .vsb-btn-book {
          padding: 10px 22px;
          background: #1565a8;
          color: #ffffff;
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          text-decoration: none;
          border-radius: 50px;
          transition: background 0.3s, transform 0.2s;
          display: inline-block;
        }

        .vsb-btn-book:hover {
          background: #0a3d6b;
          transform: translateY(-2px);
        }

        @media (max-width: 1024px) {
          .vsb-rooms-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .vsb-rooms-grid {
            grid-template-columns: 1fr;
          }
          
          .vsb-room-body {
            padding: 20px 22px;
          }
        }

        @media (max-width: 480px) {
          .vsb-room-img {
            height: 200px;
          }
          
          .vsb-room-feats {
            gap: 5px;
          }
          
          .vsb-feat-pill {
            font-size: 0.65rem;
            padding: 3px 8px;
          }
        }
      `}</style>
    </section>
  );
};

export default Rooms;
