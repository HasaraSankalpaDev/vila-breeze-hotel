"use client";

import React from "react";

const amenities = [
  {
    id: 1,
    title: "Private Beach",
    desc: "Exclusive powdery white sand with sun loungers and beach service",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=200&q=80",
  },
  {
    id: 2,
    title: "Infinity Pool",
    desc: "Ocean-facing pool open from sunrise to midnight",
    image:
      "https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?w=200&q=80",
  },
  {
    id: 3,
    title: "Fine Dining",
    desc: "Farm-to-table Sri Lankan and international cuisine",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=200&q=80",
  },
  {
    id: 4,
    title: "Wellness Spa",
    desc: "Ayurvedic treatments and holistic therapies by the sea",
    image:
      "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=200&q=80",
  },
  {
    id: 5,
    title: "Airport Pickup",
    desc: "Complimentary chauffeur from Colombo Bandaranaike Airport",
    image:
      "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=200&q=80",
  },
  {
    id: 6,
    title: "Free WiFi",
    desc: "High-speed fibre broadband throughout the property",
    image:
      "https://images.unsplash.com/photo-1488509082528-cefbba5ad692?w=200&q=80",
  },
  {
    id: 7,
    title: "Ocean View Rooms",
    desc: "Every suite frames spectacular Indian Ocean vistas",
    image:
      "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?w=200&q=80",
  },
  {
    id: 8,
    title: "Free Parking",
    desc: "Secure, complimentary parking for all hotel guests",
    image:
      "https://images.unsplash.com/photo-1561501900-3701fa6a0864?w=800&q=80",
  },
];

const Amenities = () => {
  return (
    <section id="amenities" className="vsb-amenities">
      <div className="vsb-container">
        <div className="vsb-section-header">
          <p className="vsb-tag">What We Offer</p>
          <h2 className="vsb-section-title">
            World-Class <em>Amenities</em>
          </h2>
        </div>

        <div className="vsb-amenities-grid">
          {amenities.map((amenity) => (
            <div key={amenity.id} className="vsb-amenity-card">
              <div className="vsb-amenity-img">
                <img src={amenity.image} alt={amenity.title} />
              </div>
              <h4>{amenity.title}</h4>
              <p>{amenity.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=DM+Sans:wght@300;400;500;600&display=swap');

        .vsb-amenities {
          font-family: 'DM Sans', sans-serif;
          background: #0a3d6b;
          padding: 96px 5vw;
        }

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
          color: #7ec4ef;
          margin-bottom: 12px;
        }

        .vsb-section-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(2rem, 3.8vw, 3rem);
          font-weight: 300;
          color: #ffffff;
          line-height: 1.15;
          margin: 0;
        }

        .vsb-section-title em {
          font-style: italic;
          color: #7ec4ef;
        }

        .vsb-amenities-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
        }

        .vsb-amenity-card {
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 12px;
          padding: 34px 20px 28px;
          text-align: center;
          transition: background 0.3s, transform 0.3s;
        }

        .vsb-amenity-card:hover {
          background: rgba(255, 255, 255, 0.12);
          transform: translateY(-5px);
        }

        .vsb-amenity-img {
          width: 68px;
          height: 68px;
          border-radius: 50%;
          overflow: hidden;
          margin: 0 auto 16px;
          border: 2px solid rgba(255, 255, 255, 0.18);
        }

        .vsb-amenity-img img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .vsb-amenity-card h4 {
          font-size: 0.84rem;
          font-weight: 600;
          letter-spacing: 0.05em;
          color: #ffffff;
          margin: 0 0 7px;
        }

        .vsb-amenity-card p {
          font-size: 0.78rem;
          font-weight: 300;
          color: rgba(255, 255, 255, 0.5);
          line-height: 1.5;
          margin: 0;
        }

        @media (max-width: 1024px) {
          .vsb-amenities-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .vsb-amenities-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 480px) {
          .vsb-amenities-grid {
            grid-template-columns: 1fr;
          }
          
          .vsb-amenity-card {
            padding: 28px 16px 22px;
          }
        }
      `}</style>
    </section>
  );
};

export default Amenities;
