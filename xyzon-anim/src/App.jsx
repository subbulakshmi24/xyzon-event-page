import { useState } from "react";
import "./styles/globals.css";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import EventsPage from "./pages/EventsPage";
import EventDetailsPage from "./pages/EventDetailsPage";
import PlaceholderPage from "./pages/PlaceholderPage";

const placeholderPages = {
  about:       { title:"About Us",     icon:"🏢", description:"Learn about XYZON Innovations — our mission, vision, and the team behind the Exclusive Youth Zone." },
  programs:    { title:"Programs",     icon:"📚", description:"Explore our curated programs designed to equip youth with skills for the future." },
  internships: { title:"Internships",  icon:"💼", description:"Kickstart your career with hands-on internship opportunities at leading organizations." },
  contact:     { title:"Contact Us",   icon:"📬", description:"Get in touch with the XYZON team for inquiries, partnerships, or support." },
};

export default function App() {
  const [page, setPage] = useState("home");
  const [selectedEvent, setSelectedEvent] = useState(null);

  const handleNavigate = (target) => {
    setSelectedEvent(null);
    setPage(target);
    window.scrollTo({ top:0, behavior:"smooth" });
  };
  const handleViewDetails = (event) => {
    setSelectedEvent(event);
    setPage("detail");
    window.scrollTo({ top:0, behavior:"smooth" });
  };
  const handleBack = () => {
    setPage("events");
    setSelectedEvent(null);
    window.scrollTo({ top:0, behavior:"smooth" });
  };

  const currentNavPage = page === "detail" ? "events" : page;

  return (
    <>
      <Navbar currentPage={currentNavPage} onNavigate={handleNavigate} />
      {page === "home"   && <HomePage onNavigate={handleNavigate} />}
      {page === "events" && <EventsPage onViewDetails={handleViewDetails} />}
      {page === "detail" && selectedEvent && (
        <EventDetailsPage event={selectedEvent} onBack={handleBack} onViewDetails={handleViewDetails} />
      )}
      {Object.keys(placeholderPages).includes(page) && (
        <PlaceholderPage {...placeholderPages[page]} onNavigate={handleNavigate} />
      )}
      <footer style={{ borderTop:"1px solid var(--border)", padding:"28px 2rem", textAlign:"center", background:"var(--bg-card)" }}>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:"10px", marginBottom:"8px" }}>
          <div style={{ width:"30px", height:"30px", background:"linear-gradient(135deg,#0e7c65,#13b896)", borderRadius:"8px", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"13px", fontWeight:"900", color:"#fff" }}>XI</div>
          <span style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"16px", fontWeight:"700", color:"var(--text-dark)" }}>XYZON Innovations Pvt Ltd</span>
        </div>
        <p style={{ fontSize:"12px", color:"var(--text-light)" }}>Exclusive Youth Zone · All rights reserved © 2026</p>
      </footer>
    </>
  );
}
