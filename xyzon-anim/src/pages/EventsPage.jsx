import { useState, useEffect, useRef } from "react";
import { events, categoryColors } from "../data/events";
import EventCard from "../components/EventCard";
import OffersBanner from "../components/OffersBanner";

/* ─── Animated counter hook ─────────────────────────── */
function useCounter(target, duration = 1400, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    const num = parseInt(target.replace(/\D/g, "")) || 0;
    const suffix = target.replace(/[0-9]/g, "");
    let startTime = null;
    const step = (ts) => {
      if (!startTime) startTime = ts;
      const progress = Math.min((ts - startTime) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(ease * num) + suffix);
      if (progress < 1) requestAnimationFrame(step);
      else setCount(num + suffix);
    };
    requestAnimationFrame(step);
  }, [start, target, duration]);
  return count;
}

/* ─── Scroll-reveal hook ─────────────────────────────── */
function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add("visible"); obs.disconnect(); } },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

/* ─── Floating particle component ───────────────────── */
function Particle({ style }) {
  return (
    <div style={{
      position: "absolute", borderRadius: "50%",
      background: "rgba(14,124,101,0.18)",
      animation: "particleFly 3.5s ease-in infinite",
      pointerEvents: "none",
      ...style,
    }} />
  );
}

const PARTICLES = [
  { width:8,  height:8,  bottom:"10%", left:"12%",  animationDelay:"0s",    animationDuration:"3.2s", "--dx":"18px" },
  { width:5,  height:5,  bottom:"20%", left:"25%",  animationDelay:"0.7s",  animationDuration:"4s",   "--dx":"-12px" },
  { width:10, height:10, bottom:"8%",  left:"45%",  animationDelay:"1.2s",  animationDuration:"3.6s", "--dx":"24px" },
  { width:6,  height:6,  bottom:"15%", left:"60%",  animationDelay:"0.3s",  animationDuration:"4.2s", "--dx":"-20px" },
  { width:8,  height:8,  bottom:"12%", left:"78%",  animationDelay:"1.8s",  animationDuration:"3.8s", "--dx":"16px" },
  { width:4,  height:4,  bottom:"25%", right:"10%", animationDelay:"0.9s",  animationDuration:"3.4s", "--dx":"-8px"  },
];

export default function EventsPage({ onViewDetails }) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState({ category: "All", status: "All Events" });
  const [statsVisible, setStatsVisible] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const statsRef = useRef(null);
  const gridRef = useReveal();
  const searchRef = useReveal();

  const categories = ["All", "Technology", "Education", "Business"];
  const statuses   = ["All Events", "Upcoming", "Completed"];

  const filtered = events.filter((e) => {
    const q = search.toLowerCase();
    const matchSearch =
      e.title.toLowerCase().includes(q) ||
      e.tags.some((t) => t.toLowerCase().includes(q)) ||
      e.category.toLowerCase().includes(q) ||
      e.subtitle.toLowerCase().includes(q);
    const matchCat = filter.category === "All" || e.category === filter.category;
    const matchStatus =
      filter.status === "All Events" ||
      (filter.status === "Upcoming"  && e.status === "upcoming") ||
      (filter.status === "Completed" && e.status === "completed");
    return matchSearch && matchCat && matchStatus;
  });

  /* observe stats row for counter trigger */
  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setStatsVisible(true); obs.disconnect(); } },
      { threshold: 0.5 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const c1 = useCounter("7+",    1200, statsVisible);
  const c2 = useCounter("5",     1000, statsVisible);
  const c3 = useCounter("1000+", 1600, statsVisible);

  return (
    <>
      <style>{`
        .events-page { padding-top: 70px; }

        /* ── Hero ─────────────────────────────────────── */
        .hero {
          padding: 70px 2rem 56px;
          text-align: center;
          position: relative; overflow: hidden;
          background: linear-gradient(160deg, #ffffff 0%, #f0faf8 50%, #f9f8f5 100%);
          border-bottom: 1px solid var(--border);
        }
        .hero-blob {
          position: absolute; border-radius: 50%;
          pointer-events: none; filter: blur(60px);
          animation: blobDrift 10s ease-in-out infinite;
        }
        .hero-blob:nth-child(2) { animation-delay: -4s; animation-duration: 13s; }

        .hero-badge {
          display: inline-flex; align-items: center; gap: 7px;
          background: var(--primary-soft);
          border: 1.5px solid #b3e8de;
          color: var(--primary); padding: 6px 18px;
          border-radius: 100px; font-size: 12px;
          font-weight: 700; letter-spacing: 1.5px;
          text-transform: uppercase; margin-bottom: 22px;
          animation: bounceIn 0.7s cubic-bezier(0.22,1,0.36,1) 0.1s both;
        }
        .hero-badge .dot {
          display: inline-block; width: 7px; height: 7px;
          border-radius: 50%; background: var(--primary);
          animation: pulseGlow 2s ease-in-out infinite;
        }

        .hero-title {
          font-size: clamp(2.4rem, 6vw, 4.2rem);
          font-weight: 700; line-height: 1.1;
          margin: 0 0 18px;
          animation: fadeInUp 0.65s ease 0.2s both;
        }
        .hero-title .grad {
          background: linear-gradient(135deg, #0e7c65, #13b896, #7c5cbf);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent;
          background-size: 200%;
          animation: gradShift 4s ease infinite;
        }
        @keyframes gradShift {
          0%,100% { background-position: 0%; }
          50%      { background-position: 100%; }
        }

        .hero-sub {
          color: var(--text-mid); font-size: 1.05rem;
          max-width: 520px; margin: 0 auto; line-height: 1.7;
          animation: fadeInUp 0.65s ease 0.3s both;
        }

        /* ── Stats ────────────────────────────────────── */
        .stats-row {
          display: flex; justify-content: center; gap: 0;
          max-width: 700px; margin: 44px auto 0;
          background: var(--bg-card);
          border-radius: 16px;
          border: 1.5px solid var(--border);
          overflow: hidden;
          box-shadow: var(--shadow-sm);
          animation: fadeInUp 0.65s ease 0.4s both;
        }
        .stat-cell {
          flex: 1; padding: 18px 10px; text-align: center;
          border-right: 1px solid var(--border);
          transition: background 0.25s;
          cursor: default;
        }
        .stat-cell:last-child { border-right: none; }
        .stat-cell:hover { background: var(--primary-soft); }
        .stat-val {
          font-size: 1.7rem; font-weight: 800;
          color: var(--primary);
          font-family: 'Cormorant Garamond', serif;
          line-height: 1;
          transition: transform 0.2s;
        }
        .stat-cell:hover .stat-val { transform: scale(1.12); }
        .stat-label { font-size: 11px; color: var(--text-light); margin-top: 4px; font-weight: 500; }
        .stat-icon {
          font-size: 20px; margin-bottom: 4px;
          display: block;
          animation: float 3s ease-in-out infinite;
        }
        .stat-cell:nth-child(2) .stat-icon { animation-delay: 0.5s; }
        .stat-cell:nth-child(3) .stat-icon { animation-delay: 1s; }

        /* ── Search section ───────────────────────────── */
        .search-section {
          max-width: 960px; margin: 40px auto 32px;
          padding: 0 2rem;
        }
        .search-wrap { position: relative; margin-bottom: 16px; }
        .search-icon {
          position: absolute; left: 18px; top: 50%;
          transform: translateY(-50%); font-size: 18px; opacity: 0.4;
          pointer-events: none;
          transition: opacity 0.2s, transform 0.2s;
        }
        .search-wrap.focused .search-icon {
          opacity: 0.9; transform: translateY(-50%) scale(1.15);
        }
        .search-input {
          width: 100%;
          padding: 15px 18px 15px 50px;
          background: var(--bg-card);
          border: 1.5px solid var(--border);
          border-radius: 14px;
          color: var(--text-dark);
          font-size: 15px; outline: none;
          transition: all 0.28s cubic-bezier(0.22,1,0.36,1);
          box-shadow: var(--shadow-sm);
          box-sizing: border-box;
        }
        .search-input:focus {
          border-color: var(--primary);
          box-shadow: 0 0 0 4px rgba(14,124,101,0.12), var(--shadow-md);
          transform: translateY(-2px);
        }
        /* shimmer on search bar when empty & unfocused */
        .search-input.shimmer-idle {
          background: linear-gradient(90deg, #fff 0%, #f0faf8 50%, #fff 100%);
          background-size: 600px 100%;
          animation: shimmer 2.5s infinite linear;
        }

        /* ── Filter pills ─────────────────────────────── */
        .filters { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; }
        .filter-label {
          font-size: 11px; font-weight: 700;
          text-transform: uppercase; letter-spacing: 1.2px;
          color: var(--text-light); padding: 0 4px;
        }
        .filter-btn {
          padding: 7px 16px; border-radius: 100px;
          font-size: 13px; font-weight: 600;
          cursor: pointer;
          border: 1.5px solid var(--border);
          background: var(--bg-card);
          color: var(--text-mid);
          transition: all 0.22s cubic-bezier(0.22,1,0.36,1);
          position: relative; overflow: hidden;
        }
        .filter-btn::after {
          content: ''; position: absolute;
          inset: 0; background: rgba(14,124,101,0.07);
          opacity: 0; transition: opacity 0.2s;
          border-radius: inherit;
        }
        .filter-btn:hover { border-color: var(--primary); color: var(--primary); transform: translateY(-2px); }
        .filter-btn:hover::after { opacity: 1; }
        .filter-btn:active { transform: scale(0.95); }
        .filter-btn.active {
          background: var(--primary);
          border-color: var(--primary);
          color: #fff;
          box-shadow: 0 4px 14px rgba(14,124,101,0.3);
          transform: translateY(-2px);
        }
        .filter-btn.active:hover { box-shadow: 0 6px 20px rgba(14,124,101,0.4); }
        .filter-sep { width: 1px; height: 20px; background: var(--border); margin: 0 4px; align-self: center; }

        /* ── Events grid ──────────────────────────────── */
        .events-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
          gap: 22px;
          max-width: 1200px; margin: 0 auto;
          padding: 0 2rem 80px;
        }

        /* ── Empty state ──────────────────────────────── */
        .empty {
          text-align: center; padding: 80px 20px;
          animation: scaleIn 0.5s ease;
        }
        .empty-icon { font-size: 52px; margin-bottom: 16px; animation: float 3s ease-in-out infinite; }
        .empty-title { font-size: 1.5rem; color: var(--text-mid); margin-bottom: 8px; }
        .empty-sub { font-size: 14px; color: var(--text-light); }

        /* ── Result count badge ───────────────────────── */
        .result-count {
          display: inline-flex; align-items: center; gap: 6px;
          font-size: 12px; color: var(--text-light);
          padding: 4px 12px; border-radius: 100px;
          background: var(--bg-subtle); margin-top: 10px;
          animation: fadeIn 0.3s ease;
        }
        .result-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--primary); }

        @media (max-width: 640px) {
          .hero { padding: 50px 1rem 36px; }
          .stats-row { margin: 28px 1rem 0; }
          .search-section { margin: 28px 0 20px; padding: 0 1rem; }
          .events-grid { padding: 0 1rem 60px; }
        }
      `}</style>

      <div className="events-page">

        {/* ── Hero ─────────────────────────────────── */}
        <div className="hero">
          {/* animated blobs */}
          <div className="hero-blob" style={{ width:420, height:420, top:-100, left:"3%",  background:"rgba(14,124,101,0.07)" }} />
          <div className="hero-blob" style={{ width:340, height:340, top:30,   right:"4%", background:"rgba(124,92,191,0.07)" }} />

          {/* floating particles */}
          {PARTICLES.map((p, i) => <Particle key={i} style={p} />)}

          <div style={{ position:"relative", zIndex:1 }}>
            <div className="hero-badge">
              <span className="dot" />
              ✦ Upcoming &amp; Past Sessions
            </div>
            <h1 className="hero-title">
              Discover <span className="grad">Events</span>
              <br />That Shape Careers
            </h1>
            <p className="hero-sub">
              Free &amp; premium online sessions designed for ambitious learners,
              job-seekers, and future entrepreneurs.
            </p>

            {/* animated stat counters */}
            <div className="stats-row" ref={statsRef}>
              {[
                { label: "Total Events",    value: c1 || "7+",    icon: "🎪" },
                { label: "Free Sessions",   value: c2 || "5",     icon: "🎁" },
                { label: "Learners Reached",value: c3 || "1000+", icon: "🎓" },
              ].map((s, i) => (
                <div key={i} className="stat-cell">
                  <span className="stat-icon">{s.icon}</span>
                  <div className="stat-val">{s.value}</div>
                  <div className="stat-label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Offers Banner ────────────────────────── */}
        <div style={{ padding:"28px 0 8px", background:"var(--bg-card)", borderBottom:"1px solid var(--border)" }}>
          <OffersBanner />
        </div>

        {/* ── Search & Filters ─────────────────────── */}
        <div className="search-section reveal" ref={searchRef}>
          <div className={`search-wrap ${searchFocused ? "focused" : ""}`}>
            <span className="search-icon">🔍</span>
            <input
              className={`search-input ${!search && !searchFocused ? "shimmer-idle" : ""}`}
              type="text"
              placeholder="Search events, topics, or skills..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
            />
          </div>

          <div className="filters">
            <span className="filter-label">Category</span>
            {categories.map((cat, i) => (
              <button
                key={cat}
                className={`filter-btn ${filter.category === cat ? "active" : ""}`}
                style={{ animationDelay: `${i * 0.06}s` }}
                onClick={() => setFilter({ ...filter, category: cat })}
              >
                {cat}
              </button>
            ))}
            <div className="filter-sep" />
            <span className="filter-label">Status</span>
            {statuses.map((s, i) => (
              <button
                key={s}
                className={`filter-btn ${filter.status === s ? "active" : ""}`}
                style={{ animationDelay: `${(i + categories.length) * 0.06}s` }}
                onClick={() => setFilter({ ...filter, status: s })}
              >
                {s}
              </button>
            ))}
          </div>

          {/* result count */}
          <div className="result-count">
            <span className="result-dot" />
            {filtered.length} event{filtered.length !== 1 ? "s" : ""} found
          </div>
        </div>

        {/* ── Events Grid ──────────────────────────── */}
        {filtered.length > 0 ? (
          <div className="events-grid reveal" ref={gridRef}>
            {filtered.map((event, index) => (
              <EventCard
                key={event.id}
                event={event}
                index={index}
                onViewDetails={onViewDetails}
              />
            ))}
          </div>
        ) : (
          <div className="empty">
            <div className="empty-icon">🔎</div>
            <h3 className="empty-title">No events found</h3>
            <p className="empty-sub">Try adjusting your filters or search terms.</p>
          </div>
        )}
      </div>
    </>
  );
}
