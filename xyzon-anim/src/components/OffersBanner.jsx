import { events } from "../data/events";

const offers = events.filter((e) => e.offer).map((e) => ({
  title: e.title,
  offer: e.offer,
  accent: e.accent,
  accentSoft: e.accentSoft,
  image: e.image,
}));

// Duplicate for seamless loop
const doubled = [...offers, ...offers];

export default function OffersBanner({ onEventClick }) {
  if (!offers.length) return null;

  return (
    <>
      <style>{`
        .offers-section {
          padding: 0 0 12px;
          overflow: hidden;
        }
        .offers-label {
          display: flex; align-items: center; gap: 10px;
          padding: 0 2rem; margin-bottom: 14px;
          max-width: 1280px; margin-left: auto; margin-right: auto;
        }
        .offers-label-text {
          font-size: 12px; font-weight: 700;
          letter-spacing: 2px; text-transform: uppercase;
          color: var(--accent);
        }
        .offers-label-line {
          flex: 1; height: 1px; background: var(--border);
        }
        .offers-track-wrap {
          overflow: hidden;
          -webkit-mask: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
          mask: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
        }
        .offers-track {
          display: flex; gap: 16px;
          width: max-content;
          animation: marquee 28s linear infinite;
        }
        .offers-track:hover { animation-play-state: paused; }
        .offer-chip {
          display: flex; align-items: center; gap: 12px;
          padding: 12px 20px;
          border-radius: 100px;
          cursor: pointer;
          white-space: nowrap;
          transition: transform 0.2s, box-shadow 0.2s;
          border: 1.5px solid var(--border);
          background: var(--bg-card);
          box-shadow: var(--shadow-sm);
          flex-shrink: 0;
        }
        .offer-chip:hover {
          transform: translateY(-2px);
          box-shadow: var(--shadow-md);
        }
        .offer-chip-emoji { font-size: 18px; }
        .offer-chip-body {}
        .offer-chip-label {
          font-size: 12px; font-weight: 800;
          line-height: 1;
        }
        .offer-chip-title {
          font-size: 11px; color: var(--text-light);
          margin-top: 2px;
        }
        .offer-chip-code {
          font-size: 11px; font-weight: 700;
          padding: 3px 10px;
          border-radius: 100px;
          background: var(--bg-subtle);
          color: var(--text-mid);
          letter-spacing: 1px;
        }
      `}</style>

      <div className="offers-section">
        <div className="offers-label">
          <span className="offers-label-text">🔥 Offers & Deals</span>
          <div className="offers-label-line" />
          <span style={{ fontSize: "11px", color: "var(--text-light)", whiteSpace: "nowrap" }}>
            Hover to pause
          </span>
        </div>

        <div className="offers-track-wrap">
          <div className="offers-track">
            {doubled.map((item, i) => (
              <div
                key={i}
                className="offer-chip"
                style={{ borderColor: `${item.accent}40` }}
                onClick={() => onEventClick && onEventClick(item.title)}
              >
                <span className="offer-chip-emoji">{item.image}</span>
                <div className="offer-chip-body">
                  <div
                    className="offer-chip-label"
                    style={{ color: item.accent }}
                  >
                    {item.offer.label}
                  </div>
                  <div className="offer-chip-title">{item.title}</div>
                </div>
                {item.offer.code && (
                  <span className="offer-chip-code">{item.offer.code}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
