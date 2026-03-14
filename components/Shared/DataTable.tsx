import React from "react";

export type DataTableColumn<T extends Record<string, React.ReactNode>> = {
 key: keyof T;
 label: string;
 className?: string;
 variant?: "text" | "citation";
};

function renderCell(
 value: React.ReactNode,
 column: DataTableColumn<Record<string, React.ReactNode>>
) {
 if (column.variant === "citation") {
 const raw =
 typeof value === "string" || typeof value === "number"
 ? String(value).trim()
 : null;
 if (raw) {
 return (
 <a href={`#ref-${raw}`} className="citation-chip">
 [{raw}]
 </a>
 );
 }
 }
 return value ?? null;
}

export function DataTable<T extends Record<string, React.ReactNode>>({
 caption,
 columns,
 rows,
 mobileCardTitleKey
}: {
 caption?: string;
 columns: DataTableColumn<T>[];
 rows: T[];
 mobileCardTitleKey: keyof T;
}) {
 return (
 <div className="mt-6">
 {/* Desktop table */}
 <div className="hidden md:block overflow-hidden rounded-2xl border border-slate-200/70 bg-white/80 shadow-sm">
 <table className="w-full text-left text-sm leading-relaxed">
 {caption ? (
 <caption className="px-4 py-3 text-[0.78rem] font-medium text-slate-700 bg-slate-50/80 border-b border-slate-200/70">
 {caption}
 </caption>
 ) : null}
 <thead className="bg-midnight text-white">
 <tr>
 {columns.map((c) => (
 <th
 key={String(c.key)}
 scope="col"
 className={`px-4 py-3 text-[0.72rem] font-semibold uppercase tracking-[0.08em] font-sans ${
 c.className ?? ""
 }`}
 >
 {c.label}
 </th>
 ))}
 </tr>
 </thead>
 <tbody className="divide-y divide-slate-200/70">
 {rows.map((row, idx) => (
 <tr key={idx} className="align-top even:bg-slate-50/40">
 {columns.map((c) => (
 <td
 key={String(c.key)}
 className={`px-4 py-3 text-[0.96rem] text-slate-800 ${
 c.className ?? ""
 }`}
 >
 {renderCell(
 row[c.key],
 c as DataTableColumn<Record<string, React.ReactNode>>
 )}
 </td>
 ))}
 </tr>
 ))}
 </tbody>
 </table>
 </div>

 {/* Mobile cards */}
 <div className="md:hidden space-y-3">
 {caption ? (
 <p className="text-xs text-slate-700 leading-relaxed">{caption}</p>
 ) : null}
 {rows.map((row, idx) => (
 <div
 key={idx}
 className="card-surface rounded-2xl border border-slate-200/70 bg-white/80 p-4"
 >
 <p className="heading-serif text-base font-semibold text-midnight">
 {row[mobileCardTitleKey] ?? null}
 </p>
 <div className="mt-3 space-y-2">
 {columns
 .filter((c) => c.key !== mobileCardTitleKey)
 .map((c) => (
 <div key={String(c.key)} className="text-sm">
 <p className="text-xs font-semibold uppercase tracking-[0.08em] font-sans text-slate-600">
 {c.label}
 </p>
 <div className="text-slate-800 leading-relaxed mt-0.5">
 {renderCell(
 row[c.key],
 c as DataTableColumn<Record<string, React.ReactNode>>
 )}
 </div>
 </div>
 ))}
 </div>
 </div>
 ))}
 </div>
 </div>
 );
}

