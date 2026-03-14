"use client";

import { useEffect, useState } from "react";

export function ScrollToTop() {
 const [visible, setVisible] = useState(false);

 useEffect(() => {
 const onScroll = () => setVisible(window.scrollY > 800);
 onScroll();
 window.addEventListener("scroll", onScroll, { passive: true });
 return () => window.removeEventListener("scroll", onScroll);
 }, []);

 if (!visible) return null;

 return (
 <button
 type="button"
 className="fixed bottom-5 right-5 z-40 rounded-2xl border border-slate-200/70 bg-white/80 px-4 py-3 text-sm text-slate-800 shadow-lg backdrop-blur transition hover:shadow-xl hover:-translate-y-0.5"
 onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
 aria-label="Cuộn lên đầu trang"
 >
 <span className="heading-serif font-semibold text-burgundy">↑</span>{" "}
 Lên đầu
 </button>
 );
}

