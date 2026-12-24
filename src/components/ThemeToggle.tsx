"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export default function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const enabled = window.localStorage.getItem("club-nexus-theme") === "dark";
    setDark(enabled);
    document.documentElement.classList.toggle("dark-theme", enabled);
  }, []);
  function toggle() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark-theme", next);
    window.localStorage.setItem("club-nexus-theme", next ? "dark" : "light");
  }
  return <button type="button" onClick={toggle} aria-label={dark ? "Switch to light theme" : "Switch to dark theme"} title={dark ? "Light appearance" : "Dark appearance"} className="nx-theme-toggle fixed bottom-5 right-5 z-[60] grid h-12 w-12 place-items-center rounded-full border shadow-lg transition hover:-translate-y-0.5">
    {dark ? <Sun size={19}/> : <Moon size={19}/>}
  </button>;
}
