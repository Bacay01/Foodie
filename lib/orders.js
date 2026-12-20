"use client";

// Orders are kept in the browser (localStorage). There's no server: the tracking page
// moves each order forward on a timer, so it looks live.
import { useSyncExternalStore } from "react";

const KEY = "foodie.orders.v1";
const EMPTY = [];
const listeners = new Set();
let orders = null;

function read() {
  if (orders) return orders;
  try {
    orders = JSON.parse(localStorage.getItem(KEY)) || [];
  } catch {
    orders = [];
  }
  return orders;
}

function write(next) {
  orders = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {}
  listeners.forEach((l) => l());
}

const subscribe = (l) => (listeners.add(l), () => listeners.delete(l));

// FD- plus 6 letters/numbers that are easy to read out (no 0/O or 1/I)
function newCode() {
  const abc = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let s = "FD-";
  for (let i = 0; i < 6; i++) s += abc[Math.floor(Math.random() * abc.length)];
  return s;
}

export function placeOrder(details) {
  const order = { ...details, code: newCode(), placedAt: Date.now(), cancelled: false };
  write([order, ...read()]);
  return order;
}

export function cancelOrder(code) {
  write(read().map((o) => (o.code === code ? { ...o, cancelled: true } : o)));
}

export function useOrders() {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}
