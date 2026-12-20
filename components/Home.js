"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import { MapPin, ChevronDown, Bell, RefreshCw, Star, Clock, Flame, Plus, Check, House, Heart, ShoppingBag, TicketPercent, CircleUser, Bike } from "lucide-react";
import Banner from "@/components/Banner";
import Details from "@/components/Details";
import { addToCart, useCart, setPromo } from "@/lib/cart";
import Cart from "@/components/Cart";
import Checkout from "@/components/Checkout";
import Tracking from "@/components/Tracking";
import { useOrders } from "@/lib/orders";
import { trackState } from "@/lib/track";
import { CATEGORIES, ORDER_AGAIN, DEALS, RESTAURANTS, FAST, BEST, ITEMS, money } from "@/lib/menu";

const ease = [0.22, 1, 0.36, 1];
const GREEN = "linear-gradient(155deg, #3f5f17 0%, #5f8d24 45%, #8fd13d 100%)";
const TAIL = 70; // how far the green runs down behind the banner before you scroll

// fades up out of a blur
const rise = (d) => ({
  initial: { opacity: 0, y: 14, filter: "blur(8px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  transition: { delay: d, duration: 0.6, ease },
});

// a food photo; until the file is downloaded, a soft green block shows in its place
function Img({ src, className = "" }) {
  const [ok, setOk] = useState(true);
  const ref = useRef(null);
  // a picture can fail before the page is ready to notice, so check once it is
  useEffect(() => {
    const el = ref.current;
    if (el && el.complete && el.naturalWidth === 0) setOk(false);
  }, []);
  if (!ok) return <span className={`block bg-[#e3eed2] ${className}`} />;
  // eslint-disable-next-line @next/next/no-img-element
  return <img ref={ref} src={src} alt="" draggable={false} className={className} onError={() => setOk(false)} />;
}

// your photo from /public/avatar.jpg; until it's there, a "B" in a circle
function Avatar() {
  const [ok, setOk] = useState(true);
  return (
    <span className="grid h-[42px] w-[42px] shrink-0 place-items-center overflow-hidden rounded-full border-2 border-white bg-[#eef6df] text-[16px] font-extrabold text-[#3f5f17]">
      {ok ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src="/avatar.jpg" alt="" className="h-full w-full object-cover" onError={() => setOk(false)} />
      ) : (
        "B"
      )}
    </span>
  );
}

function Title({ children, more = true, d }) {
  return (
    <motion.div {...rise(d)} className="mb-3 mt-6 flex items-center justify-between px-[22px]">
      <h2 className="text-[17px] font-bold tracking-[-0.01em] text-[#1d2112]">{children}</h2>
      {more && <button className="text-[12.5px] font-bold text-[#5e8a25]">See All</button>}
    </motion.div>
  );
}

// quick add: one regular portion straight into the cart, with a tick for a moment
function AddButton({ item, onAdded }) {
  const [added, setAdded] = useState(false);
  function add(e) {
    e.stopPropagation();
    addToCart({ id: item.id, name: item.name, pic: item.pic, unit: item.price });
    onAdded(1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  }
  return (
    <motion.button
      whileTap={{ scale: 0.85 }}
      onClick={add}
      aria-label={`Add ${item.name} to cart`}
      className="pointer-events-auto relative z-10 grid h-[30px] w-[30px] place-items-center rounded-[9px] bg-leaf text-forest shadow-[0_6px_12px_-6px_rgba(110,170,40,0.9)]"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span key={added ? "y" : "n"} initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.4, opacity: 0 }} transition={{ duration: 0.15 }}>
          {added ? <Check size={16} strokeWidth={3} /> : <Plus size={16} strokeWidth={3} />}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
}

// the food card used in "Fast delivery" and "Best Sellers": photo on top, details under it
function FoodCard({ item, onOpen, onAdded, wide }) {
  return (
    <motion.div
      whileTap={{ scale: 0.97 }}
      className={`relative flex flex-col rounded-[20px] bg-white p-2 pb-3 shadow-[0_10px_24px_-18px_rgba(40,60,15,0.35)] ${wide ? "w-[156px] shrink-0" : ""}`}
    >
      {/* the whole card opens the details; the + button sits above it */}
      <button onClick={() => onOpen(item)} aria-label={`Open ${item.name}`} className="absolute inset-0 z-0 rounded-[20px]" />
      <Img src={item.pic} className="pointer-events-none aspect-[4/3] w-full rounded-[14px] object-cover" />
      <div className="pointer-events-none px-1.5 pt-2.5">
        <p className="truncate text-[13.5px] font-bold text-[#1d2112]">{item.name}</p>
        <p className="mt-0.5 text-[12.5px] font-semibold text-[#5e8a25]">{money(item.price)}</p>
        <p className="mt-2 flex items-center gap-1.5 text-[11px] font-semibold text-[#2b2e22]">
          <Flame size={12} className="fill-[#ff7a2f] text-[#ff7a2f]" /> {item.cal} Calories
        </p>
        <div className="mt-1.5 flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-[11px] font-medium text-[#8b8e82]">
            <Clock size={12} /> {item.mins} min
          </span>
          <AddButton item={item} onAdded={onAdded} />
        </div>
      </div>
    </motion.div>
  );
}

function Nav({ cart, onCart }) {
  const items = [
    { label: "Home", icon: House },
    { label: "Saved", icon: Heart },
    { label: "Cart", icon: ShoppingBag, badge: cart },
    { label: "Offers", icon: TicketPercent },
    { label: "Profile", icon: CircleUser },
  ];
  return (
    <motion.nav
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.55, duration: 0.5, ease }}
      className="absolute inset-x-0 bottom-0 z-30 grid grid-cols-5 bg-white pb-[max(env(safe-area-inset-bottom),12px)] shadow-[0_-8px_24px_-14px_rgba(40,60,15,0.25)] lg:pb-6"
    >
      {items.map(({ label, icon: Icon, badge }, i) => (
        <button key={label} onClick={label === "Cart" ? onCart : undefined} className={`relative flex flex-col items-center gap-1 pt-3 text-[11px] font-semibold ${i === 0 ? "text-[#5e8a25]" : "text-[#8b8e82]"}`}>
          {i === 0 && <span className="absolute top-0 h-[3px] w-8 rounded-b-full bg-[#5e8a25]" />}
          <span className="relative">
            <Icon size={21} strokeWidth={1.8} className={i === 0 ? "fill-[#5e8a25]/90" : ""} />
            <AnimatePresence>
              {badge > 0 && (
                <motion.span
                  key={badge}
                  initial={{ scale: 0.3 }}
                  animate={{ scale: 1 }}
                  className="absolute -right-2 -top-1.5 grid h-4 min-w-4 place-items-center rounded-full bg-[#ff5a1f] px-1 text-[9px] font-bold text-white"
                >
                  {badge}
                </motion.span>
              )}
            </AnimatePresence>
          </span>
          {label}
        </button>
      ))}
    </motion.nav>
  );
}

// The login's green top, shrinking down into the home header with "Foodie." fading out.
function Fold() {
  const ref = useRef(null);
  const [size, setSize] = useState(null);
  useLayoutEffect(() => {
    const box = ref.current.parentElement;
    const hh = ref.current.offsetHeight;
    const hero = Math.min(283, Math.max(220, box.clientHeight * 0.36));
    setSize({ from: hero, to: hh + TAIL });
  }, []);
  return (
    <>
      <div ref={ref} className="invisible absolute h-[var(--hh)]" />
      {size && (
        <motion.div
          className="pointer-events-none absolute inset-x-0 top-0 z-40 overflow-hidden rounded-b-[30px]"
          style={{ background: GREEN }}
          initial={{ height: size.from, opacity: 1 }}
          animate={{ height: size.to, opacity: 0 }}
          transition={{ height: { duration: 0.45, ease }, opacity: { delay: 0.4, duration: 0.25 } }}
        >
          <motion.p
            className="absolute left-[max(1.6rem,calc(50%-13.5rem))] top-[calc(max(env(safe-area-inset-top),20px)+26px)] text-[25px] font-extrabold leading-none tracking-[-0.02em] text-white lg:top-[84px]"
            animate={{ opacity: 0 }}
            transition={{ delay: 0.15, duration: 0.25 }}
          >
            Food<span className="text-[#b3ea5e]">ie</span>.
          </motion.p>
        </motion.div>
      )}
    </>
  );
}

// a small "your order" pill above the bottom bar while an order is on its way
function ActiveOrder({ order, onOpen }) {
  const [now, setNow] = useState(() => order.placedAt);
  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, []);
  const s = trackState(order, now);
  if (s.delivered) return null;
  return (
    <motion.button
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      onClick={onOpen}
      className="absolute inset-x-4 bottom-[86px] z-30 mx-auto flex max-w-[34rem] items-center gap-3 rounded-[18px] px-4 py-3 text-left text-white shadow-[0_14px_30px_-12px_rgba(40,60,15,0.7)] lg:bottom-[96px]"
      style={{ background: "linear-gradient(135deg, #3f5f17 0%, #5f8d24 100%)" }}
    >
      <span className="relative grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/15">
        <Bike size={18} />
        <span className="absolute right-0 top-0 h-2.5 w-2.5 animate-ping rounded-full bg-[#b3ea5e]" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[13.5px] font-bold">{s.step.label}</span>
        <span className="block text-[11.5px] text-white/75">
          Order {order.code} · about {s.minsLeft} min
        </span>
      </span>
      <span className="rounded-full bg-[#8fd13d] px-3 py-1.5 text-[12px] font-bold text-[#1d2112]">Track</span>
    </motion.button>
  );
}

export default function Home() {
  const scroller = useRef(null);
  const { scrollY } = useScroll({ container: scroller });
  const tail = useTransform(scrollY, (v) => `calc(var(--hh) + ${Math.max(0, TAIL - v)}px)`);

  const [cat, setCat] = useState("all");
    const [open, setOpen] = useState(null); // the dish shown on the details screen
  const [cartOpen, setCartOpen] = useState(false);
  const [checkout, setCheckout] = useState(false);
  const [placed, setPlaced] = useState(null); // the order just placed
  const [tracking, setTracking] = useState(null); // code of the order being tracked
  const orders = useOrders();
  const latest = orders.find((o) => !o.cancelled);
  const tracked = orders.find((o) => o.code === tracking);
  const [toast, setToast] = useState(null);
  const [again, setAgain] = useState([]); // "order again" cards already re-added
  const { count, promo } = useCart();

  const toastId = useRef(0);
  function added(n) {
    toastId.current += 1;
    setToast({ id: toastId.current, n });
  }
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 1600);
    return () => clearTimeout(t);
  }, [toast]);

  function reorder(o) {
    const it = ITEMS[o.item];
    addToCart({ id: it.id, name: it.name, pic: it.pic, unit: it.price });
    setAgain((a) => [...a, o.id]);
    added(1);
  }
  const best = cat === "all" ? BEST : BEST.filter((b) => b.cat === cat);

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#f3f4ee] [--hh:calc(max(env(safe-area-inset-top),20px)+70px)] lg:[--hh:122px]">
      {/* the green carries on behind the banner, and tucks away as you scroll */}
      <motion.div className="absolute inset-x-0 top-0 z-0 rounded-b-[28px]" style={{ height: tail, background: GREEN, backgroundSize: "100% calc(var(--hh) + 70px)", backgroundRepeat: "no-repeat" }} />

      {/* header bar */}
      <header className="absolute inset-x-0 top-0 z-20 h-[var(--hh)] rounded-b-[28px]" style={{ background: GREEN, backgroundSize: "100% calc(var(--hh) + 70px)", backgroundRepeat: "no-repeat" }}>
        <motion.div {...rise(0.45)} className="absolute inset-x-0 bottom-[14px] mx-auto flex max-w-[36rem] items-center gap-3 px-[22px]">
          <Avatar />
          <div className="min-w-0 flex-1 text-white">
            <p className="flex items-center gap-1 text-[11px] font-medium text-white/75">
              <MapPin size={12} className="text-[#b3ea5e]" /> Deliver to
            </p>
            <button className="flex w-full min-w-0 items-center gap-1.5 text-left">
              <span className="text-[14.5px] font-bold">Home</span>
              <span className="truncate text-[13.5px] font-medium text-white/90">12 Jalan Ampang, Kuala Lumpur</span>
              <ChevronDown size={15} className="shrink-0 text-white/80" />
            </button>
          </div>
          <button aria-label="Notifications" className="relative grid h-[40px] w-[40px] shrink-0 place-items-center rounded-full bg-white/15">
            <Bell size={18} className="text-white" />
            <span className="absolute right-[10px] top-[9px] h-[7px] w-[7px] rounded-full border border-white bg-[#ff4d4d]" />
          </button>
        </motion.div>
      </header>

      {/* everything that scrolls */}
      <div ref={scroller} className="absolute inset-0 z-10 overflow-y-auto pb-28 pt-[calc(var(--hh)+2px)] [scrollbar-width:none] lg:pb-32">
        <div className="mx-auto max-w-[36rem]">
          <motion.div {...rise(0.45)} className="px-[22px]">
            <Banner />
          </motion.div>

          {/* categories */}
          <Title d={0.1}>Categories</Title>
          <div className="-mt-1 flex gap-2.5 overflow-x-auto px-[22px] pb-2 pt-[18px] [scrollbar-width:none]">
            {CATEGORIES.map((c, i) => {
              const on = cat === c.id;
              return (
                <motion.button
                  key={c.id}
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.12 + i * 0.05, type: "spring", stiffness: 380, damping: 22 }}
                  whileTap={{ scale: 0.94 }}
                  onClick={() => setCat(c.id)}
                  className={`relative flex h-[72px] w-[72px] shrink-0 flex-col items-center justify-end rounded-[18px] pb-2.5 text-[11.5px] font-bold transition-colors ${on ? "text-white shadow-[0_10px_18px_-10px_rgba(63,95,23,0.9)]" : "bg-white text-[#1d2112] shadow-[0_8px_18px_-14px_rgba(40,60,15,0.4)]"}`}
                  style={on ? { background: "linear-gradient(160deg, #5f8d24 0%, #3f5f17 100%)" } : undefined}
                >
                  {/* the photo sits up over the top edge of the chip */}
                  <Img src={c.pic} className={`absolute -top-[14px] left-1/2 h-[50px] w-[50px] -translate-x-1/2 rounded-full border-[3px] object-cover shadow-[0_6px_10px_-4px_rgba(40,40,10,0.35)] ${on ? "border-[#8fd13d]" : "border-white"}`} />
                  {c.label}
                </motion.button>
              );
            })}
          </div>

          {/* order again */}
          <Title d={0.5} more={false}>Order again</Title>
          <motion.div {...rise(0.55)} className="flex gap-3 overflow-x-auto px-[22px] pb-2 [scrollbar-width:none]">
            {ORDER_AGAIN.map((o) => (
              <div key={o.id} className="flex w-[228px] shrink-0 items-center gap-3 rounded-[16px] bg-white py-3 pl-3 pr-3 shadow-[0_8px_18px_-14px_rgba(40,60,15,0.4)]">
                <Img src={o.pic} className="h-[44px] w-[44px] shrink-0 rounded-[12px] object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13.5px] font-bold text-[#1d2112]">{o.name}</p>
                  <p className="truncate text-[11.5px] font-medium text-[#8b8e82]">
                    {o.when} · {money(o.price)}
                  </p>
                </div>
                <motion.button
                  whileTap={{ rotate: -180, scale: 0.9 }}
                  onClick={() => reorder(o)}
                  aria-label={`Order ${o.name} again`}
                  className={`grid h-[32px] w-[32px] shrink-0 place-items-center rounded-[10px] ${again.includes(o.id) ? "bg-leaf text-forest" : "bg-[#eef6df] text-[#5e8a25]"}`}
                >
                  {again.includes(o.id) ? <Check size={15} strokeWidth={3} /> : <RefreshCw size={15} strokeWidth={2.2} />}
                </motion.button>
              </div>
            ))}
          </motion.div>

          {/* deals */}
          <Title d={0.55}>Deals for you</Title>
          <motion.div {...rise(0.6)} className="flex gap-3 overflow-x-auto px-[22px] pb-2 [scrollbar-width:none]">
            {DEALS.map((d) => (
              <div key={d.id} className="relative h-[108px] w-[244px] shrink-0 overflow-hidden rounded-[18px] p-3.5" style={{ background: "#161a10" }}>
                <Img src={d.pic} className="absolute inset-y-0 right-0 h-full w-[58%] object-cover" />
                <span className="absolute inset-y-0 right-[30%] w-[30%] bg-gradient-to-r from-[#161a10] to-transparent" />
                <p className="relative text-[9.5px] font-bold uppercase tracking-[0.08em] text-white/70">{d.over}</p>
                <p className="relative mt-0.5 text-[25px] font-extrabold leading-none tracking-[-0.02em] text-white">{d.big}</p>
                <div className="relative mt-3 flex items-center gap-1.5">
                  <span className="rounded-full border border-white/35 bg-white/10 px-2.5 py-[5px] text-[10px] font-bold tracking-[0.06em] text-white">{d.code}</span>
                  <button onClick={() => setPromo(promo === d.code ? "" : d.code)} className="rounded-full bg-leaf px-3 py-[5px] text-[10.5px] font-bold text-forest">
                    {promo === d.code ? "Applied" : "Apply"}
                  </button>
                </div>
              </div>
            ))}
          </motion.div>

          {/* restaurants */}
          <Title d={0.6} more={false}>Popular restaurants near you</Title>
          <motion.div {...rise(0.65)} className="flex gap-3 overflow-x-auto px-[22px] pb-2 [scrollbar-width:none]">
            {RESTAURANTS.map((r) => (
              <div key={r.id} className="w-[204px] shrink-0 rounded-[18px] bg-white p-2 pb-3 shadow-[0_8px_18px_-14px_rgba(40,60,15,0.4)]">
                <div className="relative h-[100px] overflow-hidden rounded-[14px]">
                  <Img src={r.pic} className="h-full w-full object-cover" />
                  <span className="absolute left-2 top-2 flex items-center gap-1 rounded-full bg-white/95 px-2 py-[3px] text-[9.5px] font-bold text-[#2b2e22]">
                    <Bike size={11} className="text-[#5e8a25]" /> {r.tag}
                  </span>
                </div>
                <div className="px-1.5 pt-2.5">
                  <div className="flex items-center justify-between">
                    <p className="text-[14px] font-bold text-[#1d2112]">{r.name}</p>
                    <span className="flex items-center gap-1 text-[11.5px] font-bold text-[#2b2e22]">
                      <Star size={12} className="fill-[#f5b400] text-[#f5b400]" /> {r.rating}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11.5px] font-medium text-[#8b8e82]">{r.kind}</p>
                  <p className="mt-1.5 flex items-center gap-3 text-[11px] font-medium text-[#8b8e82]">
                    <span className="flex items-center gap-1">
                      <Clock size={12} /> {r.time}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin size={12} /> {r.far}
                    </span>
                  </p>
                </div>
              </div>
            ))}
          </motion.div>

          {/* fast delivery */}
          <Title d={0.65} more={false}>Fast delivery · 15 min or less</Title>
          <motion.div {...rise(0.7)} className="flex gap-3 overflow-x-auto px-[22px] pb-2 [scrollbar-width:none]">
            {FAST.map((f) => (
              <FoodCard key={f.id} item={f} wide onOpen={setOpen} onAdded={added} />
            ))}
          </motion.div>

          {/* best sellers */}
          <Title d={0.7}>Best Sellers</Title>
          <motion.div layout className="grid grid-cols-2 gap-3 px-[22px]">
            <AnimatePresence mode="popLayout">
              {best.map((b) => (
                <motion.div key={b.id} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.3, ease }}>
                  <FoodCard item={b} onOpen={setOpen} onAdded={added} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
          <p className="mt-8 text-center text-[9.5px] text-[#b3b6aa]">
            Food photos from{" "}
            <a href="https://www.pexels.com" target="_blank" rel="noreferrer" className="underline underline-offset-2">Pexels</a>
            {" "}and{" "}
            <a href="https://unsplash.com" target="_blank" rel="noreferrer" className="underline underline-offset-2">Unsplash</a>
          </p>
        </div>
      </div>

      {/* "added" toast just above the bottom bar */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 16, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10 }}
            className="pointer-events-none absolute inset-x-0 bottom-[92px] z-40 flex justify-center lg:bottom-[100px]"
          >
            <span className="flex items-center gap-2 rounded-full bg-[#1d2112] px-4 py-2.5 text-[12.5px] font-semibold text-white shadow-lg">
              <Check size={15} strokeWidth={3} className="text-leaf" /> Added to cart · {count} {count === 1 ? "item" : "items"}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      <Nav cart={count} onCart={() => setCartOpen(true)} />
      <Fold />

      {/* food details slides up over everything */}
      <AnimatePresence>{open && <Details key={open.id} item={open} onClose={() => setOpen(null)} onAdded={added} />}</AnimatePresence>

      {/* cart, then checkout, slide in from the right */}
      <AnimatePresence>{cartOpen && <Cart onClose={() => setCartOpen(false)} onCheckout={() => setCheckout(true)} />}</AnimatePresence>
      <AnimatePresence>
        {checkout && (
          <Checkout
            onClose={() => setCheckout(false)}
            onPlaced={(order) => {
              setPlaced(order);
              setCheckout(false);
              setCartOpen(false);
            }}
          />
        )}
      </AnimatePresence>

      {/* your order, while it's on the way */}
      <AnimatePresence>{latest && !tracking && !placed && <ActiveOrder key={latest.code} order={latest} onOpen={() => setTracking(latest.code)} />}</AnimatePresence>

      {/* live tracking */}
      <AnimatePresence>{tracked && <Tracking key={tracked.code} order={tracked} onClose={() => setTracking(null)} />}</AnimatePresence>

      {/* order placed */}
      <AnimatePresence>
        {placed && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 z-[70] grid place-items-center bg-black/40 px-8 backdrop-blur-[2px]">
            <motion.div initial={{ scale: 0.85, y: 20 }} animate={{ scale: 1, y: 0 }} transition={{ type: "spring", stiffness: 300, damping: 24 }} className="w-full max-w-[320px] rounded-[26px] bg-white p-6 text-center">
              <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.15, type: "spring", stiffness: 400, damping: 15 }} className="mx-auto grid h-16 w-16 place-items-center rounded-full" style={{ background: "linear-gradient(135deg, #5f8d24, #8fd13d)" }}>
                <Check size={30} strokeWidth={3} className="text-white" />
              </motion.span>
              <h2 className="mt-4 text-[20px] font-extrabold text-[#1d2112]">Order placed!</h2>
              <p className="mt-1 text-[13px] text-[#6b6e62]">
                Order <strong className="text-[#1d2112]">{placed.code}</strong> · {money(placed.total)}
              </p>
              <p className="mt-0.5 text-[12px] text-[#8b8e82]">Arriving in about {placed.etaMinutes} min</p>
              <button
                onClick={() => {
                  setTracking(placed.code);
                  setPlaced(null);
                }}
                className="mt-5 w-full rounded-full py-3.5 text-[14px] font-bold text-white"
                style={{ background: "linear-gradient(90deg, #3f5f17, #8fd13d)" }}
              >
                Track my order
              </button>
              <button onClick={() => setPlaced(null)} className="mt-2 w-full py-2 text-[13px] font-bold text-[#8b8e82]">
                Back to menu
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
