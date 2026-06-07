import { useEffect, useRef } from "react";

function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add("visible"); obs.disconnect(); } },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

export default function HomePage({ onNavigate }) {
  const r1 = useReveal();
  const r2 = useReveal();

  return (
    <>
      <style>{`
        .home-page { padding-top:70px; min-height:100vh; background:linear-gradient(160deg,#fff 0%,#f0faf8 55%,#f9f8f5 100%); }
        .home-hero { max-width:900px; margin:0 auto; padding:100px 2rem 60px; text-align:center; }
        .home-badge {
          display:inline-flex; align-items:center; gap:7px;
          background:#e6f7f4; border:1.5px solid #b3e8de;
          color:#0e7c65; padding:6px 18px; border-radius:100px;
          font-size:12px; font-weight:700; letter-spacing:0.5px;
          margin-bottom:28px;
          animation: bounceIn 0.7s cubic-bezier(0.22,1,0.36,1) 0.15s both;
        }
        .home-title {
          font-family:'Cormorant Garamond',serif;
          font-size: clamp(42px,6vw,76px); font-weight:700;
          color:#16162a; line-height:1.08; margin-bottom:20px;
          animation: fadeInUp 0.65s ease 0.25s both;
        }
        .home-title span {
          background: linear-gradient(135deg,#0e7c65,#13b896,#7c5cbf);
          -webkit-background-clip:text; -webkit-text-fill-color:transparent;
          background-size:200%;
          animation: gradShift 4s ease infinite;
        }
        @keyframes gradShift { 0%,100%{background-position:0%} 50%{background-position:100%} }
        .home-sub {
          font-size:18px; color:#6b6b8a; line-height:1.7;
          max-width:580px; margin:0 auto 40px;
          animation: fadeInUp 0.65s ease 0.35s both;
        }
        .home-cta { display:flex; gap:14px; justify-content:center; flex-wrap:wrap; animation: fadeInUp 0.65s ease 0.45s both; }
        .cta-primary {
          background:linear-gradient(135deg,#0e7c65,#13b896);
          color:#fff; border:none; padding:14px 32px;
          border-radius:12px; font-size:15px; font-weight:700;
          cursor:pointer; box-shadow:0 4px 20px rgba(14,124,101,0.3);
          transition:all 0.25s cubic-bezier(0.22,1,0.36,1);
        }
        .cta-primary:hover { transform:translateY(-3px); box-shadow:0 10px 32px rgba(14,124,101,0.42); }
        .cta-secondary {
          background:transparent; border:1.5px solid #d9d7d0;
          color:#16162a; padding:14px 32px; border-radius:12px;
          font-size:15px; font-weight:600; cursor:pointer; transition:all 0.22s;
        }
        .cta-secondary:hover { border-color:#0e7c65; color:#0e7c65; transform:translateY(-2px); }
        .home-stats {
          display:flex; gap:2rem; justify-content:center;
          flex-wrap:wrap; margin-top:70px; padding:0 2rem;
        }
        .stat-card {
          background:#fff; border:1.5px solid #e9e7e0;
          border-radius:18px; padding:28px 36px; text-align:center;
          min-width:160px; box-shadow:0 2px 16px rgba(0,0,0,0.04);
          transition: transform 0.28s, box-shadow 0.28s;
        }
        .stat-card:hover { transform:translateY(-5px); box-shadow:0 12px 32px rgba(0,0,0,0.09); }
        .stat-num { font-family:'Cormorant Garamond',serif; font-size:42px; font-weight:700; color:#0e7c65; line-height:1; }
        .stat-label { font-size:13px; color:#6b6b8a; margin-top:6px; font-weight:500; }
      `}</style>
      <div className="home-page">
        <div className="home-hero">
          <div className="home-badge">🌟 Welcome to XYZON Innovations</div>
          <h1 className="home-title">Empowering the <span>Exclusive Youth Zone</span></h1>
          <p className="home-sub">Discover world-class events, internships, and programs designed to shape the next generation of innovators and leaders.</p>
          <div className="home-cta">
            <button className="cta-primary" onClick={() => onNavigate("events")}>Explore Events</button>
            <button className="cta-secondary" onClick={() => onNavigate("internships")}>View Internships</button>
          </div>
        </div>
        <div className="home-stats reveal" ref={r1}>
          {[
            { num:"50+", label:"Events Hosted" },
            { num:"1200+", label:"Youth Engaged" },
            { num:"30+", label:"Programs" },
            { num:"15+", label:"Industry Partners" },
          ].map((s) => (
            <div className="stat-card" key={s.label}>
              <div className="stat-num">{s.num}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
