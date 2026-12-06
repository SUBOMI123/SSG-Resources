"use client";

import { Palette, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

/**
 * Preview-only palette switcher, so the business can compare colour options on the
 * real pages. Hidden in production (Vercel sets NEXT_PUBLIC_VERCEL_ENV). Remove once
 * a palette is chosen.
 */
const THEMES = [
  { id: "navy", name: "Navy & sky", colors: ["#0b1b2d", "#4fb3f6", "#f1f3f5"] },
  { id: "copper", name: "Charcoal & copper", colors: ["#161311", "#e0773c", "#f4f0ea"] },
  { id: "mineral", name: "Forest & sand", colors: ["#0f1d17", "#d8b46a", "#f1f0ea"] },
] as const;

const KEY = "ssg-preview-theme";

function apply(id: string) {
  const root = document.querySelector<HTMLElement>(".store");
  if (!root) return;
  if (id === "navy") root.removeAttribute("data-theme");
  else root.setAttribute("data-theme", id);
}

export function ThemePicker() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState<string>("navy");

  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("theme");
    const saved = fromUrl ?? window.localStorage.getItem(KEY) ?? "navy";
    const valid = THEMES.some((theme) => theme.id === saved) ? saved : "navy";
    setCurrent(valid);
    apply(valid);
  }, []);

  if (process.env.NEXT_PUBLIC_VERCEL_ENV === "production") return null;

  const choose = (id: string) => {
    setCurrent(id);
    apply(id);
    window.localStorage.setItem(KEY, id);
  };

  return (
    <div className="s-theme-picker">
      <AnimatePresence>
        {open ? (
          <motion.div
            className="s-theme-panel"
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.25 }}
          >
            <p>Preview colours</p>
            <ul>
              {THEMES.map((theme) => (
                <li key={theme.id}>
                  <button type="button" aria-pressed={current === theme.id} onClick={() => choose(theme.id)}>
                    <span className="s-theme-swatch" aria-hidden="true">
                      {theme.colors.map((color) => (
                        <span key={color} style={{ background: color }} />
                      ))}
                    </span>
                    {theme.name}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
      <button type="button" className="s-theme-toggle" onClick={() => setOpen((value) => !value)} aria-expanded={open}>
        {open ? <X size={18} aria-hidden="true" /> : <Palette size={18} aria-hidden="true" />}
        <span>{open ? "Close" : "Colours"}</span>
      </button>
    </div>
  );
}
