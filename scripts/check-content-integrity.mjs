import fs from "node:fs/promises";
import path from "node:path";

const projectRoot = process.cwd();
const navItemsPath = path.join(projectRoot, "components", "Layout", "navItems.ts");
const sectionsDir = path.join(projectRoot, "components", "Sections");
const referencesPath = path.join(projectRoot, "components", "Sections", "References.tsx");

const sectionIdPattern = /<section\s+id="([^"]+)"/g;
const navIdPattern = /\bid:\s*"([^"]+)"/g;
const referenceIdPattern = /\bid:\s*(\d+)\s*,/g;
const citationPattern = /([.!?;:)"'\u2019\]])(\d{1,3})(?=(\s|[.,;:!?)]|$))/g;

function findDuplicates(values) {
  const seen = new Set();
  const duplicates = new Set();

  for (const value of values) {
    if (seen.has(value)) {
      duplicates.add(value);
    } else {
      seen.add(value);
    }
  }

  return [...duplicates];
}

function lineFromIndex(text, index) {
  return text.slice(0, index).split(/\r?\n/).length;
}

function isValidCitationCandidate(text, index, punctuation) {
  if ((punctuation === "." || punctuation === ",") && index > 0) {
    const previousChar = text[index - 1];
    if (/\d/.test(previousChar)) return false;
  }

  return true;
}

async function getSectionFiles() {
  const entries = await fs.readdir(sectionsDir, { withFileTypes: true });
  return entries
    .filter((entry) => entry.isFile() && entry.name.endsWith(".tsx"))
    .map((entry) => path.join(sectionsDir, entry.name));
}

function rel(filePath) {
  return path.relative(projectRoot, filePath).split(path.sep).join("/");
}

async function main() {
  const [navSource, referencesSource, sectionFiles] = await Promise.all([
    fs.readFile(navItemsPath, "utf8"),
    fs.readFile(referencesPath, "utf8"),
    getSectionFiles()
  ]);

  const navIds = [...navSource.matchAll(navIdPattern)].map((match) => match[1]);
  const referenceIds = [...referencesSource.matchAll(referenceIdPattern)].map((match) =>
    Number.parseInt(match[1], 10)
  );

  const duplicateNavIds = findDuplicates(navIds);
  const duplicateReferenceIds = findDuplicates(referenceIds);
  const referenceIdSet = new Set(referenceIds);

  const sectionIds = [];
  const unresolvedCitations = [];

  for (const filePath of sectionFiles) {
    const source = await fs.readFile(filePath, "utf8");

    for (const match of source.matchAll(sectionIdPattern)) {
      sectionIds.push(match[1]);
    }

    if (path.basename(filePath) === "References.tsx") continue;

    citationPattern.lastIndex = 0;
    let match = null;

    while ((match = citationPattern.exec(source)) !== null) {
      const punctuation = match[1];
      const citationText = match[2];
      const citationId = Number.parseInt(citationText, 10);
      const matchIndex = match.index;

      if (!isValidCitationCandidate(source, matchIndex, punctuation)) continue;
      if (referenceIdSet.has(citationId)) continue;

      unresolvedCitations.push({
        file: rel(filePath),
        line: lineFromIndex(source, matchIndex),
        citationId
      });
    }
  }

  const duplicateSectionIds = findDuplicates(sectionIds);
  const sectionIdSet = new Set(sectionIds);
  const navIdSet = new Set(navIds);

  const missingSectionIds = navIds.filter((id) => !sectionIdSet.has(id));
  const orphanSectionIds = sectionIds.filter((id) => !navIdSet.has(id));

  const hasErrors =
    duplicateNavIds.length > 0 ||
    duplicateSectionIds.length > 0 ||
    duplicateReferenceIds.length > 0 ||
    missingSectionIds.length > 0 ||
    orphanSectionIds.length > 0 ||
    unresolvedCitations.length > 0;

  if (!hasErrors) {
    console.log("Content integrity check passed.");
    return;
  }

  console.error("Content integrity check failed.");

  if (duplicateNavIds.length > 0) {
    console.error("- Duplicate TOC IDs in navItems:", duplicateNavIds.join(", "));
  }

  if (duplicateSectionIds.length > 0) {
    console.error("- Duplicate section IDs:", duplicateSectionIds.join(", "));
  }

  if (duplicateReferenceIds.length > 0) {
    console.error(
      "- Duplicate reference IDs in References:",
      duplicateReferenceIds.join(", ")
    );
  }

  if (missingSectionIds.length > 0) {
    console.error("- TOC IDs missing matching section:", missingSectionIds.join(", "));
  }

  if (orphanSectionIds.length > 0) {
    console.error("- Section IDs missing matching TOC item:", orphanSectionIds.join(", "));
  }

  if (unresolvedCitations.length > 0) {
    console.error("- Citation markers without matching ref IDs:");
    unresolvedCitations.slice(0, 30).forEach((item) => {
      console.error(`  - [${item.citationId}] at ${item.file}:${item.line}`);
    });
    if (unresolvedCitations.length > 30) {
      console.error(`  - ... and ${unresolvedCitations.length - 30} more unresolved citations.`);
    }
  }

  process.exit(1);
}

main().catch((error) => {
  console.error("Content integrity check failed with runtime error:");
  console.error(error);
  process.exit(1);
});
