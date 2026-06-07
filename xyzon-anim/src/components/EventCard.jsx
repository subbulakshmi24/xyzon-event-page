import { useState, useRef } from "react";
import { categoryColors } from "../data/events";

export default function EventCard({ event, index, onViewDetails }) {
  const [hovered, setHovered] = useState(false);
  const [ripple, setRipple]   = useState(null);
  const btnRef = useRef(null);
  const isUpcoming = event.status === "upcoming";
  const catColor   = categoryColors[event.category] || {};

  /* ── Ripple on CTA click ─────────────────────── */
  const handleClick = (e) => {
    const btn  = btnRef.current;
    const rect = btn.getBoundingClientRect();
    const x    = e.clientX - rect.left;
    const y    = e.clientY - rect.top;
    setRipple({ x, y });
    setTimeout(() => setRipple(null), 600);
    onViewDetails(event);
  };

  return (
    <>
      <style>{`
        .event-card {
          background: var(--bg-card);
          border-radius: var(--radius);
          padding: 26px;
          display: flex; flex-direction: column; gap: 16px;
          cursor: pointer;
          position: relative; overflow: hidden;
          border: 1.5px solid var(--border);
          transition: all 0.35s cubic-bezier(0.23,1,0.32,1);
          animation: fadeInUp 0.5s ease both;
        }
        .event-card:hover {
          border-color: transparent;
          transform: translateY(-6px) scale(1.012);
          box-shadow: 0 24px 60px rgba(0,0,0,0.13);
        }

        /* shine sweep on hover */
        .event-card::before {
          content: '';
          position: absolute; top: 0; left: -120%;
          width: 60%; height: 100%;
          background: linear-gradient(
            105deg,
            transparent 40%,
            rgba(255,255,255,0.55) 50%,
            transparent 60%
          );
          transition: none;
          pointer-events: none;
          z-index: 2;
        }
        .event-card:hover::before {
          animation: cardShine 0.65s ease forwards;
        }

        .card-top-accent {
          position: absolute; top: 0; left: 22px; right: 22px; height: 3px;
          border-radius: 0 0 4px 4px;
          opacity: 0; transition: opacity 0.35s, width 0.4s;
        }
        .event-card:hover .card-top-accent { opacity: 1; }

        /* header */
        .card-header { display: flex; justify-content: space-between; align-items: flex-start; }
        .card-icon {
          width: 54px; height: 54px;
          border-radius: 14px;
          display: flex; align-items: center; justify-content: center;
          font-size: 26px; flex-shrink: 0;
          border: 1.5px solid transparent;
          transition: transform 0.35s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.3s;
        }
        .event-card:hover .card-icon {
          transform: scale(1.15) rotate(-6deg);
          box-shadow: 0 8px 20px rgba(0,0,0,0.12);
        }
        .card-badges { display: flex; gap: 7px; flex-wrap: wrap; justify-content: flex-end; }
        .badge {
          padding: 4px 12px; border-radius: 100px;
          font-size: 11px; font-weight: 700;
          border: 1.5px solid transparent;
          letter-spacing: 0.4px;
          transition: transform 0.2s;
        }
        .event-card:hover .badge { transform: translateY(-1px); }

        /* body */
        .card-title {
          font-size: 1.1rem; font-weight: 700;
          color: var(--text-dark); margin: 0 0 7px;
          line-height: 1.3;
          transition: color 0.25s;
        }
        .event-card:hover .card-title { color: var(--primary); }
        .card-desc {
          font-size: 13px; color: var(--text-light);
          line-height: 1.65; margin: 0;
          display: -webkit-box;
          -webkit-line-clamp: 2; -webkit-box-orient: vertical;
          overflow: hidden;
        }

        /* meta */
        .card-meta { display: grid; grid-template-columns: 1fr 1fr; gap: 9px; }
        .meta-item {
          display: flex; align-items: center; gap: 7px;
          font-size: 12px; color: var(--text-mid);
          transition: color 0.2s, transform 0.2s;
        }
        .event-card:hover .meta-item { transform: translateX(2px); }
        .meta-icon { font-size: 14px; }

        /* tags */
        .card-tags { display: flex; gap: 6px; flex-wrap: wrap; align-items: center; }
        .cat-tag {
          padding: 3px 10px; border-radius: 7px;
          font-size: 11px; font-weight: 700;
          border: 1.5px solid transparent;
          transition: transform 0.2s;
        }
        .cat-tag:hover { transform: scale(1.05); }
        .tag-pill {
          padding: 3px 10px; border-radius: 7px;
          font-size: 11px; font-weight: 500;
          background: var(--bg-subtle); color: var(--text-mid);
          border: 1.5px solid var(--border);
          transition: transform 0.2s, background 0.2s;
        }
        .tag-pill:hover { background: var(--primary-soft); transform: scale(1.05); }

        /* offer chip */
        .card-offer {
          display: flex; align-items: center; gap: 10px;
          padding: 10px 14px; border-radius: 12px;
          border: 1.5px dashed transparent;
          position: relative; overflow: hidden;
        }
        .card-offer::before {
          content: ''; position: absolute; inset: 0;
          opacity: 0.07;
        }
        .offer-text  { font-size: 12px; font-weight: 700; }
        .offer-code  {
          margin-left: auto; font-size: 11px; font-weight: 800;
          padding: 3px 10px; border-radius: 7px;
          background: rgba(255,255,255,0.7); letter-spacing: 1px;
          transition: transform 0.2s;
        }
        .card-offer:hover .offer-code { transform: scale(1.08); }

        /* CTA with ripple */
        .card-cta {
          width: 100%; padding: 12px 16px;
          border-radius: 12px; border: none;
          font-size: 13px; font-weight: 700;
          cursor: pointer;
          transition: all 0.25s cubic-bezier(0.22,1,0.36,1);
          letter-spacing: 0.3px;
          display: flex; align-items: center; justify-content: center; gap: 6px;
          position: relative; overflow: hidden;
        }
        .card-cta:hover { transform: translateY(-2px); }
        .card-cta:active { transform: scale(0.97); }
        .ripple-circle {
          position: absolute; border-radius: 50%;
          background: rgba(255,255,255,0.35);
          width: 10px; height: 10px;
          transform: translate(-50%,-50%) scale(0);
          animation: rippleOut 0.6s ease forwards;
          pointer-events: none;
        }
        @keyframes rippleOut {
          to { transform: translate(-50%,-50%) scale(28); opacity: 0; }
        }

        /* arrow bounce on hover */
        .cta-arrow {
          display: inline-block;
          transition: transform 0.25s cubic-bezier(0.34,1.56,0.64,1);
        }
        .card-cta:hover .cta-arrow { transform: translateX(4px); }
      `}</style>

      <div
        className="event-card"
        style={{
          animationDelay: `${index * 0.07}s`,
          boxShadow: hovered
            ? `0 20px 56px rgba(0,0,0,0.12), 0 0 0 1.5px ${event.accent}55`
            : "var(--shadow-sm)",
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* top accent bar */}
        <div
          className="card-top-accent"
          style={{ background: `linear-gradient(90deg, ${event.accent}, transparent)` }}
        />

        {/* header */}
        <div className="card-header">
          <div
            className="card-icon"
            style={{ background: event.accentSoft, borderColor: `${event.accent}30` }}
          >
            {event.image}
          </div>
          <div className="card-badges">
            <span
              className="badge"
              style={
                isUpcoming
                  ? { background:"#e6f7f4", color:"#0e7c65", borderColor:"#b3e8de" }
                  : { background:"#f2f1ee", color:"#9898b8", borderColor:"#e5e3dd" }
              }
            >
              {isUpcoming ? "● Upcoming" : "✓ Completed"}
            </span>
            <span
              className="badge"
              style={
                event.fee === "Free"
                  ? { background:"#e6f7f4", color:"#0e7c65", borderColor:"#b3e8de" }
                  : { background:"#fff4ec", color:"#f5802a", borderColor:"#fdd0aa" }
              }
            >
              {event.fee}
            </span>
          </div>
        </div>

        {/* body */}
        <div>
          <h3 className="card-title">{event.title}</h3>
          <p className="card-desc">{event.description}</p>
        </div>

        {/* meta */}
        <div className="card-meta">
          {[
            { icon:"📅", text: event.date },
            { icon:"⏰", text: event.time },
            { icon:"👥", text: `${event.participants} max` },
            { icon:"📶", text: event.mode },
          ].map((m, i) => (
            <div key={i} className="meta-item" style={{ transitionDelay: `${i * 0.03}s` }}>
              <span className="meta-icon">{m.icon}</span>
              {m.text}
            </div>
          ))}
        </div>

        {/* tags */}
        <div className="card-tags">
          <span
            className="cat-tag"
            style={{ background: catColor.bg, color: catColor.text, borderColor: catColor.border }}
          >
            {event.category}
          </span>
          {event.tags.slice(0, 2).map((tag) => (
            <span key={tag} className="tag-pill">{tag}</span>
          ))}
        </div>

        {/* offer */}
        {event.offer && (
          <div
            className="card-offer"
            style={{ background: event.accentSoft, borderColor: `${event.accent}55` }}
          >
            <span className="offer-text" style={{ color: event.accent }}>{event.offer.label}</span>
            {event.offer.code && (
              <span className="offer-code" style={{ color: event.accent }}>{event.offer.code}</span>
            )}
          </div>
        )}

        {/* CTA with ripple */}
        <button
          ref={btnRef}
          className="card-cta"
          style={
            isUpcoming
              ? {
                  background: `linear-gradient(135deg, ${event.accent}, ${event.accent}cc)`,
                  color: "#fff",
                  boxShadow: `0 6px 20px ${event.accent}44`,
                }
              : {
                  background: "var(--bg-subtle)",
                  color: "var(--text-mid)",
                  border: "1.5px solid var(--border)",
                }
          }
          onClick={handleClick}
        >
          {ripple && (
            <span
              className="ripple-circle"
              style={{ left: ripple.x, top: ripple.y }}
            />
          )}
          {isUpcoming ? "Register Now" : "View Event Details"}
          <span className="cta-arrow">→</span>
        </button>
      </div>
    </>
  );
}
