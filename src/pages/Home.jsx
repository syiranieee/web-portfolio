import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import LandingPage from "./LandingPage";
import About from "./About";
import Education from "./Education";
import Experience from "./Experience";
import Skills from "./Skills";
import Projects from "./Projects";

// One long page: hero first, then every section stacked in order.
// The ids must match the ones used by the nav links in Header.jsx and Footer.jsx.
const sections = [
  { id: "about", Component: About },
  { id: "education", Component: Education },
  { id: "experience", Component: Experience },
  { id: "skills", Component: Skills },
  { id: "projects", Component: Projects },
];

const Home = () => {
  const { hash, key } = useLocation();

  // Scroll to the section named in the URL (e.g. /#projects), also when arriving from another page.
  useEffect(() => {
    if (!hash) return;
    const id = hash.slice(1);
    const timer = setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 120);
    return () => clearTimeout(timer);
  }, [hash, key]);

  return (
    <>
      <LandingPage heroOnly />
      {sections.map(({ id, Component }) => (
        <div key={id} id={id} className="scroll-mt-20">
          <Component />
        </div>
      ))}
    </>
  );
};

export default Home;
