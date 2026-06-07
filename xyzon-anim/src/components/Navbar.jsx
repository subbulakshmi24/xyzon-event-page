import { useState, useEffect, useRef } from "react";

const navLinks = ["Home","About","Programs","Events","Internships","Contact"];

export default function Navbar({ currentPage, onNavigate }) {
  const [scrolled,    setScrolled]    = useState(false);
  const [mobileOpen,  setMobileOpen]  = useState(false);
  const navRef   = useRef(null);
  const linkRefs = useRef({});

  /* scroll shadow */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <style>{`
        .navbar {
          position: fixed; top: 0; left: 0; right: 0; z-index: 900;
          transition: all .35s ease; padding: 0 2rem;
        }
        .navbar.scrolled {
          background: rgba(255,255,255,0.96);
          backdrop-filter: blur(20px);
          box-shadow: 0 2px 24px rgba(0,0,0,.08);
        }
        .navbar.top {
          background: rgba(255,255,255,.85);
          backdrop-filter: blur(12px);
        }
        .nav-inner {
          max-width: 1280px; margin: 0 auto;
          display: flex; align-items: center; justify-content: space-between;
          height: 70px; position: relative;
        }

        /* logo */
        .nav-logo { display: flex; align-items: center; gap: 12px; cursor: pointer; transition: transform .25s; }
        .nav-logo:hover { transform: scale(1.03); }
        .logo-box {
          width: 40px; height: 40px;
          background: linear-gradient(135deg,#0e7c65,#13b896);
          border-radius: 11px; display: flex; align-items: center; justify-content: center;
          font-weight: 900; font-size: 16px; color: #fff;
          box-shadow: 0 4px 14px rgba(14,124,101,.3);
          transition: transform 0.25s;
        }
        .nav-logo:hover .logo-box { transform: rotate(-4deg); }
        .logo-main { font-family: 'Cormorant Garamond',serif; font-size: 20px; font-weight: 700; color: #16162a; }
        .logo-sub  { font-size: 9px; letter-spacing: 2px; text-transform: uppercase; color: #0e7c65; font-weight: 600; }

        /* links */
        .nav-links {
          display: flex; align-items: center; gap: 2rem;
          position: relative; height: 32px;
        }
        .nav-link {
          font-size: 14px; font-weight: 500; color: #4a4a6a;
          cursor: pointer; background: none; border: none;
          padding-bottom: 6px;
          transition: color .25s, transform .2s;
          white-space: nowrap;
        }
        .nav-link:hover  { color: #0e7c65; transform: translateY(-1px); }
        .nav-link.active { color: #0e7c65; font-weight: 700; }

        /* buttons */
        .nav-btns { display: flex; gap: 10px; }
        .btn-outline {
          background: transparent; border: 1.5px solid #e5e3dd;
          color: #16162a; padding: 8px 20px; border-radius: 10px;
          cursor: pointer; font-size: 14px; transition: all 0.22s;
        }
        .btn-outline:hover { border-color: #0e7c65; color: #0e7c65; transform: translateY(-2px); }
        .btn-fill {
          background: linear-gradient(135deg,#0e7c65,#13b896);
          border: none; color: #fff; padding: 8px 22px; border-radius: 10px;
          cursor: pointer; font-weight: 700;
          box-shadow: 0 4px 14px rgba(14,124,101,.28); transition: all 0.22s;
        }
        .btn-fill:hover { transform: translateY(-2px); box-shadow: 0 6px 20px rgba(14,124,101,.42); }

        /* mobile toggle */
        .mobile-toggle {
          display: none; background: none; border: none;
          cursor: pointer; flex-direction: column; gap: 5px; padding: 4px;
        }
        .mobile-toggle span {
          display: block; width: 22px; height: 2px;
          background: #16162a; border-radius: 2px;
          transition: all 0.3s ease;
        }
        .mobile-toggle.open span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
        .mobile-toggle.open span:nth-child(2) { opacity: 0; }
        .mobile-toggle.open span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

        /* mobile menu */
        .mobile-menu {
          display: none; flex-direction: column;
          background: rgba(255,255,255,0.98); backdrop-filter: blur(16px);
          padding: 16px 2rem 20px; border-top: 1px solid #e2e4f0;
          animation: mobileMenuIn 0.25s ease;
        }
        .mobile-menu.open { display: flex; }
        .mobile-menu-link {
          font-size: 15px; font-weight: 500; color: #4a4a6a;
          padding: 12px 0; border-bottom: 1px solid #f0f2f8;
          background: none; border-left: none; border-right: none; border-top: none;
          text-align: left; cursor: pointer; transition: color 0.2s;
        }
        .mobile-menu-link:hover  { color: #0e7c65; }
        .mobile-menu-link.active { color: #0e7c65; font-weight: 700; }
        .mobile-menu-btns { display: flex; gap: 10px; margin-top: 14px; }
        .mobile-menu-btns .btn-outline,
        .mobile-menu-btns .btn-fill { flex: 1; text-align: center; }

        @media (max-width: 768px) {
          .nav-links, .nav-btns { display: none; }
          .mobile-toggle { display: flex; }
        }
      `}</style>

      <nav className={`navbar ${scrolled ? "scrolled" : "top"}`}>
        <div className="nav-inner" ref={navRef}>

          {/* Logo */}
          <div className="nav-logo" onClick={() => onNavigate("home")}>
            <div className="logo-box">XI</div>
            <div>
              <div className="logo-main">XYZON</div>
              <div className="logo-sub">Innovations</div>
            </div>
          </div>

          {/* Desktop Links */}
          <div className="nav-links">
            {navLinks.map(item => (
              <button
                key={item}
                ref={el => linkRefs.current[item] = el}
                className={`nav-link ${currentPage === item.toLowerCase() ? "active" : ""}`}
                onClick={() => onNavigate(item.toLowerCase())}
              >
                {item}
              </button>
            ))}
          </div>

          {/* Desktop Buttons */}
          <div className="nav-btns">
            <button className="btn-outline">Sign In</button>
            <button className="btn-fill">Sign Up</button>
          </div>

          {/* Mobile Toggle */}
          <button
            className={`mobile-toggle ${mobileOpen ? "open" : ""}`}
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <span /><span /><span />
          </button>

        </div>

        {/* Mobile Menu */}
        <div className={`mobile-menu ${mobileOpen ? "open" : ""}`}>
          {navLinks.map(item => (
            <button
              key={item}
              className={`mobile-menu-link ${currentPage === item.toLowerCase() ? "active" : ""}`}
              onClick={() => { onNavigate(item.toLowerCase()); setMobileOpen(false); }}
            >
              {item}
            </button>
          ))}
          <div className="mobile-menu-btns">
            <button className="btn-outline">Sign In</button>
            <button className="btn-fill">Sign Up</button>
          </div>
        </div>
      </nav>
    </>
  );
}
