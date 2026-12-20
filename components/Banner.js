import Rider from "@/components/Rider";

// "Fast & Free Delivery" promo: a little city scene drawn in code, with our rider on the road.
function City() {
  return (
    <svg viewBox="0 0 200 150" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
      {/* soft sky shapes */}
      <circle cx="40" cy="30" r="46" fill="#fbe6c4" opacity=".55" />
      {/* buildings */}
      <rect x="6" y="38" width="34" height="80" rx="2" fill="#f3a75a" />
      <rect x="44" y="20" width="30" height="98" rx="2" fill="#f7c27d" />
      <rect x="118" y="30" width="34" height="88" rx="2" fill="#f19a4c" />
      <rect x="150" y="52" width="40" height="66" rx="2" fill="#f7c27d" />
      <g fill="#fff4e1" opacity=".85">
        {[46, 60, 74, 88].map((y) => (
          <g key={y}>
            <rect x="12" y={y} width="7" height="7" rx="1" />
            <rect x="26" y={y} width="7" height="7" rx="1" />
          </g>
        ))}
        {[28, 42, 56, 70, 84].map((y) => (
          <g key={y}>
            <rect x="50" y={y} width="7" height="7" rx="1" />
            <rect x="62" y={y} width="7" height="7" rx="1" />
          </g>
        ))}
        {[40, 54, 68, 82].map((y) => (
          <g key={y}>
            <rect x="124" y={y} width="8" height="7" rx="1" />
            <rect x="138" y={y} width="8" height="7" rx="1" />
          </g>
        ))}
        {[60, 74, 88].map((y) => (
          <g key={y}>
            <rect x="157" y={y} width="8" height="7" rx="1" />
            <rect x="173" y={y} width="8" height="7" rx="1" />
          </g>
        ))}
      </g>
      {/* trees */}
      {[
        [26, 96, 16],
        [96, 84, 20],
        [176, 98, 15],
      ].map(([x, y, r]) => (
        <g key={x}>
          <rect x={x - 2} y={y} width="4" height="24" fill="#7a4a24" />
          <circle cx={x} cy={y - 4} r={r} fill="#4f8a22" />
          <circle cx={x - r * 0.35} cy={y - r * 0.55} r={r * 0.55} fill="#6aa82f" />
        </g>
      ))}
      {/* road */}
      <rect x="0" y="116" width="200" height="34" fill="#5d6a5a" />
      <rect x="0" y="114" width="200" height="4" fill="#cfd6c3" />
      <g fill="#e9eddf">
        {[8, 48, 88, 128, 168].map((x) => (
          <rect key={x} x={x} y="132" width="22" height="3" rx="1.5" />
        ))}
      </g>
    </svg>
  );
}

export default function Banner() {
  return (
    <div className="relative h-[148px] overflow-hidden rounded-[22px] shadow-[0_14px_30px_-18px_rgba(40,60,15,0.6)]" style={{ background: "linear-gradient(120deg, #5a8c22 0%, #79b232 55%, #93cf45 100%)" }}>
      {/* city on the left half */}
      <div className="absolute inset-y-0 left-0 w-[52%] overflow-hidden">
        <City />
        <Rider bare className="absolute bottom-[4px] left-[18%] w-[62%]" />
      </div>
      {/* bright shapes behind the words */}
      <div className="absolute -right-10 -top-12 h-40 w-40 rounded-full bg-white/10" />
      <div className="absolute -bottom-16 right-16 h-36 w-36 rounded-full bg-white/10" />

      {/* the words */}
      <div className="absolute inset-y-0 right-[3%] flex w-[50%] -rotate-[5deg] flex-col items-center justify-center text-center">
        <p className="-skew-x-6 text-[25px] font-extrabold italic leading-none tracking-[-0.02em] text-white [text-shadow:0_2px_0_rgba(40,70,10,0.35)]">FAST &amp; FREE</p>
        <p className="mt-0.5 -skew-x-6 text-[30px] font-extrabold italic leading-none tracking-[-0.02em] text-[#ff5a1f] [paint-order:stroke_fill] [-webkit-text-stroke:4px_#fff]">DELIVERY!</p>
        <p className="mt-1.5 text-[9.5px] font-bold text-white">On all orders this week!</p>
        <button type="button" className="mt-2 rounded-[6px] bg-[#ff6a2b] px-3.5 py-[5px] text-[9.5px] font-extrabold tracking-[0.04em] text-white shadow-[0_3px_0_#c94512]">
          ORDER NOW
        </button>
      </div>
    </div>
  );
}
