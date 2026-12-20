"use client";

import { useCallback, useState } from "react";
import { Wifi, BatteryFull } from "lucide-react";
import Splash from "@/components/Splash";
import Login from "@/components/Login";
import Home from "@/components/Home";

// Shown only inside the desktop phone frame (a real phone draws its own)
function StatusBar({ light }) {
  return (
    <div className={`pointer-events-none absolute inset-x-0 top-0 z-50 hidden h-[50px] items-center justify-between px-8 pt-1 text-[14px] font-semibold lg:flex ${light ? "text-white" : "text-forest"}`}>
      <span>11:11</span>
      <span className="absolute left-1/2 top-[11px] h-[30px] w-[112px] -translate-x-1/2 rounded-full bg-black" />
      <span className="flex items-center gap-1.5">
        <span className="text-[10px] tracking-[0.15em] opacity-50">····</span>
        <Wifi size={15} strokeWidth={2.4} />
        <BatteryFull size={20} strokeWidth={1.8} />
      </span>
    </div>
  );
}

export default function FoodieApp() {
  const [stage, setStage] = useState("splash"); // splash → login → home
  const [run, setRun] = useState(0);
  const [leaving, setLeaving] = useState(false);

  const splashDone = useCallback(() => setStage("login"), []);

  // the button spins for a moment, the login fades, then the green top folds into the home header
  function login() {
    setTimeout(() => setLeaving(true), 1000);
    setTimeout(() => setStage("home"), 1350);
  }

  return (
    <div className="min-h-svh bg-cream lg:flex lg:items-center lg:justify-center lg:gap-16 lg:bg-transparent lg:px-10 lg:py-6">
      <aside className="hidden max-w-xs text-white lg:block">
        <p className="text-sm uppercase tracking-[0.35em] text-leaf">Foodie.</p>
        <h1 className="mt-4 text-5xl font-extrabold leading-[1.02] tracking-tight">Hot meals, right at your door.</h1>
        <p className="mt-5 text-sm leading-relaxed text-white/60">Order from restaurants near you and track your rider all the way.</p>
        <p className="mt-8 text-xs text-white/40">Best on a phone. Reload to watch the intro again.</p>
      </aside>

      <div className="relative h-svh w-full overflow-hidden bg-cream lg:h-[min(860px,calc(100svh-3rem))] lg:w-[400px] lg:shrink-0 lg:rounded-[52px] lg:border-[11px] lg:border-black lg:shadow-[0_40px_90px_-30px_rgba(75,115,34,0.45)]">
        <StatusBar light={stage !== "splash"} />

        {stage === "login" && <Login key={run} onLogin={login} leaving={leaving} />}
        {stage === "home" && <Home />}

        {stage === "splash" && <Splash key={run} onDone={splashDone} />}
      </div>
    </div>
  );
}
