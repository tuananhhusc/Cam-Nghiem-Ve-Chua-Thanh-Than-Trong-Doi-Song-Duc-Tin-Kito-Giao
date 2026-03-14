"use client";

import { useEffect } from "react";

const citationPattern = /([.!?;:)"'’\]])(\d{1,3})(?=(\s|[.,;:!?)]|$))/g;
const skipSelector =
 "a,button,code,pre,script,style,h1,h2,h3,h4,h5,h6,figcaption,table,thead,tbody,tr,th,td";

function getReferenceIds() {
 const ids = new Set<number>();

 document.querySelectorAll<HTMLElement>('[id^="ref-"]').forEach((el) => {
 const value = Number.parseInt(el.id.replace("ref-", ""), 10);
 if (Number.isInteger(value) && value > 0) ids.add(value);
 });

 return ids;
}

function isValidCitationCandidate(
 text: string,
 index: number,
 punctuation: string,
 citationId: number,
 referenceIds: Set<number>
) {
 if (!referenceIds.has(citationId)) return false;

 // Ignore numeric groupings like 1.234 or 2,4 that are not citation markers.
 if ((punctuation === "." || punctuation === ",") && index > 0) {
 const previousChar = text[index - 1];
 if (/\d/.test(previousChar)) return false;
 }

 return true;
}

function buildCitationNode(index: string) {
 const sup = document.createElement("sup");
 sup.className = "citation-marker";

 const link = document.createElement("a");
 link.href = `#ref-${index}`;
 link.textContent = `[${index}]`;
 link.setAttribute("aria-label", `Xem nguồn tham chiếu số ${index}`);

 sup.append(link);
 return sup;
}

function canDecorateText(text: string, referenceIds: Set<number>) {
 citationPattern.lastIndex = 0;

 let match: RegExpExecArray | null;
 while ((match = citationPattern.exec(text)) !== null) {
 const punctuation = match[1];
 const citationId = Number.parseInt(match[2], 10);
 const start = match.index;

 if (
 isValidCitationCandidate(
 text,
 start,
 punctuation,
 citationId,
 referenceIds
 )
 ) {
 return true;
 }
 }

 return false;
}

function decorateTextNode(textNode: Text, referenceIds: Set<number>) {
 const text = textNode.nodeValue ?? "";
 citationPattern.lastIndex = 0;

 let match: RegExpExecArray | null;
 let lastIndex = 0;
 let changed = false;
 const fragment = document.createDocumentFragment();

 while ((match = citationPattern.exec(text)) !== null) {
 const [fullMatch, punctuation, citeIndex] = match;
 const start = match.index;
 const citationId = Number.parseInt(citeIndex, 10);

 if (
 !isValidCitationCandidate(
 text,
 start,
 punctuation,
 citationId,
 referenceIds
 )
 ) {
 continue;
 }

 fragment.append(text.slice(lastIndex, start));
 fragment.append(punctuation);
 fragment.append(buildCitationNode(citeIndex));

 lastIndex = start + fullMatch.length;
 changed = true;
 }

 if (!changed) return;

 fragment.append(text.slice(lastIndex));
 textNode.parentNode?.replaceChild(fragment, textNode);
}

export function CitationEnhancer() {
 useEffect(() => {
 const referenceIds = getReferenceIds();
 if (referenceIds.size === 0) return;

 const roots = document.querySelectorAll<HTMLElement>(".prose-body");

 roots.forEach((root) => {
 if (root.dataset.citationsEnhanced === "true") return;

 const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
 acceptNode(node) {
 const text = node.nodeValue ?? "";
 if (!text.trim()) return NodeFilter.FILTER_REJECT;

 const parent = node.parentElement;
 if (!parent) return NodeFilter.FILTER_REJECT;
 if (parent.closest(skipSelector)) return NodeFilter.FILTER_REJECT;

 if (!canDecorateText(text, referenceIds)) {
 return NodeFilter.FILTER_REJECT;
 }

 return NodeFilter.FILTER_ACCEPT;
 }
 });

 const textNodes: Text[] = [];
 while (walker.nextNode()) {
 textNodes.push(walker.currentNode as Text);
 }

 textNodes.forEach((node) => decorateTextNode(node, referenceIds));
 root.dataset.citationsEnhanced = "true";
 });
 }, []);

 return null;
}
