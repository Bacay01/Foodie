"use client";

import { useEffect } from "react";
import { motion } from "motion/react";
import Rider from "@/components/Rider";

const TOTAL = 4.5; // seconds, then the app moves on
const OUT = 3.2; // when the rider pulls off and the words start to blow away

// each letter of the name, with how it wobbles in the wind before it fades
const LETTERS = [
  { ch: "F", y: -4, r: -9 },
  { ch: "o", y: 3, r: 5 },
  { ch: "o", y: -2, r: -4 },
  { ch: "d", y: 3, r: 4 },
  { ch: "i", y: -2, r: -3, green: true },
  { ch: "e", y: 3, r: 4, green: true },
  { ch: ".", y: 0, r: 0 },
];

// little wind lines that flick past behind the scooter
const LINES = [
  { top: "8%", left: "22%", w: 34, delay: 0.55 },
  { top: "78%", left: "-6%", w: 30, delay: 0.75 },
  { top: "30%", left: "4%", w: 22, delay: 1.25 },
  { top: "60%", left: "-2%", w: 26, delay: 1.7 },
  { top: "12%", left: "18%", w: 30, delay: 2.2 },
  { top: "74%", left: "-4%", w: 28, delay: 2.6 },
];

export default function Splash({ onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, TOTAL * 1000);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <div className="absolute inset-0 z-30 flex flex-col items-center justify-center overflow-hidden bg-cream pt-[8svh]">
      {/* rider drives in from the left, idles, then rides off to the right */}
      <motion.div
        className="relative w-[min(268px,70vw)]"
        initial={{ x: "-140vw" }}
        animate={{ x: ["-140vw", "0vw", "0vw", "140vw"] }}
        transition={{ duration: 4.0, times: [0, 0.19, 0.8, 1], ease: ["easeOut", "linear", "easeIn"], delay: 0.15 }}
      >
        {/* engine idle: a tiny bounce */}
        <motion.div animate={{ y: [0, -1.2, 0] }} transition={{ duration: 0.28, repeat: Infinity, ease: "easeInOut" }}>
          <Rider className="block w-full" />
        </motion.div>

        {LINES.map((l, i) => (
          <motion.span
            key={i}
            className="absolute h-[2px] rounded-full bg-[#c6cbb7]"
            style={{ top: l.top, left: l.left, width: l.w }}
            initial={{ opacity: 0, x: 0 }}
            animate={{ opacity: [0, 1, 0], x: [0, -26] }}
            transition={{ duration: 0.45, delay: l.delay, ease: "linear" }}
          />
        ))}
      </motion.div>

      {/* name: fades in, then the wind from the scooter blows it away letter by letter */}
      <motion.h1
        className="mt-[min(50px,5svh)] flex text-[48px] font-extrabold leading-none tracking-[-0.02em] text-forest"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.15 }}
        aria-label="Foodie."
      >
        {LETTERS.map((l, i) => (
          <motion.span
            key={i}
            aria-hidden="true"
            className={l.green ? "text-leaf" : undefined}
            style={{ display: "inline-block" }}
            animate={{
              y: [0, l.y, l.y * 0.4],
              rotate: [0, l.r, l.r * 1.4],
              x: [0, 2, 7],
              opacity: [1, 0.9, 0],
              filter: ["blur(0px)", "blur(1.5px)", "blur(9px)"],
            }}
            transition={{ duration: 0.5, times: [0, 0.35, 1], ease: "easeIn", delay: OUT + 0.08 + i * 0.075 }}
          >
            {l.ch}
          </motion.span>
        ))}
      </motion.h1>

      {/* tagline: in after the name, and the first thing to go */}
      <motion.p
        className="mt-4 text-[14.5px] font-medium text-muted"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 1, 0], filter: ["blur(0px)", "blur(0px)", "blur(0px)", "blur(6px)"] }}
        transition={{ duration: OUT + 0.35 - 1.5, times: [0, 0.27, 0.82, 1], delay: 1.5 }}
      >
        Delicious food, delivered fast
      </motion.p>
    </div>
  );
}
