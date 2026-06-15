import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const sourceUrl = process.env.STORY_SOURCE
  ? pathToFileURL(resolve(process.env.STORY_SOURCE))
  : new URL("../src/App.jsx", import.meta.url);
const source = readFileSync(sourceUrl, "utf8");
const failures = [];

function requireSource(description, pattern) {
  if (!pattern.test(source)) {
    failures.push(description);
  }
}

function getBlock(name) {
  const start = source.indexOf(`const ${name} =`);
  if (start === -1) {
    failures.push(`Missing ${name} block.`);
    return "";
  }

  const blockStart = source.indexOf(name === "HINTS" ? "[" : "{", start);
  const open = source[blockStart];
  const close = open === "[" ? "]" : "}";
  let depth = 0;
  for (let index = blockStart; index < source.length; index += 1) {
    const char = source[index];
    if (char === open) depth += 1;
    if (char === close) depth -= 1;
    if (depth === 0) {
      return source.slice(blockStart, index + 1);
    }
  }

  failures.push(`Could not parse ${name} block.`);
  return "";
}

const suspectsBlock = getBlock("SUSPECTS");
const hintsBlock = getBlock("HINTS");
const responsesBlock = getBlock("PRESENT_RESPONSES");

requireSource(
  "EvidencePanel must render a recent route/timeline clue digest.",
  /<ClueTracePanel\s+cards=\{priorityCards\}\s*\/>/,
);
requireSource("ClueTracePanel component must exist.", /function ClueTracePanel\(\{ cards \}\)/);
requireSource("Recent clue trace styling must exist.", /\.recent-clue-trace\b/);
requireSource(
  "Decision unlock should mark E23 and E24 as the newly opened clues.",
  /recentEvidenceIds:\s*shouldUnlockDecision\s*\?\s*DECISION_EVIDENCE\s*:\s*\[\]/,
);
requireSource(
  "Post-unlock guidance must tell players which newly opened clues to inspect.",
  /결정 증거 E23, E24가 열렸습니다\. 수첩 맨 위의 새 타임라인을 확인하세요\./,
);

if (/\b(E\d{2}|ST-(?:park|oh|han|seo))\b/i.test(hintsBlock)) {
  failures.push("Pre-unlock hints must not name exact clue IDs or statement cards.");
}

const alibiCount = (suspectsBlock.match(/alibi:\s*\{/g) || []).length;
if (alibiCount !== 4) {
  failures.push(`Every suspect needs a structured timed alibi; found ${alibiCount}.`);
}

const conflictCount = (suspectsBlock.match(/conflicts:\s*\[/g) || []).length;
if (conflictCount !== 4) {
  failures.push(`Every suspect needs conflict relationships; found ${conflictCount}.`);
}

requireSource("Suspect profiles must render timed alibis.", /suspect\.alibi\.time/);
requireSource("Briefing/profile must render relationship web entries.", /relationship-web/);

const reactionCount = (responsesBlock.match(/\bE\d{2}:/g) || []).length;
if (reactionCount < 24) {
  failures.push(`Evidence presentation reactions are still sparse; expected at least 24, found ${reactionCount}.`);
}

requireSource(
  "Fallback evidence presentation should be story-aware, not a bland no-comment line.",
  /function getPresentationResponse\(suspectId, evidenceId\)/,
);

if (failures.length > 0) {
  console.error("Story enrichment contract failed:");
  for (const failure of failures) {
    console.error(`- ${failure}`);
  }
  process.exit(1);
}

console.log("Story enrichment contract OK");
