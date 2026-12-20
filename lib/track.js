// How an order moves along. Demo speed: the whole thing takes about 2 minutes, so you can watch it all.
export const STEPS = [
  { key: "placed", label: "Order placed", hint: "We've sent your order to the restaurant", at: 0 },
  { key: "confirmed", label: "Confirmed", hint: "The restaurant accepted your order", at: 8 },
  { key: "preparing", label: "Preparing your food", hint: "The kitchen is cooking your meal", at: 18 },
  { key: "picked", label: "Rider picked up", hint: "Daniel has your food", at: 45 },
  { key: "on_the_way", label: "On the way", hint: "Your rider is heading to you", at: 50 },
  { key: "delivered", label: "Delivered", hint: "Enjoy your meal!", at: 115 },
];
const RIDE_START = 50; // seconds after placing
const RIDE_END = 115;

export function trackState(order, now) {
  const t = (now - order.placedAt) / 1000;
  let index = 0;
  STEPS.forEach((s, i) => {
    if (t >= s.at) index = i;
  });
  const delivered = STEPS[index].key === "delivered";
  // where the rider is between the restaurant (0) and your door (1)
  const ride = Math.min(1, Math.max(0, (t - RIDE_START) / (RIDE_END - RIDE_START)));
  // the minutes shown count down from the real ETA, at demo speed
  const left = delivered ? 0 : Math.max(1, Math.ceil(order.etaMinutes * (1 - t / RIDE_END)));
  return { index, step: STEPS[index], delivered, ride, minsLeft: left, kmLeft: Math.max(0.1, order.address.km * (1 - ride)) };
}

export const stepTime = (order, i) => new Date(order.placedAt + STEPS[i].at * 1000).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
