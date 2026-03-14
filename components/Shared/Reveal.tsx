"use client";

import React, { useEffect, useRef, useState } from "react";

export function Reveal({
 children,
 className
}: {
 children: React.ReactNode;
 className?: string;
}) {
 const ref = useRef<HTMLDivElement | null>(null);
 const [shown, setShown] = useState(false);

 useEffect(() => {
 const el = ref.current;
 if (!el) return;

 const observer = new IntersectionObserver(
 (entries) => {
 if (entries.some((e) => e.isIntersecting)) setShown(true);
 },
 { root: null, rootMargin: "0px 0px -15% 0px", threshold: 0.08 }
 );
 observer.observe(el);
 return () => observer.disconnect();
 }, []);

 return (
 <div
 ref={ref}
 className={`${className ?? ""} ${shown ? "fade-in-up" : "opacity-0"}`}
 >
 {children}
 </div>
 );
}

