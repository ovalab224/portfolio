/* Minimal self-check for portfolio data, March-31 academic rollover, assets, URLs, and privacy hygiene. */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const root = path.resolve(import.meta.dirname, "..");
const files = ["index.html", "styles.css", "data.js", "app.js"];

// 1. Validate March-31 rollover in isolated VM context
const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, "data.js"), "utf8"), sandbox);
const { PORTFOLIO_DATA, getAcademicStatus } = sandbox.window;

assert.equal(getAcademicStatus(new Date(2026, 0, 15)).gradeLabel, "Class 10th");
assert.equal(getAcademicStatus(new Date(2026, 11, 27)).gradeLabel, "Class 10th");
assert.equal(getAcademicStatus(new Date(2027, 2, 30)).gradeLabel, "Class 10th");
assert.equal(getAcademicStatus(new Date(2027, 2, 31)).gradeLabel, "Class 11th");
assert.equal(getAcademicStatus(new Date(2028, 2, 30)).gradeLabel, "Class 11th");
assert.equal(getAcademicStatus(new Date(2028, 2, 31)).gradeLabel, "Class 12th");
assert.equal(getAcademicStatus(new Date(2029, 2, 30)).gradeLabel, "Class 12th");
assert.equal(getAcademicStatus(new Date(2029, 2, 31)).gradeLabel, "Class 12 Graduate");

// 2. Validate HTTPS URLs
const urls = [
  ...PORTFOLIO_DATA.flagships.map((p) => p.primaryLink?.url).filter(Boolean),
  ...PORTFOLIO_DATA.lab.map((l) => l.url).filter(Boolean),
  ...PORTFOLIO_DATA.links.map((l) => l.url).filter(Boolean),
];
for (const u of urls) assert.equal(new URL(u).protocol, "https:", `Non-HTTPS URL: ${u}`);

// 3. Verify every referenced local asset exists
const assetRefs = new Set([
  ...PORTFOLIO_DATA.reelFrames.map((f) => f.src),
  ...PORTFOLIO_DATA.flagships.map((p) => p.visual?.src).filter(Boolean),
  PORTFOLIO_DATA.avatarSrc,
  "assets/adarsh-portrait.jpg",
  "assets/ovalab-logo.png",
]);
for (const rel of assetRefs) {
  assert.equal(fs.existsSync(path.join(root, rel)), true, `Missing asset: ${rel}`);
}

// 4. Parse JS syntax
for (const f of ["data.js", "app.js"]) {
  new vm.Script(fs.readFileSync(path.join(root, f), "utf8"), { filename: f });
}

// 5. Strict privacy, secret, removed-items, and XSS check
const forbidden = [
  { name: "Secret/token", re: /(sk-[A-Za-z0-9]{12,}|AIza[0-9A-Za-z_-]{20,}|ghp_[A-Za-z0-9]{20,}|BEGIN [A-Z ]*PRIVATE KEY)/ },
  { name: "Email", re: /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/ },
  { name: "Local path", re: /([A-Za-z]:\\|\/Users\/|\/home\/)/ },
  { name: "Phone", re: /\b[6-9]\d{9}\b/ },
  {
    name: "Excluded term",
    re: /\b(adarshgiri224|tracememory|incoder-xi|incoder-backend|incoder-builds|Cloud Scheduler|Secret Manager|Workload Identity|algo-trading|yt-automation|log-writer|VAULTE|Vidhyaverse|ByteSized|OvaRoute|Chalkora|Threadripper|5090|cuet|chartered account|accountancy|commerce|economics|srcc|iim|senja|norway|2010|heritage school|bihar|nalanda)\b/i,
  },
  { name: "Banned cliche", re: /\b(delve|revolutionize|game-changer|seamless|cutting-edge|elevate|thrilled to announce)\b/i },
  { name: "Unsafe innerHTML", re: /\binnerHTML\b/ },
];

for (const file of files) {
  const lines = fs.readFileSync(path.join(root, file), "utf8").split(/\r?\n/);
  lines.forEach((line, i) => {
    for (const rule of forbidden) {
      assert.equal(rule.re.test(line), false, `[${rule.name}] ${file}:${i + 1}: ${line}`);
    }
  });
}

console.log(`PASS: ${files.length} files, ${assetRefs.size} assets, ${urls.length} HTTPS URLs, 8 rollover cases verified.`);
