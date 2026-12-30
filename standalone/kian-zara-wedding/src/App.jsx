import { useEffect, useState } from "react";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Intro from "./components/Intro";
import Story from "./components/Story";
import Weekend from "./components/Weekend";
import Gallery from "./components/Gallery";
import Travel from "./components/Travel";
import Rsvp from "./components/Rsvp";
import Closing from "./components/Closing";
import { useReveal } from "./hooks/useReveal";

function getInitialTheme() {
  if (typeof document === "undefined") return "day";
  return document.documentElement.dataset.theme === "dusk" ? "dusk" : "day";
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  useReveal();

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) {
      themeColor.setAttribute(
        "content",
        theme === "dusk" ? "#08192d" : "#f7f1e5",
      );
    }
    try {
      window.localStorage.setItem("kz-theme", theme);
    } catch {
      // The chosen theme still applies for this visit.
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((current) => (current === "dusk" ? "day" : "dusk"));
  };

  return (
    <div className={`site site--${theme}`}>
      <Nav theme={theme} onToggleTheme={toggleTheme} />
      <main id="main">
        <Hero />
        <Marquee />
        <Intro />
        <Story />
        <Weekend />
        <Gallery />
        <Travel />
        <Rsvp />
        <Closing />
      </main>
    </div>
  );
}
