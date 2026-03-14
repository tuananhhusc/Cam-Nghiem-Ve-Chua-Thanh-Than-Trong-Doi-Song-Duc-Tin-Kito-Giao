import React from "react";

export function ScriptureQuote({
 quote,
 reference
}: {
 quote: string;
 reference?: string;
}) {
 return (
 <figure className="card-surface gold-bg-soft rounded-2xl border-l-4 p-5 md:p-6 gold-border">
 <div className="flex items-start gap-3">
 <div className="heading-serif text-3xl leading-none gold-text select-none">
 “
 </div>
 <blockquote className="min-w-0">
 <p className="italic text-slate-800 leading-relaxed">{quote}</p>
 {reference ? (
 <figcaption className="mt-3 text-sm text-slate-700">
 <span className="heading-serif font-semibold text-midnight">
 {reference}
 </span>
 </figcaption>
 ) : null}
 </blockquote>
 </div>
 </figure>
 );
}

