"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, Minus, Plus, Trash2, Bike, TicketPercent, X, ShoppingBag, ArrowRight } from "lucide-react";
import { useCart, setQty, clearCart, setPromo, PROMOS, FREE_OVER } from "@/lib/cart";
import { money } from "@/lib/menu";

const ease = [0.22, 1, 0.36, 1];
const GRAD = "linear-gradient(90deg, #3f5f17 0%, #6a9a28 55%, #8fd13d 100%)";

function Row({ label, value, strong, green }) {
  return (
    <div className={`flex items-center justify-between ${strong ? "text-[16px] font-extrabold text-[#1d2112]" : "text-[13.5px] font-medium text-[#6b6e62]"}`}>
      <span>{label}</span>
      <span className={green ? "font-bold text-[#5e8a25]" : strong ? "" : "font-semibold text-[#2b2e22]"}>{value}</span>
    </div>
  );
}

// Cart: your dishes, promo code and the bill. (Layout borrowed from Agrova's cart.)
export default function Cart({ onClose, onCheckout }) {
  const { items, count, subtotal, promo, deal, discount, delivery, freeShip, total } = useCart();
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  function apply(e) {
    e.preventDefault();
    const c = code.trim().toUpperCase();
    if (!PROMOS[c]) return setError("That code doesn't work. Try FOODIE30 or FREESHIP.");
    setPromo(c);
    setCode("");
    setError("");
  }

  const toFree = Math.max(0, FREE_OVER - subtotal);

  return (
    <motion.div
      className="absolute inset-0 z-50 flex flex-col bg-[#f3f4ee]"
      initial={{ x: "100%" }}
      animate={{ x: 0 }}
      exit={{ x: "100%" }}
      transition={{ type: "spring", stiffness: 280, damping: 34 }}
    >
      {/* header */}
      <div className="bg-white px-5 pb-4 pt-[calc(max(env(safe-area-inset-top),16px)+4px)] shadow-[0_6px_20px_-16px_rgba(40,60,15,0.4)] lg:pt-[56px]">
        <div className="mx-auto flex max-w-[36rem] items-center justify-between">
          <button onClick={onClose} aria-label="Back" className="grid h-10 w-10 place-items-center rounded-full bg-[#f3f4ee] text-[#1d2112]">
            <ChevronLeft size={20} />
          </button>
          <h1 className="text-[17px] font-extrabold text-[#1d2112]">
            My Cart{count > 0 && <span className="font-semibold text-[#8b8e82]"> · {count}</span>}
          </h1>
          {count > 0 ? (
            <button onClick={clearCart} className="w-10 text-right text-[12.5px] font-bold text-[#d9475b]">
              Clear
            </button>
          ) : (
            <span className="w-10" />
          )}
        </div>
      </div>

      {count === 0 ? (
        /* empty cart */
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, ease }} className="flex flex-1 flex-col items-center justify-center px-10 pb-16 text-center">
          <span className="grid h-24 w-24 place-items-center rounded-full bg-[#e3eed2]">
            <ShoppingBag size={38} strokeWidth={1.6} className="text-[#5e8a25]" />
          </span>
          <h2 className="mt-5 text-[20px] font-extrabold text-[#1d2112]">Your cart is empty</h2>
          <p className="mt-1.5 text-[13.5px] text-[#8b8e82]">Hungry? Add something tasty from the menu.</p>
          <button onClick={onClose} className="mt-6 rounded-full px-7 py-3.5 text-[14px] font-bold text-white" style={{ background: GRAD }}>
            Browse food
          </button>
        </motion.div>
      ) : (
        <>
          <div className="flex-1 overflow-y-auto pb-6 [scrollbar-width:none]">
            <div className="mx-auto max-w-[36rem] px-5 pt-4">
              {/* delivery strip */}
              <div className="flex items-center gap-3 rounded-[16px] bg-white px-4 py-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#eef6df] text-[#5e8a25]">
                  <Bike size={18} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-medium text-[#8b8e82]">Deliver to · 25–35 min</p>
                  <p className="truncate text-[13px] font-bold text-[#1d2112]">Home · 12 Jalan Ampang, Kuala Lumpur</p>
                </div>
              </div>

              {/* items */}
              <ul className="mt-3 space-y-3">
                <AnimatePresence initial={false}>
                  {items.map((it, i) => (
                    <motion.li
                      key={it.key}
                      layout
                      initial={{ opacity: 0, x: 30 }}
                      animate={{ opacity: 1, x: 0, transition: { delay: 0.05 * i, ease } }}
                      exit={{ opacity: 0, x: -60, height: 0, marginTop: 0 }}
                      className="flex items-center gap-3 overflow-hidden rounded-[18px] bg-white p-2.5 pr-3 shadow-[0_8px_18px_-14px_rgba(40,60,15,0.35)]"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={it.pic} alt="" className="h-[68px] w-[68px] shrink-0 rounded-[14px] bg-[#e3eed2] object-cover" />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[14px] font-bold text-[#1d2112]">{it.name}</p>
                        <p className="truncate text-[11.5px] font-medium text-[#8b8e82]">{[it.size, ...it.extras].join(" · ")}</p>
                        <p className="mt-1 text-[14px] font-extrabold text-[#5e8a25]">{money(it.unit * it.qty)}</p>
                      </div>
                      <div className="flex items-center gap-1 rounded-full bg-[#f3f4ee] p-1">
                        <button onClick={() => setQty(it.key, it.qty - 1)} aria-label={it.qty === 1 ? "Remove" : "One less"} className="grid h-7 w-7 place-items-center rounded-full bg-white text-[#1d2112]">
                          {it.qty === 1 ? <Trash2 size={13} className="text-[#d9475b]" /> : <Minus size={13} strokeWidth={2.6} />}
                        </button>
                        <span className="w-5 text-center text-[13px] font-bold text-[#1d2112]">{it.qty}</span>
                        <button onClick={() => setQty(it.key, it.qty + 1)} aria-label="One more" className="grid h-7 w-7 place-items-center rounded-full bg-leaf text-forest">
                          <Plus size={13} strokeWidth={2.6} />
                        </button>
                      </div>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>

              <button onClick={onClose} className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-[14px] border-[1.5px] border-dashed border-[#cfd8bd] py-3 text-[13px] font-bold text-[#5e8a25]">
                <Plus size={15} strokeWidth={2.6} /> Add more items
              </button>

              {/* free delivery meter */}
              {!freeShip && (
                <div className="mt-4 rounded-[16px] bg-white px-4 py-3">
                  <p className="text-[12.5px] font-semibold text-[#2b2e22]">
                    Add <span className="font-extrabold text-[#5e8a25]">{money(toFree)}</span> more for free delivery
                  </p>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#eef0e8]">
                    <motion.div className="h-full rounded-full" style={{ background: GRAD }} initial={false} animate={{ width: `${Math.min(100, (subtotal / FREE_OVER) * 100)}%` }} transition={{ ease }} />
                  </div>
                </div>
              )}

              {/* promo code */}
              <div className="mt-4">
                <p className="mb-2 text-[14px] font-bold text-[#1d2112]">Promo code</p>
                {deal ? (
                  <div className="flex items-center gap-3 rounded-[16px] border-[1.5px] border-[#b9dd74] bg-[#f4faea] px-4 py-3">
                    <TicketPercent size={20} className="text-[#5e8a25]" />
                    <div className="flex-1">
                      <p className="text-[13px] font-extrabold tracking-[0.05em] text-[#3f5f17]">{promo}</p>
                      <p className="text-[11.5px] font-medium text-[#6b8a3d]">{deal.label} applied</p>
                    </div>
                    <button onClick={() => setPromo("")} aria-label="Remove code" className="grid h-7 w-7 place-items-center rounded-full bg-white text-[#6b6e62]">
                      <X size={14} />
                    </button>
                  </div>
                ) : (
                  <form onSubmit={apply} className="flex gap-2">
                    <label className="flex h-[50px] flex-1 items-center gap-2.5 rounded-full bg-white px-4 focus-within:ring-[1.5px] focus-within:ring-leaf">
                      <TicketPercent size={17} className="text-[#8b8e82]" />
                      <input
                        value={code}
                        onChange={(e) => {
                          setCode(e.target.value);
                          setError("");
                        }}
                        placeholder="Enter code"
                        className="min-w-0 flex-1 bg-transparent text-[13.5px] font-bold uppercase tracking-[0.05em] text-[#1d2112] outline-none placeholder:font-medium placeholder:normal-case placeholder:tracking-normal placeholder:text-[#a8aa9f]"
                      />
                    </label>
                    <button className="rounded-full bg-[#1d2112] px-5 text-[13px] font-bold text-white">Apply</button>
                  </form>
                )}
                <AnimatePresence>
                  {error && (
                    <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden pl-4 pt-1.5 text-[11.5px] font-medium text-[#d9475b]">
                      {error}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

              {/* bill */}
              <div className="mt-5 space-y-2.5 rounded-[18px] bg-white p-4">
                <Row label="Subtotal" value={money(subtotal)} />
                <Row label="Delivery fee" value={delivery ? money(delivery) : "Free"} green={!delivery} />
                {discount > 0 && <Row label={`Discount (${promo})`} value={`−${money(discount)}`} green />}
                <div className="border-t border-dashed border-[#e4e6dd] pt-2.5">
                  <Row label="Total" value={money(total)} strong />
                </div>
              </div>
            </div>
          </div>

          {/* checkout bar */}
          <div className="border-t border-[#eef0e8] bg-white px-5 pb-[max(env(safe-area-inset-bottom),16px)] pt-3.5 lg:pb-7">
            <div className="mx-auto flex max-w-[36rem] items-center gap-4">
              <div>
                <p className="text-[11px] font-medium text-[#8b8e82]">Total</p>
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.p key={total.toFixed(2)} initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -10, opacity: 0 }} className="text-[20px] font-extrabold leading-tight text-[#1d2112]">
                    {money(total)}
                  </motion.p>
                </AnimatePresence>
              </div>
              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={onCheckout}
                className="flex h-[54px] flex-1 items-center justify-center gap-2 rounded-full text-[15px] font-bold text-white shadow-[0_12px_24px_-14px_rgba(63,95,23,0.9)]"
                style={{ background: GRAD }}
              >
                Checkout <ArrowRight size={18} />
              </motion.button>
            </div>
          </div>
        </>
      )}
    </motion.div>
  );
}
