import { useState } from "react";
import { useStoredState } from "./useStoredState.js";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import HowItWorks from "./components/HowItWorks.jsx";
import SkillExplorer from "./components/SkillExplorer.jsx";
import SwapForm from "./components/SwapForm.jsx";

export default function App() {
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const [theme, setTheme] = useStoredState("skillswap-theme", prefersDark ? "dark" : "light");
  const [draft, setDraft] = useState({ name: "", teach: "", learn: "" });

  function startSwap(changes) {
    const next = { ...draft, ...changes };
    setDraft(next);
    const emptyField = ["name", "teach", "learn"].find((field) => !next[field]) ?? "name";
    document.getElementById("join").scrollIntoView();
    document.getElementById(emptyField).focus({ preventScroll: true });
  }

  return (
    <div className="app" data-theme={theme}>
      <Header theme={theme} onToggleTheme={() => setTheme(theme === "dark" ? "light" : "dark")} />
      <main>
        <Hero onStart={startSwap} />
        <HowItWorks />
        <SkillExplorer onPick={startSwap} />
        <SwapForm draft={draft} setDraft={setDraft} />
      </main>
      <footer>
        <div className="wrap">SkillSwap, made for students who learn from each other.</div>
      </footer>
    </div>
  );
}
