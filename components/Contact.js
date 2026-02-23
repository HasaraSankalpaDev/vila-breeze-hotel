"use client";

import React, { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    fname: "",
    lname: "",
    email: "",
    phone: "",
    checkin: "",
    checkout: "",
    room: "",
    msg: "",
  });

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log("Form submitted:", formData);
    alert("Thank you for your enquiry. We'll get back to you soon!");
  };

  return (
    <section id="contact" className="vsb-contact">
      <div className="vsb-blob vsb-blob-tl" aria-hidden="true" />
      <div className="vsb-blob vsb-blob-br" aria-hidden="true" />

      <div className="vsb-contact-inner">
        <div className="vsb-contact-grid">
          {/* Left Column - Info */}
          <div className="vsb-contact-info">
            <div className="vsb-header">
              <div className="vsb-eyebrow">
                <span className="vsb-eyebrow-line" />
                Get in Touch
              </div>
              <h2 className="vsb-heading">
                Plan Your <em>Perfect Escape</em>
              </h2>
            </div>

            <p className="vsb-contact-description">
              Our dedicated concierge team is available around the clock to
              craft a bespoke experience tailored to your every desire.
            </p>

            <div className="vsb-contact-map">
              <img
                src="https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80"
                alt="Sri Lanka coastline"
              />
            </div>

            <div className="vsb-contact-details">
              <div className="vsb-contact-detail">
                <div className="vsb-contact-icon">📍</div>
                <div className="vsb-contact-text">
                  <h5>Address</h5>
                  <p>
                    Kepungoda Beach Road, Kepungoda,
                    <br />
                    Western Province, Sri Lanka
                  </p>
                </div>
              </div>

              <div className="vsb-contact-detail">
                <div className="vsb-contact-icon">📞</div>
                <div className="vsb-contact-text">
                  <h5>Phone</h5>
                  <p>+94 (0) 11 234 5678</p>
                </div>
              </div>

              <div className="vsb-contact-detail">
                <div className="vsb-contact-icon">✉️</div>
                <div className="vsb-contact-text">
                  <h5>Email</h5>
                  <p>reservations@villaseabreeze.lk</p>
                </div>
              </div>

              <div className="vsb-contact-detail">
                <div className="vsb-contact-icon">🕐</div>
                <div className="vsb-contact-text">
                  <h5>Concierge</h5>
                  <p>24 hours · 7 days a week</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Form */}
          <div className="vsb-contact-form-wrap">
            <h3 className="vsb-form-title">Reserve Your Stay</h3>
            <form onSubmit={handleSubmit}>
              <div className="vsb-form-row">
                <div className="vsb-form-group">
                  <label htmlFor="fname">First Name</label>
                  <input
                    type="text"
                    id="fname"
                    value={formData.fname}
                    onChange={handleChange}
                    placeholder="Jane"
                    required
                  />
                </div>
                <div className="vsb-form-group">
                  <label htmlFor="lname">Last Name</label>
                  <input
                    type="text"
                    id="lname"
                    value={formData.lname}
                    onChange={handleChange}
                    placeholder="Doe"
                    required
                  />
                </div>
              </div>

              <div className="vsb-form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="jane@example.com"
                  required
                />
              </div>

              <div className="vsb-form-group">
                <label htmlFor="phone">Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+1 (555) 000-0000"
                />
              </div>

              <div className="vsb-form-row">
                <div className="vsb-form-group">
                  <label htmlFor="checkin">Check-in</label>
                  <input
                    type="date"
                    id="checkin"
                    value={formData.checkin}
                    onChange={handleChange}
                  />
                </div>
                <div className="vsb-form-group">
                  <label htmlFor="checkout">Check-out</label>
                  <input
                    type="date"
                    id="checkout"
                    value={formData.checkout}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="vsb-form-group">
                <label htmlFor="room">Room Type</label>
                <select id="room" value={formData.room} onChange={handleChange}>
                  <option value="">Select a room…</option>
                  <option value="ocean">Ocean View Suite — $280/night</option>
                  <option value="beachfront">
                    Beachfront Villa — $480/night
                  </option>
                  <option value="garden">
                    Garden Retreat Room — $175/night
                  </option>
                </select>
              </div>

              <div className="vsb-form-group">
                <label htmlFor="msg">Special Requests</label>
                <textarea
                  id="msg"
                  value={formData.msg}
                  onChange={handleChange}
                  placeholder="Dietary requirements, celebrations, special arrangements…"
                />
              </div>

              <button type="submit" className="vsb-btn-submit">
                Send Enquiry
              </button>
            </form>
          </div>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=Jost:wght@300;400;500;600&display=swap');

        .vsb-contact {
          font-family: 'Jost', sans-serif;
          background: #ffffff;
          padding: 7rem 5rem;
          position: relative;
          overflow: hidden;
        }

        .vsb-blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          pointer-events: none;
          opacity: 0.03;
        }
        .vsb-blob-tl { width: 480px; height: 480px; background: #1b6fc8; top: -120px; left: -120px; }
        .vsb-blob-br { width: 560px; height: 560px; background: #1b6fc8; bottom: -160px; right: -160px; }

        .vsb-contact-inner {
          position: relative;
          z-index: 1;
          max-width: 1280px;
          margin: 0 auto;
        }

        .vsb-contact-grid {
          display: grid;
          grid-template-columns: 1fr 1.3fr;
          gap: 5rem;
          align-items: start;
        }

        /* Header Styles (matching Gallery) */
        .vsb-header {
          margin-bottom: 1.5rem;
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
          margin: 0;
        }
        .vsb-heading em { font-style: italic; color: #1b6fc8; }

        .vsb-contact-description {
          font-size: 0.95rem;
          font-weight: 300;
          color: #5a7a9a;
          line-height: 1.8;
          margin: 0 0 2rem;
        }

        .vsb-contact-map {
          height: 220px;
          border-radius: 8px;
          overflow: hidden;
          margin-bottom: 2rem;
          box-shadow: 0 4px 24px rgba(10,61,107,0.10);
          border: 1px solid rgba(200,218,235,0.5);
        }

        .vsb-contact-map img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .vsb-contact-details {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .vsb-contact-detail {
          display: flex;
          align-items: flex-start;
          gap: 1rem;
        }

        .vsb-contact-icon {
          width: 42px;
          height: 42px;
          background: #e8f4fd;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1rem;
          flex-shrink: 0;
          color: #1b6fc8;
          border: 1px solid rgba(27,111,200,0.15);
        }

        .vsb-contact-text h5 {
          font-size: 0.69rem;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #8aabcc;
          margin: 0 0 0.2rem;
        }

        .vsb-contact-text p {
          font-size: 0.9rem;
          color: #0a2850;
          margin: 0;
          line-height: 1.5;
        }

        /* Form Styles */
        .vsb-contact-form-wrap {
          background: #f0f8ff;
          border: 1px solid rgba(200,218,235,0.8);
          border-radius: 12px;
          padding: 2.75rem 2.5rem;
          box-shadow: 0 4px 24px rgba(10,61,107,0.08);
        }

        .vsb-form-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.9rem;
          font-weight: 300;
          color: #0a2850;
          margin: 0 0 1.75rem;
        }

        .vsb-form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }

        .vsb-form-group {
          margin-bottom: 1.25rem;
        }

        .vsb-form-group label {
          display: block;
          font-size: 0.69rem;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #8aabcc;
          margin-bottom: 0.4rem;
        }

        .vsb-form-group input,
        .vsb-form-group textarea,
        .vsb-form-group select {
          width: 100%;
          padding: 0.8rem 1rem;
          background: #ffffff;
          border: 1.5px solid rgba(200,218,235,0.8);
          border-radius: 6px;
          font-family: 'Jost', sans-serif;
          font-size: 0.9rem;
          color: #0a2850;
          transition: all 0.3s ease;
          outline: none;
        }

        .vsb-form-group input:focus,
        .vsb-form-group textarea:focus,
        .vsb-form-group select:focus {
          border-color: #1b6fc8;
          box-shadow: 0 0 0 3px rgba(27,111,200,0.12);
        }

        .vsb-form-group input::placeholder,
        .vsb-form-group textarea::placeholder {
          color: #aac4d8;
          font-weight: 300;
        }

        .vsb-form-group textarea {
          height: 100px;
          resize: vertical;
        }

        .vsb-form-group select {
          cursor: pointer;
          appearance: none;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%235a7a9a' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 1rem center;
          background-size: 12px;
        }

        .vsb-btn-submit {
          width: 100%;
          padding: 0.9rem;
          background: #1b6fc8;
          color: #ffffff;
          font-family: 'Jost', sans-serif;
          font-size: 0.8rem;
          font-weight: 600;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          border: none;
          border-radius: 4px;
          cursor: pointer;
          transition: all 0.3s ease;
          margin-top: 0.5rem;
        }

        .vsb-btn-submit:hover {
          background: #0a2850;
          transform: translateY(-2px);
          box-shadow: 0 6px 24px rgba(27,111,200,0.28);
        }

        /* Animation */
        @keyframes vsbFadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .vsb-contact-info,
        .vsb-contact-form-wrap {
          animation: vsbFadeUp 0.5s ease both;
        }

        /* Responsive */
        @media (max-width: 1100px) {
          .vsb-contact { padding: 5rem 3rem; }
          .vsb-contact-grid { gap: 3rem; }
        }

        @media (max-width: 860px) {
          .vsb-contact { padding: 4rem 1.5rem; }
          .vsb-contact-grid {
            grid-template-columns: 1fr;
            gap: 2.5rem;
          }
          .vsb-contact-form-wrap {
            padding: 2rem 1.5rem;
          }
        }

        @media (max-width: 480px) {
          .vsb-form-row {
            grid-template-columns: 1fr;
            gap: 0;
          }
          .vsb-contact-map {
            height: 180px;
          }
          .vsb-contact-detail {
            gap: 0.75rem;
          }
          .vsb-contact-icon {
            width: 36px;
            height: 36px;
            font-size: 0.9rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Contact;
