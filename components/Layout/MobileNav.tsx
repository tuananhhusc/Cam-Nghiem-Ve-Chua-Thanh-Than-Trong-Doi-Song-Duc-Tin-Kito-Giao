"use client";

import { useEffect, useState } from "react";
import { navItems } from "./navItems";

export function MobileNav() {
 const [open, setOpen] = useState(false);

 useEffect(() => {
 if (!open) return;

 const originalOverflow = document.body.style.overflow;
 const originalPaddingRight = document.body.style.paddingRight;
 const scrollbarWidth =
 window.innerWidth - document.documentElement.clientWidth;

 document.body.style.overflow = "hidden";
 if (scrollbarWidth > 0) {
 document.body.style.paddingRight = `${scrollbarWidth}px`;
 }

 return () => {
 document.body.style.overflow = originalOverflow;
 document.body.style.paddingRight = originalPaddingRight;
 };
 }, [open]);

 useEffect(() => {
 if (!open) return;
 const onKeyDown = (e: KeyboardEvent) => {
 if (e.key === "Escape") setOpen(false);
 };
 window.addEventListener("keydown", onKeyDown);
 return () => window.removeEventListener("keydown", onKeyDown);
 }, [open]);

 return (
 <div className="lg:hidden sticky top-0 z-50 border-b border-burgundy/15 bg-ivory/95 backdrop-blur">
 <div className="w-full px-4 py-3 sm:px-6 flex items-center justify-between gap-3">
 <div className="min-w-0">
 <p className="text-[0.67rem] uppercase tracking-[0.16em] text-midnight/80 font-sans">
 Mục Lục Học Thuật
 </p>
 <p className="heading-serif truncate text-base font-semibold text-burgundy">
 Cảm nghiệm Chúa Thánh Thần
 </p>
 </div>

 <button
 type="button"
 className="inline-flex items-center gap-2 rounded-xl border border-midnight/20 bg-white/85 px-3 py-2 text-sm text-midnight shadow-sm transition hover:border-gold/50 hover:text-burgundy hover:shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy/40 focus-visible:ring-offset-2 focus-visible:ring-offset-cream md:px-4"
 onClick={() => setOpen(true)}
 aria-haspopup="dialog"
 aria-expanded={open}
 aria-controls="mobile-nav-dialog"
 >
 <span className="gold-text" aria-hidden="true">
 ☰
 </span>
 Mục lục
 </button>
 </div>

 {open ? (
 <div
 className="fixed inset-0 z-50"
 role="dialog"
 aria-modal="true"
 id="mobile-nav-dialog"
 >
 <div
 className="absolute inset-0 bg-slate-900/40"
 onClick={() => setOpen(false)}
 />
 <div className="absolute right-0 top-0 h-full w-[90vw] max-w-md border-l border-burgundy/15 bg-cream shadow-2xl">
 <div className="p-4 border-b border-burgundy/15 flex items-center justify-between">
 <p className="heading-serif text-lg font-semibold text-midnight">
 Mục lục chuyên khảo
 </p>
 <button
 type="button"
 className="rounded-lg px-2 py-1 text-sm text-midnight/80 transition hover:text-burgundy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy/40 focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
 onClick={() => setOpen(false)}
 >
 Đóng
 </button>
 </div>
 <nav className="p-4">
 <ul className="space-y-2">
 {navItems.map((item) => (
 <li key={item.id}>
 <a
 href={`#${item.id}`}
 className="block rounded-xl border border-midnight/15 bg-white/85 px-3 py-3 text-slate-800 transition hover:border-gold/50 hover:bg-white hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy/40 focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
 onClick={() => setOpen(false)}
 >
 <div className="flex items-start gap-2.5">
 <span className="mt-0.5 inline-flex min-w-[1.9rem] items-center justify-center rounded-full border border-midnight/25 bg-midnight/10 px-2 py-0.5 text-[0.66rem] font-semibold tracking-wide text-midnight font-sans">
 {item.code}
 </span>
 <span className="min-w-0">
 <span className="heading-serif block text-[0.96rem] font-semibold text-midnight leading-snug">
 {item.label}
 </span>
 {item.summary ? (
 <span className="mt-0.5 block text-[0.73rem] leading-relaxed text-slate-600">
 {item.summary}
 </span>
 ) : null}
 </span>
 </div>
 </a>
 </li>
 ))}
 </ul>
 </nav>
 </div>
 </div>
 ) : null}
 </div>
 );
}
