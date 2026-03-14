import React from "react";

export function SectionHeading({
 eyebrow,
 title,
 subtitle
}: {
 eyebrow?: string;
 title: string;
 subtitle?: string;
}) {
 return (
 <header className="mb-7">
 {eyebrow ? (
 <p className="text-xs uppercase tracking-[0.16em] text-midnight/70 font-sans">
 {eyebrow}
 </p>
 ) : null}
 <h2 className="section-title">{title}</h2>
 {subtitle ? <p className="section-subtitle">{subtitle}</p> : null}
 </header>
 );
}

