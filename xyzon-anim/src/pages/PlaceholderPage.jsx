export default function PlaceholderPage({ title, icon, description, onNavigate }) {
  return (
    <>
      <style>{`
        .placeholder-page {
          padding-top:70px; min-height:80vh;
          background:linear-gradient(160deg,#fff 0%,#f0faf8 60%,#f9f8f5 100%);
          display:flex; align-items:center; justify-content:center;
        }
        .placeholder-inner { text-align:center; max-width:520px; padding:3rem 2rem; animation:scaleIn 0.5s ease; }
        .placeholder-icon { font-size:64px; margin-bottom:24px; display:block; animation:floatSlow 5s ease-in-out infinite; }
        .placeholder-title { font-family:'Cormorant Garamond',serif; font-size:48px; font-weight:700; color:#16162a; margin-bottom:16px; }
        .placeholder-desc { font-size:16px; color:#6b6b8a; line-height:1.7; margin-bottom:36px; }
        .placeholder-badge {
          display:inline-block; background:#e6f7f4; border:1.5px solid #b3e8de;
          color:#0e7c65; padding:8px 22px; border-radius:100px;
          font-size:13px; font-weight:600; margin-bottom:28px;
          animation: pulseGlow 2.5s ease-in-out infinite;
        }
        .placeholder-back {
          background:linear-gradient(135deg,#0e7c65,#13b896);
          color:#fff; border:none; padding:12px 28px;
          border-radius:12px; font-size:14px; font-weight:700;
          cursor:pointer; box-shadow:0 4px 16px rgba(14,124,101,0.28);
          transition:all 0.25s;
        }
        .placeholder-back:hover { transform:translateY(-2px); box-shadow:0 8px 24px rgba(14,124,101,0.4); }
      `}</style>
      <div className="placeholder-page">
        <div className="placeholder-inner">
          <span className="placeholder-icon">{icon}</span>
          <div className="placeholder-badge">Coming Soon</div>
          <h1 className="placeholder-title">{title}</h1>
          <p className="placeholder-desc">{description}</p>
          <button className="placeholder-back" onClick={() => onNavigate("home")}>← Back to Home</button>
        </div>
      </div>
    </>
  );
}
