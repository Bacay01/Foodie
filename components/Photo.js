"use client";

import { useState } from "react";

// A real photo from /public/photos. Until the file is there, the fallback shows instead.
export default function Photo({ src, alt = "", className = "", fallback = null }) {
  const [ok, setOk] = useState(true);
  if (!ok) return fallback;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} className={className} onError={() => setOk(false)} draggable={false} />;
}
