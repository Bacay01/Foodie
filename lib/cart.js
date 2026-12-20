"use client";

// The cart lives in the browser (localStorage), so it survives a refresh. No server needed.
import { useSyncExternalStore } from "react";

const KEY = "foodie.cart.v1";
const EMPTY = [];
const listeners = new Set();
let items = null;

function read() {
  if (items) return items;
  try {
    items = JSON.parse(localStorage.getItem(KEY)) || [];
  } catch {
    items = [];
  }
  return items;
}

function write(next) {
  items = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {}
  listeners.forEach((l) => l());
}

function subscribe(l) {
  listeners.add(l);
  return () => listeners.delete(l);
}

// the same dish with the same size and extras stacks into one line
const lineKey = (id, size, extras) => [id, size, ...[...extras].sort()].join("|");

export function addToCart({ id, name, pic, size = "Regular", extras = [], unit, qty = 1 }) {
  const key = lineKey(id, size, extras);
  const list = read();
  const found = list.find((i) => i.key === key);
  write(found ? list.map((i) => (i.key === key ? { ...i, qty: i.qty + qty } : i)) : [...list, { key, id, name, pic, size, extras, unit, qty }]);
}

export function setQty(key, qty) {
  write(qty <= 0 ? read().filter((i) => i.key !== key) : read().map((i) => (i.key === key ? { ...i, qty } : i)));
}

export function clearCart() {
  write([]);
}

// ---- promo code (one at a time), kept in the browser too ----
const PROMO_KEY = "foodie.promo.v1";
let promo = null;

function readPromo() {
  if (promo !== null) return promo;
  try {
    promo = localStorage.getItem(PROMO_KEY) || "";
  } catch {
    promo = "";
  }
  return promo;
}

export function setPromo(code) {
  promo = code;
  try {
    localStorage.setItem(PROMO_KEY, code);
  } catch {}
  listeners.forEach((l) => l());
}

export const DELIVERY_FEE = 2.5;
export const FREE_OVER = 30; // free delivery when the food costs this much or more
export const PROMOS = {
  FOODIE30: { label: "30% off your order", off: 0.3 },
  FREESHIP: { label: "Free delivery", freeShip: true },
};

export function useCart() {
  const list = useSyncExternalStore(subscribe, read, () => EMPTY);
  const code = useSyncExternalStore(subscribe, readPromo, () => "");
  const count = list.reduce((n, i) => n + i.qty, 0);
  const subtotal = list.reduce((n, i) => n + i.unit * i.qty, 0);
  const deal = PROMOS[code];
  const discount = deal?.off ? Math.round(subtotal * deal.off * 100) / 100 : 0;
  const freeShip = deal?.freeShip || subtotal >= FREE_OVER;
  const delivery = count === 0 || freeShip ? 0 : DELIVERY_FEE;
  const total = Math.max(0, subtotal - discount + delivery);
  return { items: list, count, subtotal, promo: code, deal, discount, delivery, freeShip, total };
}
