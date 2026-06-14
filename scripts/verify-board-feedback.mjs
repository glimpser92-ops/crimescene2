import { readFileSync } from "node:fs";

const source = readFileSync(new URL("../src/App.jsx", import.meta.url), "utf8");
const failures = [];

function requireSource(description, pattern) {
  if (!pattern.test(source)) {
    failures.push(description);
  }
}

function getFunctionBody(name) {
  const start = source.indexOf(`function ${name}`);
  if (start === -1) {
    failures.push(`Missing ${name} function.`);
    return "";
  }

  const braceStart = source.indexOf("{", start);
  let depth = 0;
  for (let index = braceStart; index < source.length; index += 1) {
    const char = source[index];
    if (char === "{") depth += 1;
    if (char === "}") depth -= 1;
    if (depth === 0) {
      return source.slice(braceStart + 1, index);
    }
  }

  failures.push(`Could not parse ${name} function.`);
  return "";
}

function getReturnObject(body) {
  const marker = "return {";
  const start = body.lastIndexOf(marker);
  if (start === -1) {
    failures.push("createBoardFeedback must return an object.");
    return "";
  }

  const braceStart = body.indexOf("{", start);
  let depth = 0;
  for (let index = braceStart; index < body.length; index += 1) {
    const char = body[index];
    if (char === "{") depth += 1;
    if (char === "}") depth -= 1;
    if (depth === 0) {
      return body.slice(braceStart + 1, index);
    }
  }

  failures.push("Could not parse createBoardFeedback return object.");
  return "";
}

const feedbackBody = getFunctionBody("createBoardFeedback");
const feedbackReturn = getReturnObject(feedbackBody);
const feedbackPanelBody = getFunctionBody("BoardFeedbackPanel");

requireSource(
  "Wrong board links must create boardFeedback.",
  /boardFeedback:\s*createBoardFeedback\(prev\.selectedCards,\s*prev\.boardFeedback\)/,
);
requireSource("Duplicate solved links must clear boardFeedback.", /toast:\s*\{\s*type:\s*"info"[\s\S]{0,160}boardFeedback:\s*null|boardFeedback:\s*null[\s\S]{0,160}toast:\s*\{\s*type:\s*"info"/);
requireSource("Successful links must clear boardFeedback.", /return \{\s*\.\.\.prev,[\s\S]{0,120}selectedCards:\s*\[\],[\s\S]{0,120}boardFeedback:\s*null,[\s\S]{0,120}insights,/);
requireSource("Feedback panel must use aria-live for post-attempt guidance.", /<article className="board-feedback" aria-live="polite">/);

for (const forbidden of ["selectedIds", "selectedSet", "selectedTags", "closestRule", "rule", "required", "id", "suspect"]) {
  const fieldPattern = new RegExp(`(^|\\n)\\s*${forbidden}\\s*:`);
  if (fieldPattern.test(feedbackReturn)) {
    failures.push(`createBoardFeedback return object exposes ${forbidden}.`);
  }
}

for (const allowedField of ["missCount", "selectedTypes", "focusTypes", "summary", "nextCheck"]) {
  if (!new RegExp(`(^|\\n)\\s*${allowedField}\\s*:`).test(feedbackReturn)) {
    failures.push(`createBoardFeedback return object is missing ${allowedField}.`);
  }
}

const feedbackPanelForbidden = [
  /feedback\.(id|required|rule|suspect|selectedIds|cardIds)/,
  /E\d{2}/,
  /ST-(PARK|OH|HAN|SEO)/i,
];

for (const pattern of feedbackPanelForbidden) {
  if (pattern.test(feedbackPanelBody)) {
    failures.push("BoardFeedbackPanel renders forbidden exact-card or rule data.");
  }
}

const typeHintsBlock = source.match(/const LINK_RULES = \[[\s\S]*?\n\];/)?.[0] || "";
const exactCardInTypeHint = /typeHints:\s*\[[^\]]*(E\d{2}|ST-(PARK|OH|HAN|SEO))/i.test(typeHintsBlock);
if (exactCardInTypeHint) {
  failures.push("LINK_RULES typeHints must stay type-only and not include exact card IDs.");
}

const feedbackTextForbidden = [
  /\bE\d{2}\b/i,
  /\bST-(PARK|OH|HAN|SEO)\b/i,
  /박솔|오미자|한가람|서다민|송백호/,
  /후보\s*(카드|조합|묶음)|이\s*카드|다음\s*카드|try these/i,
];

for (const pattern of feedbackTextForbidden) {
  if (pattern.test(feedbackReturn)) {
    failures.push("createBoardFeedback return text must stay type-only and non-spoiling.");
  }
}

if (failures.length > 0) {
  console.error("Board feedback contract failed:");
  for (const failure of failures) {
    console.error(`- ${failure}`);
  }
  process.exit(1);
}

console.log("Board feedback contract OK");
