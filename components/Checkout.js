"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, MapPin, Clock, Check, CreditCard, Banknote, Zap, Bike, User, Phone, ShieldCheck, ChevronDown } from "lucide-react";
import { useCart, clearCart, setPromo } from "@/lib/cart";
import { placeOrder } from "@/lib/orders";
import { money } from "@/lib/menu";

const ease = [0.22, 1, 0.36, 1];
const GRAD = "linear-gradient(90deg, #3f5f17 0%, #6a9a28 55%, #8fd13d 100%)";

const ADDRESSES = [
  { id: "home", label: "Home", line: "12 Jalan Ampang, Kuala Lumpur", landmark: "Tower B lobby, ask for the guard", km: 3.1, mins: [25, 35] },
  { id: "work", label: "Work", line: "Menara 3, Jalan Sultan Ismail", landmark: "Reception, 14th floor", km: 4.6, mins: [30, 40] },
];
const SPEEDS = [
  { id: "standard", label: "Standard", note: "", add: 0, icon: Bike },
  { id: "priority", label: "Priority", note: "About 10 min faster", add: 1.99, icon: Zap },
];
const PAYMENTS = [
  { id: "card", label: "Visa •••• 4242", note: "Test card, no money is taken", icon: CreditCard },
  { id: "cash", label: "Cash on delivery", note: "Pay the rider when your food arrives", icon: Banknote },
];

const rise = (d) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { delay: d, duration: 0.5, ease } });

function Card({ title, children, d }) {
  return (
    <motion.section {...rise(d)} className="rounded-[20px] bg-white p-4">
      <h2 className="mb-3 text-[14.5px] font-extrabold text-[#1d2112]">{title}</h2>
      {children}
    </motion.section>
  );
}

// a round radio dot
function Dot({ on }) {
  return (
    <span className={`grid h-[20px] w-[20px] shrink-0 place-items-center rounded-full border-2 transition ${on ? "border-[#5e8a25]" : "border-[#cfd2c6]"}`}>
      {on && <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="h-[10px] w-[10px] rounded-full bg-[#5e8a25]" />}
    </span>
  );
}

function Option({ on, onClick, icon: Icon, label, note, right }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex w-full items-center gap-3 rounded-[16px] border-[1.5px] px-3.5 py-3 text-left transition-colors ${on ? "border-[#8fd13d] bg-[#f4faea]" : "border-[#eef0e8] bg-white"}`}
    >
      <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full ${on ? "bg-[#5e8a25] text-white" : "bg-[#f3f4ee] text-[#6b6e62]"}`}>
        <Icon size={17} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[13.5px] font-bold text-[#1d2112]">{label}</span>
        {note && <span className="block truncate text-[11.5px] font-medium text-[#8b8e82]">{note}</span>}
      </span>
      {right && <span className="text-[12.5px] font-bold text-[#2b2e22]">{right}</span>}
      <Dot on={on} />
    </button>
  );
}

function Input({ icon: Icon, bad, ...props }) {
  return (
    <label className={`flex h-[52px] items-center gap-3 rounded-full border-[1.5px] px-4 transition ${bad ? "border-[#d9475b] bg-white" : "border-transparent bg-[#f3f4ee] focus-within:border-leaf focus-within:bg-white"}`}>
      <Icon size={16} className="shrink-0 text-[#8b8e82]" />
      <input {...props} className="min-w-0 flex-1 bg-transparent text-[14px] font-semibold text-[#1d2112] outline-none placeholder:font-medium placeholder:text-[#a8aa9f]" />
    </label>
  );
}

// Checkout: where, who, how fast and how to pay. (Layout borrowed from Agrova's checkout, payment from Bookam Pay's test mode.)
export default function Checkout({ onClose, onPlaced }) {
  const { items, count, subtotal, promo, discount, delivery, total } = useCart();
  const [addr, setAddr] = useState(ADDRESSES[0].id);
  const [picking, setPicking] = useState(false);
  const [speed, setSpeed] = useState("standard");
  const [pay, setPay] = useState("card");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [tried, setTried] = useState(false);
  const [busy, setBusy] = useState(false);
  const [showItems, setShowItems] = useState(false);

  const place = ADDRESSES.find((a) => a.id === addr);
  const fast = SPEEDS.find((s) => s.id === speed);
  const mins = speed === "priority" ? place.mins.map((m) => m - 10) : place.mins;
  const grand = total + fast.add;

  const nameOk = name.trim().length >= 2;
  const phoneOk = phone.replace(/\D/g, "").length >= 9;

  function submit() {
    setTried(true);
    if (!nameOk || !phoneOk || busy || !count) return;
    setBusy(true);
    setTimeout(() => {
      const order = placeOrder({
        items,
        subtotal,
        discount,
        promo,
        delivery,
        priorityFee: fast.add,
        total: grand,
        address: place,
        etaMinutes: mins[1],
        speed,
        payment: pay,
        contact: { name: name.trim(), phone: phone.trim() },
        note: note.trim(),
      });
      clearCart();
      setPromo("");
      onPlaced(order);
    }, 1300);
  }

  return (
    <motion.div
      className="absolute inset-0 z-[55] flex flex-col bg-[#f3f4ee]"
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
          <h1 className="text-[17px] font-extrabold text-[#1d2112]">Checkout</h1>
          <span className="w-10" />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pb-6 [scrollbar-width:none]">
        <div className="mx-auto max-w-[36rem] space-y-3.5 px-5 pt-4">
          {/* address */}
          <Card title="Delivery address" d={0.1}>
            <div className="flex items-start gap-3 rounded-[16px] border-[1.5px] border-[#eef0e8] p-3.5">
              <MapPin size={19} className="mt-0.5 shrink-0 text-[#ff6a2b]" />
              <div className="min-w-0 flex-1">
                <p className="text-[14px] font-bold text-[#1d2112]">{place.label}</p>
                <p className="text-[13px] text-[#6b6e62]">{place.line}</p>
                <p className="text-[11.5px] text-[#8b8e82]">{place.landmark}</p>
              </div>
              <button onClick={() => setPicking((p) => !p)} className="text-[13px] font-bold text-[#5e8a25]">
                {picking ? "Done" : "Change"}
              </button>
            </div>
            <AnimatePresence initial={false}>
              {picking && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                  <div className="space-y-2 pt-2.5">
                    {ADDRESSES.map((a) => (
                      <Option
                        key={a.id}
                        on={addr === a.id}
                        onClick={() => {
                          setAddr(a.id);
                          setPicking(false);
                        }}
                        icon={MapPin}
                        label={a.label}
                        note={a.line}
                      />
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            <p className="mt-3 flex items-center gap-2 text-[12.5px] font-medium text-[#5e8a25]">
              <Clock size={15} /> Arrives in about <strong className="font-extrabold">{mins[0]}–{mins[1]} min</strong> · {place.km} km away
            </p>
          </Card>

          {/* delivery speed */}
          <Card title="Delivery speed" d={0.16}>
            <div className="space-y-2">
              {SPEEDS.map((s) => (
                <Option key={s.id} on={speed === s.id} onClick={() => setSpeed(s.id)} icon={s.icon} label={s.label} note={s.note || `${place.mins[0]}–${place.mins[1]} min`} right={s.add ? `+${money(s.add)}` : ""} />
              ))}
            </div>
          </Card>

          {/* contact */}
          <Card title="Contact for the rider" d={0.22}>
            <div className="space-y-2.5">
              <Input icon={User} bad={tried && !nameOk} value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" autoComplete="name" />
              <Input icon={Phone} bad={tried && !phoneOk} value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone number" inputMode="tel" autoComplete="tel" />
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                rows={2}
                placeholder="Note for the restaurant (optional)"
                className="w-full resize-none rounded-[20px] border-[1.5px] border-transparent bg-[#f3f4ee] px-4 py-3 text-[14px] font-semibold text-[#1d2112] outline-none placeholder:font-medium placeholder:text-[#a8aa9f] focus:border-leaf focus:bg-white"
              />
              <AnimatePresence>
                {tried && (!nameOk || !phoneOk) && (
                  <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden pl-4 text-[11.5px] font-medium text-[#d9475b]">
                    {!nameOk ? "Add your name so the rider knows who to ask for." : "Add a phone number the rider can call."}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </Card>

          {/* payment */}
          <Card title="Payment" d={0.28}>
            <div className="space-y-2">
              {PAYMENTS.map((p) => (
                <Option key={p.id} on={pay === p.id} onClick={() => setPay(p.id)} icon={p.icon} label={p.label} note={p.note} />
              ))}
            </div>
            <p className="mt-3 flex items-center gap-2 rounded-[12px] bg-[#fff6e5] px-3 py-2 text-[11.5px] font-semibold text-[#9a6412]">
              <ShieldCheck size={15} /> Test mode: this is a demo app, no real payment is made.
            </p>
          </Card>

          {/* summary */}
          <Card title="Order summary" d={0.34}>
            <button onClick={() => setShowItems((s) => !s)} className="flex w-full items-center justify-between text-[13px] font-semibold text-[#2b2e22]">
              {count} {count === 1 ? "item" : "items"}
              <ChevronDown size={16} className={`text-[#8b8e82] transition-transform ${showItems ? "rotate-180" : ""}`} />
            </button>
            <AnimatePresence initial={false}>
              {showItems && (
                <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                  {items.map((it) => (
                    <li key={it.key} className="flex justify-between gap-3 pt-2 text-[12.5px]">
                      <span className="text-[#6b6e62]">
                        {it.qty} × {it.name} <span className="text-[#a8aa9f]">({[it.size, ...it.extras].join(", ")})</span>
                      </span>
                      <span className="font-semibold text-[#2b2e22]">{money(it.qty * it.unit)}</span>
                    </li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
            <div className="mt-3 space-y-2 border-t border-dashed border-[#e4e6dd] pt-3 text-[13px]">
              <div className="flex justify-between text-[#6b6e62]">
                <span>Subtotal</span>
                <span className="font-semibold text-[#2b2e22]">{money(subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#6b6e62]">
                <span>Delivery fee</span>
                <span className={delivery ? "font-semibold text-[#2b2e22]" : "font-bold text-[#5e8a25]"}>{delivery ? money(delivery) : "Free"}</span>
              </div>
              {fast.add > 0 && (
                <div className="flex justify-between text-[#6b6e62]">
                  <span>Priority delivery</span>
                  <span className="font-semibold text-[#2b2e22]">{money(fast.add)}</span>
                </div>
              )}
              {discount > 0 && (
                <div className="flex justify-between text-[#6b6e62]">
                  <span>Discount ({promo})</span>
                  <span className="font-bold text-[#5e8a25]">−{money(discount)}</span>
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>

      {/* place order */}
      <div className="border-t border-[#eef0e8] bg-white px-5 pb-[max(env(safe-area-inset-bottom),16px)] pt-3.5 lg:pb-7">
        <div className="mx-auto flex max-w-[36rem] items-center gap-4">
          <div>
            <p className="text-[11px] font-medium text-[#8b8e82]">Total</p>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.p key={grand.toFixed(2)} initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -10, opacity: 0 }} className="text-[20px] font-extrabold leading-tight text-[#1d2112]">
                {money(grand)}
              </motion.p>
            </AnimatePresence>
          </div>
          <motion.button
            whileTap={!busy ? { scale: 0.97 } : undefined}
            onClick={submit}
            className="flex h-[54px] flex-1 items-center justify-center gap-2 rounded-full text-[15px] font-bold text-white shadow-[0_12px_24px_-14px_rgba(63,95,23,0.9)]"
            style={{ background: GRAD }}
          >
            <AnimatePresence mode="wait" initial={false}>
              {busy ? (
                <motion.span key="b" initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} className="h-6 w-6 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              ) : (
                <motion.span key="i" exit={{ opacity: 0, scale: 0.8 }} className="flex items-center gap-2">
                  <Check size={18} strokeWidth={3} /> Place order
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
