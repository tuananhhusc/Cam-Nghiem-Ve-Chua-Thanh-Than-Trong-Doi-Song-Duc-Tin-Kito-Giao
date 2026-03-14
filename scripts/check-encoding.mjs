import fs from "node:fs/promises";
import path from "node:path";

const projectRoot = process.cwd();
const scanRoots = ["app", "components"];
const scanFiles = ["README.md"];

const cp1252Special = new Map([
 [0x80, 0x20ac],
 [0x82, 0x201a],
 [0x83, 0x0192],
 [0x84, 0x201e],
 [0x85, 0x2026],
 [0x86, 0x2020],
 [0x87, 0x2021],
 [0x88, 0x02c6],
 [0x89, 0x2030],
 [0x8a, 0x0160],
 [0x8b, 0x2039],
 [0x8c, 0x0152],
 [0x8e, 0x017d],
 [0x91, 0x2018],
 [0x92, 0x2019],
 [0x93, 0x201c],
 [0x94, 0x201d],
 [0x95, 0x2022],
 [0x96, 0x2013],
 [0x97, 0x2014],
 [0x98, 0x02dc],
 [0x99, 0x2122],
 [0x9a, 0x0161],
 [0x9b, 0x203a],
 [0x9c, 0x0153],
 [0x9e, 0x017e],
 [0x9f, 0x0178]
]);

const c1Bytes = [0x81, 0x8d, 0x8f, 0x90, 0x9d];

const chunkRegex =
 /[\u0000-\u00ff\u20ac\u201a\u0192\u201e\u2026\u2020\u2021\u02c6\u2030\u0160\u2039\u0152\u017d\u2018\u2019\u201c\u201d\u2022\u2013\u2014\u02dc\u2122\u0161\u203a\u0153\u017e\u0178]+/g;

const utf8Decoder = new TextDecoder("utf-8", { fatal: true });

function buildReverseMap() {
 const map = new Map();

 for (let byte = 0x00; byte <= 0xff; byte += 1) {
 let codePoint = byte;
 if (cp1252Special.has(byte)) {
 codePoint = cp1252Special.get(byte);
 }
 map.set(String.fromCodePoint(codePoint), byte);
 }

 for (const byte of c1Bytes) {
 map.set(String.fromCharCode(byte), byte);
 }

 return map;
}

const reverseByteMap = buildReverseMap();

function countToken(text, token) {
 let count = 0;
 let from = 0;
 while (true) {
 const idx = text.indexOf(token, from);
 if (idx === -1) return count;
 count += 1;
 from = idx + token.length;
 }
}

function viScore(text) {
 let good = 0;
 let bad = 0;

 for (const char of text) {
 const code = char.codePointAt(0) ?? 0;

 if (char === "đ" || char === "Đ" || (code >= 0x0102 && code <= 0x1ef9)) {
 good += 1;
 }

 if (
 char === "Ã" ||
 char === "Â" ||
 char === "Ä" ||
 char === "Å" ||
 char === "Æ" ||
 code === 0x81 ||
 code === 0x8d ||
 code === 0x8f ||
 code === 0x90 ||
 code === 0x9d
 ) {
 bad += 1;
 }
 }

 bad += countToken(text, "áº");
 bad += countToken(text, "á»");
 bad += countToken(text, "Ã ");

 return good * 3 - bad * 2;
}

function toOriginalBytes(chunk) {
 const bytes = [];

 for (const char of chunk) {
 if (reverseByteMap.has(char)) {
 bytes.push(reverseByteMap.get(char));
 continue;
 }

 const code = char.codePointAt(0) ?? 0;
 if (code <= 0xff) {
 bytes.push(code);
 continue;
 }

 return null;
 }

 return Uint8Array.from(bytes);
}

function decodeUtf8(bytes) {
 try {
 return utf8Decoder.decode(bytes);
 } catch {
 return null;
 }
}

function repairMixedMojibake(text) {
 return text.replace(chunkRegex, (chunk) => {
 const raw = toOriginalBytes(chunk);
 if (!raw) return chunk;

 const decoded = decodeUtf8(raw);
 if (!decoded || decoded === chunk) return chunk;

 return viScore(decoded) > viScore(chunk) ? decoded : chunk;
 });
}

async function collectFiles(dirPath) {
 const entries = await fs.readdir(dirPath, { withFileTypes: true });
 const files = [];

 for (const entry of entries) {
 const fullPath = path.join(dirPath, entry.name);

 if (entry.isDirectory()) {
 const nested = await collectFiles(fullPath);
 files.push(...nested);
 continue;
 }

 if (entry.isFile()) files.push(fullPath);
 }

 return files;
}

async function buildScanList() {
 const files = [];

 for (const root of scanRoots) {
 const fullRoot = path.join(projectRoot, root);
 try {
 const stat = await fs.stat(fullRoot);
 if (!stat.isDirectory()) continue;
 files.push(...(await collectFiles(fullRoot)));
 } catch {
 // Skip missing roots.
 }
 }

 for (const relativeFile of scanFiles) {
 const fullPath = path.join(projectRoot, relativeFile);
 try {
 const stat = await fs.stat(fullPath);
 if (stat.isFile()) files.push(fullPath);
 } catch {
 // Skip missing file.
 }
 }

 return files;
}

function toRelative(filePath) {
 return path.relative(projectRoot, filePath).split(path.sep).join("/");
}

async function main() {
 const files = await buildScanList();
 const suspicious = [];

 for (const filePath of files) {
 const original = await fs.readFile(filePath, "utf8");
 const repaired = repairMixedMojibake(original);

 if (repaired !== original) {
 suspicious.push(toRelative(filePath));
 }
 }

 if (suspicious.length > 0) {
 console.error("Encoding check failed. Potential mojibake found in:");
 for (const file of suspicious) {
 console.error(`- ${file}`);
 }
 process.exit(1);
 }

 console.log("Encoding check passed.");
}

main().catch((error) => {
 console.error("Encoding check failed with runtime error:");
 console.error(error);
 process.exit(1);
});
