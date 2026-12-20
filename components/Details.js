"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, Heart, Star, Clock, Flame, Minus, Plus, Check } from "lucide-react";
import { EXTRAS, SIZES, money } from "@/lib/menu";
import { addToCart } from "@/lib/cart";

const ease = [0.22, 1, 0.36, 1];
const rise = (d) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { delay: d, duration: 0.5, ease },
});

// a made-up but steady rating per dish, so it doesn't change on every visit
const ratingOf = (id) => (4.5 + (id.length * 7 + id.charCodeAt(id.length - 1)) % 5 / 10).toFixed(1);

// Food details: big photo, size, extras, quantity and Add to cart. (Layout borrowed from Ambrelle's product page.)
export default function Details({ item, onClose, onAdded }) {
  const extrasList = EXTRAS[item.cat] ?? [];
  const [size, setSize] = useState(SIZES[0].name);
  const [extras, setExtras] = useState([]);
  const [qty, setQty] = useState(1);
  const [liked, setLiked] = useState(false);
  const [state, setState] = useState("idle"); // idle | busy | done

  const sizeAdd = SIZES.find((s) => s.name === size).add;
  const extrasAdd = extrasList.filter((e) => extras.includes(e.name)).reduce((n, e) => n + e.price, 0);
  const unit = item.price + sizeAdd + extrasAdd;
  const total = unit * qty;

  const toggle = (name) => setExtras((x) => (x.includes(name) ? x.filter((n) => n !== name) : [...x, name]));

  function add() {
    if (state !== "idle") return;
    setState("busy");
    setTimeout(() => {
      addToCart({ id: item.id, name: item.name, pic: item.pic, size, extras, unit, qty });
      setState("done");
    }, 550);
    setTimeout(() => {
      onAdded(qty);
      onClose();
    }, 1250);
  }

  return (
    <motion.div
      className="absolute inset-0 z-50 flex flex-col bg-white"
      initial={{ y: "100%" }}
      animate={{ y: 0 }}
      exit={{ y: "100%" }}
      transition={{ type: "spring", stiffness: 260, damping: 32 }}
    >
      <div className="flex-1 overflow-y-auto pb-6 [scrollbar-width:none]">
        {/* photo */}
        <div className="relative h-[min(42svh,360px)] overflow-hidden rounded-b-[36px] bg-[#e3eed2] lg:h-[330px]">
          <motion.img
            src={item.pic}
            alt={item.name}
            className="h-full w-full object-cover"
            initial={{ scale: 1.12 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.9, ease }}
          />
          <span className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/35 to-transparent" />
          <div className="absolute inset-x-0 top-[max(env(safe-area-inset-top),16px)] flex items-center justify-between px-5 lg:top-[54px]">
            <button onClick={onClose} aria-label="Back" className="grid h-10 w-10 place-items-center rounded-full bg-white/90 text-[#1d2112] shadow-md backdrop-blur">
              <ChevronLeft size={20} />
            </button>
            <motion.button
              whileTap={{ scale: 0.8 }}
              onClick={() => setLiked((l) => !l)}
              aria-pressed={liked}
              aria-label={liked ? "Remove from saved" : "Save"}
              className="grid h-10 w-10 place-items-center rounded-full bg-white/90 shadow-md backdrop-blur"
            >
              <Heart size={18} className={liked ? "fill-[#ff4d4d] text-[#ff4d4d]" : "text-[#1d2112]"} />
            </motion.button>
          </div>
        </div>

        <div className="mx-auto max-w-[36rem] px-6 pt-6">
          {/* name + facts */}
          <motion.h1 {...rise(0.15)} className="text-[24px] font-extrabold leading-tight tracking-[-0.02em] text-[#1d2112]">
            {item.name}
          </motion.h1>
          <motion.div {...rise(0.2)} className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[12.5px] font-semibold text-[#5c5f53]">
            <span className="flex items-center gap-1">
              <Star size={14} className="fill-[#f5b400] text-[#f5b400]" /> {ratingOf(item.id)}
            </span>
            <span className="flex items-center gap-1">
              <Clock size={14} className="text-[#8b8e82]" /> {item.mins} min
            </span>
            <span className="flex items-center gap-1">
              <Flame size={14} className="fill-[#ff7a2f] text-[#ff7a2f]" /> {item.cal} Cal
            </span>
          </motion.div>
          <motion.p {...rise(0.25)} className="mt-4 text-[13.5px] leading-relaxed text-[#6b6e62]">
            {item.desc}
          </motion.p>

          {/* size */}
          <motion.div {...rise(0.3)} className="mt-6">
            <p className="text-[14px] font-bold text-[#1d2112]">Size</p>
            <div className="mt-2.5 flex gap-2.5">
              {SIZES.map((s) => {
                const on = size === s.name;
                return (
                  <button
                    key={s.name}
                    onClick={() => setSize(s.name)}
                    className={`rounded-full border-[1.5px] px-5 py-2.5 text-[13px] font-bold transition-colors ${on ? "border-transparent text-white" : "border-[#e4e6dd] text-[#1d2112]"}`}
                    style={on ? { background: "linear-gradient(90deg, #3f5f17, #6a9a28)" } : undefined}
                  >
                    {s.name}
                    {s.add > 0 && <span className={on ? "text-white/80" : "text-[#8b8e82]"}> +{money(s.add)}</span>}
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* extras */}
          {extrasList.length > 0 && (
            <motion.div {...rise(0.35)} className="mt-6">
              <p className="text-[14px] font-bold text-[#1d2112]">
                Add extras <span className="font-medium text-[#8b8e82]">(optional)</span>
              </p>
              <div className="mt-2 divide-y divide-[#eef0e8]">
                {extrasList.map((e) => {
                  const on = extras.includes(e.name);
                  return (
                    <button key={e.name} onClick={() => toggle(e.name)} className="flex w-full items-center justify-between py-3 text-left">
                      <span className="flex items-center gap-3 text-[13.5px] font-semibold text-[#2b2e22]">
                        <span className={`grid h-[20px] w-[20px] place-items-center rounded-[6px] transition ${on ? "bg-leaf" : "border-[1.5px] border-[#cfd2c6]"}`}>
                          {on && <Check size={13} strokeWidth={3} className="text-forest" />}
                        </span>
                        {e.name}
                      </span>
                      <span className="text-[12.5px] font-semibold text-[#8b8e82]">{e.price ? `+${money(e.price)}` : "Free"}</span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* sticky footer: quantity, price, add */}
      <div className="border-t border-[#eef0e8] bg-white px-6 pb-[max(env(safe-area-inset-bottom),16px)] pt-4 lg:pb-7">
        <div className="mx-auto flex max-w-[36rem] items-center gap-4">
          <div className="flex items-center gap-1 rounded-full bg-[#f3f4ee] p-1">
            <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Less" className="grid h-9 w-9 place-items-center rounded-full text-[#1d2112]">
              <Minus size={16} strokeWidth={2.6} />
            </button>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span key={qty} initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -8, opacity: 0 }} className="w-6 text-center text-[15px] font-bold text-[#1d2112]">
                {qty}
              </motion.span>
            </AnimatePresence>
            <button onClick={() => setQty((q) => q + 1)} aria-label="More" className="grid h-9 w-9 place-items-center rounded-full bg-leaf text-forest">
              <Plus size={16} strokeWidth={2.6} />
            </button>
          </div>

          <motion.button
            whileTap={state === "idle" ? { scale: 0.97 } : undefined}
            onClick={add}
            className="relative flex h-[54px] flex-1 items-center justify-center overflow-hidden rounded-full text-[14.5px] font-bold text-white shadow-[0_12px_24px_-14px_rgba(63,95,23,0.9)]"
            style={{ background: "linear-gradient(90deg, #3f5f17 0%, #6a9a28 55%, #8fd13d 100%)" }}
          >
            <AnimatePresence mode="wait" initial={false}>
              {state === "idle" && (
                <motion.span key="idle" exit={{ opacity: 0, scale: 0.8 }} className="flex items-center gap-2">
                  Add to cart ·
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span key={total.toFixed(2)} initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -10, opacity: 0 }}>
                      {money(total)}
                    </motion.span>
                  </AnimatePresence>
                </motion.span>
              )}
              {state === "busy" && (
                <motion.span key="busy" initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="h-6 w-6 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              )}
              {state === "done" && (
                <motion.span key="done" initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} className="flex items-center gap-2">
                  <Check size={18} strokeWidth={3} /> Added to cart
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
