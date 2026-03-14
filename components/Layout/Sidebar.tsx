"use client";

import { useEffect, useMemo, useState } from "react";
import { navItems } from "./navItems";

function useActiveSection(ids: string[]) {
 const [activeId, setActiveId] = useState<string>(ids[0] ?? "");

 useEffect(() => {
 const sections = ids
 .map((id) => document.getElementById(id))
 .filter((el): el is HTMLElement => Boolean(el));

 if (!sections.length) return;

 const observer = new IntersectionObserver(
 (entries) => {
 const visible = entries
 .filter((e) => e.isIntersecting)
 .sort(
 (a, b) =>
 (a.boundingClientRect.top ?? 0) - (b.boundingClientRect.top ?? 0)
 );

 if (visible[0]?.target?.id) setActiveId(visible[0].target.id);
 },
 {
 root: null,
 rootMargin: "-18% 0px -64% 0px",
 threshold: [0, 0.1, 0.2, 0.4, 0.6]
 }
 );

 for (const el of sections) observer.observe(el);
 return () => observer.disconnect();
 }, [ids]);

 return activeId;
}

export function Sidebar() {
 const ids = useMemo(() => navItems.map((x) => x.id), []);
 const activeId = useActiveSection(ids);

 return (
 <aside className="hidden lg:block lg:sticky lg:top-4 lg:h-[calc(100vh-2rem)] lg:self-start">
 <div className="card-surface flex h-full flex-col rounded-2xl border-burgundy/15 bg-[color:var(--color-ivory)] p-5">
 <div className="mb-4">
 <p className="text-[0.7rem] uppercase tracking-[0.18em] text-midnight/85 font-sans">
 Mục Lục Học Thuật
 </p>
 <h2 className="heading-serif mt-1 text-lg font-semibold text-midnight leading-snug">
 Cảm nghiệm Chúa Thánh Thần
 </h2>
 <div className="mt-3 h-px w-full bg-gradient-to-r from-burgundy/35 via-gold/35 to-midnight/25" />
 </div>

 <nav
 aria-label="Mục lục nội dung chuyên khảo"
 className="toc-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain pr-1"
 >
 <ul className="space-y-2 pb-2">
 {navItems.map((item) => {
 const isActive = item.id === activeId;
 return (
 <li key={item.id}>
 <a
 href={`#${item.id}`}
 aria-current={isActive ? "location" : undefined}
 className={`group block rounded-xl border px-3 py-2.5 transition ${
 isActive
 ? "border-burgundy/50 bg-burgundy/5 shadow-md ring-1 ring-gold/30"
 : "border-midnight/10 bg-white/65 hover:border-gold/45 hover:bg-white"
 } focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy/40 focus-visible:ring-offset-2 focus-visible:ring-offset-cream`}
 >
 <div className="flex items-start gap-2.5">
 <span
 className={`mt-0.5 inline-flex min-w-[2rem] items-center justify-center rounded-full border px-2 py-0.5 text-[0.68rem] font-semibold tracking-wide font-sans ${
 isActive
 ? "border-burgundy/70 bg-burgundy text-ivory"
 : "border-midnight/25 bg-midnight/10 text-midnight"
 }`}
 >
 {item.code}
 </span>
 <span className="min-w-0">
 <span
 className={`heading-serif block text-[0.95rem] leading-snug font-semibold ${
 isActive ? "text-burgundy" : "text-slate-800"
 }`}
 >
 {item.label}
 </span>
 {item.summary ? (
 <span className="mt-0.5 block text-[0.75rem] leading-relaxed text-slate-700">
 {item.summary}
 </span>
 ) : null}
 </span>
 </div>
 </a>
 </li>
 );
 })}
 </ul>
 </nav>

 <div className="mt-5 rounded-xl border border-midnight/15 bg-white/90 p-3">
 <p className="text-xs leading-relaxed text-midnight/80">
 Cấu trúc mục lục đã được mở rộng theo logic nghiên cứu để thuận tiện tra
 cứu từng luận điểm và đối chiếu nguồn.
 </p>
 </div>
 </div>
 </aside>
 );
}
