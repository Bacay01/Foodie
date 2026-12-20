"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, Check, MapPin, Phone, MessageCircle, Star, CircleX, ShieldCheck } from "lucide-react";
import TrackMap from "@/components/TrackMap";
import { STEPS, trackState, stepTime } from "@/lib/track";
import { cancelOrder } from "@/lib/orders";
import { money } from "@/lib/menu";

const ease = [0.22, 1, 0.36, 1];

// Order tracking: the map, the rider, the countdown and every step. (Layout borrowed from Agrova's tracking page.)
export default function Tracking({ order, onClose }) {
  const [now, setNow] = useState(() => order.placedAt);
  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const t = setInterval(tick, 200);
    return () => clearInterval(t);
  }, []);

  const s = trackState(order, now);
  const cancelled = order.cancelled;
  const canCancel = !cancelled && s.index < 2;

  return (
    <motion.div
      className="absolute inset-0 z-[65] flex flex-col overflow-hidden bg-white"
      initial={{ y: "100%" }}
      animate={{ y: 0 }}
      exit={{ y: "100%" }}
      transition={{ type: "spring", stiffness: 260, damping: 32 }}
    >
      {/* map */}
      <div className="relative h-[42svh] shrink-0 lg:h-[330px]">
        <TrackMap ride={cancelled ? 0 : s.ride} moving={!cancelled && s.step.key === "on_the_way"} showRider={!cancelled && s.index >= 3} className="absolute inset-0 h-full w-full" />
        <div className="absolute inset-x-0 top-[max(env(safe-area-inset-top),16px)] flex items-center justify-between px-5 lg:top-[54px]">
          <button onClick={onClose} aria-label="Back" className="grid h-10 w-10 place-items-center rounded-full bg-white text-[#1d2112] shadow-lg">
            <ChevronLeft size={20} />
          </button>
          {!cancelled && !s.delivered && (
            <span className="rounded-full bg-white px-4 py-2 text-[12px] font-bold text-[#3f5f17] shadow-lg">{s.kmLeft.toFixed(1)} km away</span>
          )}
        </div>
      </div>

      {/* sheet */}
      <div className="relative z-10 -mt-7 flex-1 overflow-y-auto rounded-t-[30px] bg-white px-5 pb-10 pt-3 shadow-[0_-10px_30px_rgba(0,0,0,0.08)] [scrollbar-width:none]">
        <div className="mx-auto max-w-[36rem]">
          <span className="mx-auto block h-1.5 w-10 rounded-full bg-black/10" />

          {/* status */}
          <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.1em] text-[#8b8e82]">Order {order.code}</p>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={cancelled ? "x" : s.step.key} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3, ease }}>
              {cancelled ? (
                <h1 className="mt-1 flex items-center gap-2 text-[24px] font-extrabold text-[#d9475b]">
                  <CircleX size={24} /> Order cancelled
                </h1>
              ) : (
                <>
                  <h1 className="mt-1 text-[25px] font-extrabold tracking-[-0.02em] text-[#1d2112]">
                    {s.delivered ? "Delivered. Enjoy!" : s.step.label}
                    {!s.delivered && <span className="text-[#8fd13d]">.</span>}
                  </h1>
                  <p className="text-[13.5px] text-[#6b6e62]">{s.step.hint}</p>
                </>
              )}
            </motion.div>
          </AnimatePresence>

          {/* countdown */}
          {!cancelled && !s.delivered && (
            <div className="mt-4 flex items-center justify-between rounded-[22px] p-5 text-white" style={{ background: "linear-gradient(135deg, #3f5f17 0%, #5f8d24 100%)" }}>
              <div>
                <p className="text-[12px] text-white/70">Arriving in about</p>
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.p key={s.minsLeft} initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -12, opacity: 0 }} className="text-[32px] font-extrabold leading-tight">
                    {s.minsLeft} min
                  </motion.p>
                </AnimatePresence>
              </div>
              <div className="text-right">
                <p className="text-[12px] text-white/70">Distance</p>
                <p className="text-[18px] font-bold">{s.kmLeft.toFixed(1)} km</p>
              </div>
            </div>
          )}

          {/* progress bars */}
          {!cancelled && (
            <div className="mt-4 flex gap-1.5">
              {STEPS.slice(1).map((st, i) => (
                <span key={st.key} className="h-1.5 flex-1 overflow-hidden rounded-full bg-black/10">
                  <motion.span className="block h-full rounded-full bg-[#8fd13d]" initial={false} animate={{ width: i + 1 <= s.index ? "100%" : "0%" }} transition={{ duration: 0.6, ease }} />
                </span>
              ))}
            </div>
          )}

          {/* timeline */}
          <ol className="mt-5">
            {STEPS.map((st, i) => {
              const done = !cancelled && i <= s.index;
              const active = !cancelled && i === s.index && !s.delivered;
              return (
                <li key={st.key} className="relative flex gap-3 pb-4 last:pb-0">
                  {i < STEPS.length - 1 && <span className={`absolute left-[11px] top-6 h-[calc(100%-1rem)] w-0.5 transition-colors duration-500 ${i < s.index && !cancelled ? "bg-[#5e8a25]" : "bg-black/10"}`} />}
                  <span className={`relative z-10 grid h-6 w-6 shrink-0 place-items-center rounded-full transition-colors duration-500 ${done ? "bg-[#5e8a25] text-white" : "bg-white ring-2 ring-black/10"} ${active ? "ring-4 ring-[#5e8a25]/20" : ""}`}>
                    {done && <Check size={13} strokeWidth={3} />}
                  </span>
                  <div className="flex flex-1 justify-between gap-3">
                    <p className={`text-[14px] ${done ? "font-semibold text-[#1d2112]" : "text-[#a8aa9f]"}`}>{st.label}</p>
                    {done && <p className="text-[12px] text-[#8b8e82]">{stepTime(order, i)}</p>}
                  </div>
                </li>
              );
            })}
          </ol>

          {/* rider */}
          {!cancelled && s.index >= 3 && (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mt-5 flex items-center gap-3 rounded-[18px] bg-[#f3f4ee] p-3.5">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#3f5f17] text-[15px] font-extrabold text-white">DK</span>
              <div className="min-w-0 flex-1">
                <p className="text-[14px] font-bold text-[#1d2112]">Daniel K.</p>
                <p className="flex items-center gap-1 text-[11.5px] font-medium text-[#8b8e82]">
                  <Star size={12} className="fill-[#f5b400] text-[#f5b400]" /> 4.9 · Green scooter · WXY 4821
                </p>
              </div>
              <button aria-label="Message the rider" className="grid h-10 w-10 place-items-center rounded-full bg-white text-[#5e8a25]">
                <MessageCircle size={18} />
              </button>
              <a href={`tel:${order.contact.phone.replace(/\s/g, "")}`} aria-label="Call the rider" className="grid h-10 w-10 place-items-center rounded-full bg-[#8fd13d] text-[#1d2112]">
                <Phone size={17} />
              </a>
            </motion.div>
          )}

          {/* address */}
          <div className="mt-4 space-y-2 rounded-[18px] bg-[#fbf7ee] p-4">
            <div className="flex items-start gap-3">
              <MapPin size={18} className="mt-0.5 shrink-0 text-[#ff6a2b]" />
              <div>
                <p className="text-[14px] font-bold text-[#1d2112]">{order.address.label}</p>
                <p className="text-[13px] text-[#6b6e62]">{order.address.line}</p>
                <p className="text-[11.5px] text-[#8b8e82]">{order.address.landmark}</p>
              </div>
            </div>
            <p className="text-[12px] text-[#8b8e82]">
              The rider will call <strong className="text-[#1d2112]">{order.contact.phone}</strong> when they arrive.
            </p>
          </div>

          {/* summary */}
          <div className="mt-4 rounded-[18px] p-4 ring-1 ring-black/5">
            <p className="text-[14px] font-bold text-[#1d2112]">Order summary</p>
            <ul className="mt-2 space-y-1.5 text-[13px]">
              {order.items.map((it) => (
                <li key={it.key} className="flex justify-between gap-4">
                  <span className="text-[#6b6e62]">
                    {it.qty} × {it.name}
                  </span>
                  <span className="text-[#2b2e22]">{money(it.qty * it.unit)}</span>
                </li>
              ))}
            </ul>
            <div className="mt-3 flex justify-between border-t border-black/5 pt-3 text-[14px] font-extrabold text-[#3f5f17]">
              <span>Total · {order.payment === "cash" ? "Cash on delivery" : "Test card"}</span>
              <span>{money(order.total)}</span>
            </div>
          </div>

          {canCancel && (
            <button onClick={() => cancelOrder(order.code)} className="mt-4 w-full rounded-full border-[1.5px] border-[#e4e6dd] py-3.5 text-[14px] font-bold text-[#d9475b]">
              Cancel order
            </button>
          )}

          <p className="mt-5 flex items-center justify-center gap-1.5 text-[11px] text-[#a8aa9f]">
            <ShieldCheck size={13} /> Demo order: it moves faster than real life
          </p>
        </div>
      </div>
    </motion.div>
  );
}
