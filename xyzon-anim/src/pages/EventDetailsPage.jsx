import { useState } from "react";
import { events, categoryColors } from "../data/events";

export default function EventDetailsPage({ event, onBack, onViewDetails }) {
  const [registered, setRegistered] = useState(false);
  const isUpcoming = event.status === "upcoming";
  const catColor = categoryColors[event.category] || {};

  const related = events.filter(
    (e) => e.id !== event.id && (e.category === event.category || e.status === event.status)
  ).slice(0, 5);

  return (
    <>
      <style>{`
        .detail-page { padding-top: 70px; min-height: 100vh; background: var(--bg); }

        /* Back bar */
        .detail-back {
          padding: 18px 2rem;
          max-width: 1100px; margin: 0 auto;
          animation: fadeInDown 0.4s ease;
        }
        .back-btn {
          display: inline-flex; align-items: center; gap: 8px;
          background: var(--bg-card);
          border: 1.5px solid var(--border);
          color: var(--text-mid);
          padding: 9px 18px; border-radius: 10px;
          cursor: pointer; font-size: 13px; font-weight: 600;
          transition: all 0.2s;
        }
        .back-btn:hover {
          border-color: var(--primary); color: var(--primary);
          transform: translateX(-3px);
        }

        /* Hero section */
        .detail-hero {
          padding: 10px 2rem 40px;
          max-width: 1100px; margin: 0 auto;
          display: grid; grid-template-columns: 1fr 340px; gap: 36px;
          align-items: start;
          animation: fadeInUp 0.5s ease 0.1s both;
        }
        .detail-main {}
        .detail-tag-row {
          display: flex; gap: 8px; flex-wrap: wrap;
          align-items: center; margin-bottom: 16px;
        }
        .d-badge {
          padding: 5px 14px; border-radius: 100px;
          font-size: 12px; font-weight: 700;
          border: 1.5px solid transparent;
        }
        .detail-icon-title {
          display: flex; align-items: flex-start; gap: 18px;
          margin-bottom: 16px;
        }
        .detail-icon {
          width: 72px; height: 72px; border-radius: 18px;
          display: flex; align-items: center; justify-content: center;
          font-size: 36px; flex-shrink: 0;
          border: 2px solid transparent;
          animation: float 3s ease infinite;
        }
        .detail-title {
          font-size: clamp(1.7rem, 3.5vw, 2.6rem);
          font-weight: 700; line-height: 1.15;
          color: var(--text-dark); margin: 0 0 8px;
        }
        .detail-subtitle {
          font-size: 14px; color: var(--text-mid); font-weight: 500;
        }

        /* Meta grid */
        .detail-meta-grid {
          display: grid; grid-template-columns: 1fr 1fr; gap: 12px;
          margin: 24px 0;
        }
        .meta-card {
          background: var(--bg-card);
          border: 1.5px solid var(--border);
          border-radius: 13px; padding: 14px 16px;
          display: flex; align-items: center; gap: 12px;
        }
        .meta-card-icon { font-size: 20px; }
        .meta-card-label {
          font-size: 10px; text-transform: uppercase;
          letter-spacing: 1px; color: var(--text-light);
          font-weight: 700; margin-bottom: 2px;
        }
        .meta-card-val {
          font-size: 14px; font-weight: 700; color: var(--text-dark);
        }

        /* Tabs content */
        .detail-tabs {
          display: flex; gap: 0;
          border-bottom: 2px solid var(--border);
          margin-bottom: 28px;
        }
        .tab-btn {
          padding: 10px 20px;
          font-size: 13px; font-weight: 700;
          cursor: pointer; border: none;
          background: none; color: var(--text-light);
          border-bottom: 2px solid transparent;
          margin-bottom: -2px; transition: all 0.2s;
        }
        .tab-btn.active { color: var(--primary); border-bottom-color: var(--primary); }
        .tab-btn:hover:not(.active) { color: var(--text-mid); }

        .tab-content { animation: fadeIn 0.3s ease; }
        .about-text {
          font-size: 15px; color: var(--text-mid);
          line-height: 1.8; margin-bottom: 28px;
        }
        .highlights-title {
          font-size: 1.2rem; font-weight: 700; margin-bottom: 16px;
          color: var(--text-dark);
        }
        .highlight-item {
          display: flex; align-items: flex-start; gap: 12px;
          padding: 13px 16px; background: var(--bg-card);
          border: 1.5px solid var(--border);
          border-radius: 12px; margin-bottom: 10px;
          transition: all 0.2s;
        }
        .highlight-item:hover {
          border-color: var(--primary); transform: translateX(4px);
        }
        .highlight-dot {
          width: 8px; height: 8px; border-radius: 50%;
          flex-shrink: 0; margin-top: 5px;
        }
        .highlight-text { font-size: 14px; font-weight: 500; color: var(--text-dark); }

        /* Tags section */
        .tags-section { margin-top: 28px; }
        .tags-title {
          font-size: 11px; font-weight: 700; text-transform: uppercase;
          letter-spacing: 1.5px; color: var(--text-light); margin-bottom: 10px;
        }
        .tags-row { display: flex; gap: 8px; flex-wrap: wrap; }
        .tag-item {
          padding: 6px 14px; border-radius: 9px;
          font-size: 12px; font-weight: 600;
          border: 1.5px solid transparent;
        }

        /* Sticky sidebar */
        .detail-sidebar {
          position: sticky; top: 88px;
        }
        .reg-card {
          background: var(--bg-card);
          border: 1.5px solid var(--border);
          border-radius: 20px; padding: 28px;
          box-shadow: var(--shadow-md);
          animation: scaleIn 0.5s ease 0.2s both;
        }
        .reg-price {
          font-size: 2.2rem; font-weight: 800;
          font-family: 'Cormorant Garamond', serif;
          margin-bottom: 4px;
        }
        .reg-price-sub {
          font-size: 12px; color: var(--text-light); margin-bottom: 20px;
        }

        /* Offer card */
        .offer-card {
          border-radius: 14px; padding: 16px;
          margin-bottom: 18px;
          border: 2px dashed transparent;
          position: relative; overflow: hidden;
        }
        .offer-headline {
          font-size: 15px; font-weight: 800; margin-bottom: 6px;
        }
        .offer-detail {
          font-size: 12px; line-height: 1.6; margin-bottom: 10px;
        }
        .offer-code-box {
          display: flex; align-items: center; justify-content: space-between;
          background: rgba(255,255,255,0.7); border-radius: 9px;
          padding: 8px 12px;
        }
        .offer-code-label { font-size: 10px; text-transform: uppercase; letter-spacing: 1px; }
        .offer-code-val { font-size: 14px; font-weight: 900; letter-spacing: 2px; }

        .reg-btn {
          width: 100%; padding: 15px;
          border-radius: 14px; border: none;
          font-size: 15px; font-weight: 800;
          cursor: pointer; transition: all 0.25s;
          margin-bottom: 12px; letter-spacing: 0.4px;
        }
        .reg-btn.success {
          background: #e6f7f4 !important;
          color: #0e7c65 !important;
          box-shadow: none !important;
        }
        .reg-perks {
          display: flex; flex-direction: column; gap: 8px;
          margin-top: 16px;
          padding-top: 16px;
          border-top: 1px solid var(--border);
        }
        .perk-item {
          display: flex; align-items: center; gap: 8px;
          font-size: 12px; color: var(--text-mid); font-weight: 500;
        }
        .perk-icon { font-size: 14px; }

        /* Related events horizontal scroll */
        .related-section {
          background: var(--bg-card);
          border-top: 1px solid var(--border);
          padding: 40px 0;
          margin-top: 10px;
        }
        .related-inner {
          max-width: 1100px; margin: 0 auto; padding: 0 2rem;
        }
        .related-header {
          display: flex; align-items: center;
          justify-content: space-between;
          margin-bottom: 22px;
        }
        .related-title {
          font-size: 1.5rem; font-weight: 700; color: var(--text-dark);
        }
        .related-scroll-wrap {
          overflow-x: auto;
          -webkit-overflow-scrolling: touch;
          padding-bottom: 12px;
          -webkit-mask: linear-gradient(90deg, #000 85%, transparent);
          mask: linear-gradient(90deg, #000 85%, transparent);
        }
        .related-scroll-wrap::-webkit-scrollbar { height: 4px; }
        .related-track {
          display: flex; gap: 16px; width: max-content;
        }
        .related-card {
          width: 280px; flex-shrink: 0;
          background: var(--bg);
          border: 1.5px solid var(--border);
          border-radius: 16px; padding: 20px;
          cursor: pointer; transition: all 0.25s;
          display: flex; flex-direction: column; gap: 10px;
        }
        .related-card:hover {
          transform: translateY(-4px);
          border-color: transparent;
          box-shadow: var(--shadow-md);
        }
        .related-card-top {
          display: flex; align-items: center; gap: 12px;
        }
        .related-card-icon {
          width: 40px; height: 40px; border-radius: 10px;
          display: flex; align-items: center; justify-content: center;
          font-size: 20px; flex-shrink: 0;
        }
        .related-card-status {
          font-size: 11px; font-weight: 700;
          padding: 3px 10px; border-radius: 100px;
          margin-left: auto;
        }
        .related-card-title {
          font-size: 13px; font-weight: 700;
          color: var(--text-dark); line-height: 1.3;
          display: -webkit-box; -webkit-line-clamp: 2;
          -webkit-box-orient: vertical; overflow: hidden;
        }
        .related-card-date {
          font-size: 11px; color: var(--text-light);
          display: flex; align-items: center; gap: 5px;
        }
        .related-card-fee {
          font-size: 12px; font-weight: 800;
          margin-top: auto;
        }

        @media (max-width: 900px) {
          .detail-hero { grid-template-columns: 1fr; }
          .detail-sidebar { position: static; }
          .detail-meta-grid { grid-template-columns: 1fr 1fr; }
        }
        @media (max-width: 480px) {
          .detail-meta-grid { grid-template-columns: 1fr; }
          .detail-back, .detail-hero { padding-left: 1rem; padding-right: 1rem; }
        }
      `}</style>

      <div className="detail-page">
        {/* Back */}
        <div className="detail-back">
          <button className="back-btn" onClick={onBack}>
            ← Back to Events
          </button>
        </div>

        {/* Main layout */}
        <div className="detail-hero">
          {/* Left */}
          <div className="detail-main">
            {/* Badges */}
            <div className="detail-tag-row">
              <span
                className="d-badge"
                style={
                  isUpcoming
                    ? { background: "#e6f7f4", color: "#0e7c65", borderColor: "#b3e8de" }
                    : { background: "#f2f1ee", color: "#9898b8", borderColor: "#e5e3dd" }
                }
              >
                {isUpcoming ? "● Upcoming" : "✓ Completed"}
              </span>
              <span
                className="d-badge"
                style={{
                  background: catColor.bg,
                  color: catColor.text,
                  borderColor: catColor.border,
                }}
              >
                {event.category}
              </span>
              <span
                className="d-badge"
                style={
                  event.fee === "Free"
                    ? { background: "#e6f7f4", color: "#0e7c65", borderColor: "#b3e8de" }
                    : { background: "#fff4ec", color: "#f5802a", borderColor: "#fdd0aa" }
                }
              >
                {event.fee}
              </span>
            </div>

            {/* Icon + Title */}
            <div className="detail-icon-title">
              <div
                className="detail-icon"
                style={{
                  background: event.accentSoft,
                  border: `2px solid ${event.accent}30`,
                }}
              >
                {event.image}
              </div>
              <div>
                <h1 className="detail-title">{event.title}</h1>
                <p className="detail-subtitle">📍 Hosted by {event.host}</p>
              </div>
            </div>

            {/* Meta grid */}
            <div className="detail-meta-grid">
              {[
                { icon: "📅", label: "Date", val: event.date },
                { icon: "⏰", label: "Time", val: event.time },
                { icon: "👥", label: "Participants", val: `Max ${event.participants}` },
                { icon: "📶", label: "Mode", val: event.mode },
                { icon: "🗣️", label: "Language", val: event.language },
                { icon: "🏅", label: "Certificate", val: event.certificate ? "Yes, included" : "Not available" },
              ].map((m) => (
                <div key={m.label} className="meta-card">
                  <span className="meta-card-icon">{m.icon}</span>
                  <div>
                    <div className="meta-card-label">{m.label}</div>
                    <div className="meta-card-val">{m.val}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Tabs */}
            <TabContent event={event} />
          </div>

          {/* Sidebar */}
          <div className="detail-sidebar">
            <div className="reg-card">
              <div
                className="reg-price"
                style={{ color: event.fee === "Free" ? "#0e7c65" : "#f5802a" }}
              >
                {event.fee}
              </div>
              <div className="reg-price-sub">
                {event.fee === "Free" ? "No registration fee" : "Per participant"}
              </div>

              {/* Offer */}
              {event.offer && (
                <div
                  className="offer-card"
                  style={{
                    background: event.accentSoft,
                    borderColor: `${event.accent}55`,
                  }}
                >
                  <div className="offer-headline" style={{ color: event.accent }}>
                    {event.offer.label}
                  </div>
                  <div className="offer-detail" style={{ color: event.accent + "bb" }}>
                    {event.offer.detail}
                  </div>
                  {event.offer.code && (
                    <div className="offer-code-box">
                      <div>
                        <div className="offer-code-label" style={{ color: event.accent }}>
                          Use Code
                        </div>
                        <div className="offer-code-val" style={{ color: event.accent }}>
                          {event.offer.code}
                        </div>
                      </div>
                      <span style={{ fontSize: "18px" }}>🎁</span>
                    </div>
                  )}
                </div>
              )}

              {/* Register Button */}
              {isUpcoming ? (
                <button
                  className={`reg-btn ${registered ? "success" : ""}`}
                  style={
                    registered
                      ? {}
                      : {
                          background: `linear-gradient(135deg, ${event.accent}, ${event.accent}cc)`,
                          color: "#fff",
                          boxShadow: `0 8px 24px ${event.accent}44`,
                        }
                  }
                  onClick={() => setRegistered(true)}
                >
                  {registered ? "✓ You're Registered!" : `Register Now — ${event.fee}`}
                </button>
              ) : (
                <button
                  className="reg-btn"
                  style={{
                    background: "var(--bg-subtle)",
                    color: "var(--text-light)",
                    cursor: "not-allowed",
                  }}
                  disabled
                >
                  Event Completed
                </button>
              )}

              {/* Perks */}
              <div className="reg-perks">
                {[
                  { icon: "📶", text: "100% Online — join from anywhere" },
                  ...(event.certificate ? [{ icon: "🏅", text: "Certificate of participation" }] : []),
                  { icon: "⏺️", text: "Recording available after session" },
                  { icon: "🔒", text: "Secure & easy registration" },
                ].map((p, i) => (
                  <div key={i} className="perk-item">
                    <span className="perk-icon">{p.icon}</span>
                    {p.text}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Related events */}
        {related.length > 0 && (
          <div className="related-section">
            <div className="related-inner">
              <div className="related-header">
                <h2 className="related-title">You Might Also Like</h2>
                <span style={{ fontSize: "13px", color: "var(--text-light)" }}>
                  Scroll to explore →
                </span>
              </div>
              <div className="related-scroll-wrap">
                <div className="related-track">
                  {related.map((ev) => (
                    <div
                      key={ev.id}
                      className="related-card"
                      onClick={() => onViewDetails(ev)}
                    >
                      <div className="related-card-top">
                        <div
                          className="related-card-icon"
                          style={{ background: ev.accentSoft }}
                        >
                          {ev.image}
                        </div>
                        <span
                          className="related-card-status"
                          style={
                            ev.status === "upcoming"
                              ? { background: "#e6f7f4", color: "#0e7c65" }
                              : { background: "#f2f1ee", color: "#9898b8" }
                          }
                        >
                          {ev.status === "upcoming" ? "Upcoming" : "Done"}
                        </span>
                      </div>
                      <div className="related-card-title">{ev.title}</div>
                      <div className="related-card-date">📅 {ev.date}</div>
                      <div
                        className="related-card-fee"
                        style={{ color: ev.fee === "Free" ? "#0e7c65" : "#f5802a" }}
                      >
                        {ev.fee}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

function TabContent({ event }) {
  const [tab, setTab] = useState("about");

  return (
    <div>
      <div className="detail-tabs">
        {["about", "highlights", "tags"].map((t) => (
          <button
            key={t}
            className={`tab-btn ${tab === t ? "active" : ""}`}
            onClick={() => setTab(t)}
          >
            {t === "about" ? "About" : t === "highlights" ? "What You'll Learn" : "Topics"}
          </button>
        ))}
      </div>

      <div className="tab-content">
        {tab === "about" && (
          <div>
            <p className="about-text">{event.about}</p>
            <p className="about-text" style={{ color: "var(--text-light)", fontSize: "14px" }}>
              {event.description}
            </p>
          </div>
        )}

        {tab === "highlights" && (
          <div>
            <div className="highlights-title">Key Takeaways</div>
            {event.highlights.map((h, i) => (
              <div key={i} className="highlight-item">
                <div
                  className="highlight-dot"
                  style={{ background: event.accent }}
                />
                <span className="highlight-text">{h}</span>
              </div>
            ))}
          </div>
        )}

        {tab === "tags" && (
          <div className="tags-section">
            <div className="tags-title">Topics Covered</div>
            <div className="tags-row">
              {event.tags.map((tag) => (
                <span
                  key={tag}
                  className="tag-item"
                  style={{
                    background: event.accentSoft,
                    color: event.accent,
                    borderColor: `${event.accent}44`,
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
