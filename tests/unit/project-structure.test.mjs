import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";

const requiredPaths = [
  "src/app",
  "src/components",
  "src/content",
  "src/hooks",
  "src/lib",
  "src/services",
  "src/styles",
  "src/types",
  "src/utils",
  "public",
  "docs",
  "scripts",
  "config",
  ".github/workflows",
  "README.md",
  "LICENSE",
  ".env.example"
];

test("repository has the expected machine-readable structure", () => {
  for (const path of requiredPaths) {
    assert.equal(existsSync(path), true, `${path} should exist`);
  }
});

test("Next.js source is rooted in src and stale root app folders are absent", () => {
  assert.equal(existsSync("app"), false, "root app folder should not exist");
  assert.equal(existsSync("components"), false, "root components folder should not exist");
});

test("unrelated local artifacts are ignored from the repository", () => {
  const gitignore = readFileSync(".gitignore", "utf8");
  for (const ignored of ["/rivaacrafts/", "/main.js", "/style.css", "/qa/"]) {
    assert.match(gitignore, new RegExp(ignored.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  }
});

test("clinic content preserves the required location entities", () => {
  const content = readFileSync("src/content/site.ts", "utf8");
  assert.match(content, /Manipal Hospitals, Malleshwaram/);
  assert.match(content, /Fortis Hospital, Bannerghatta Road/);
  assert.match(content, /St\. Philomena's Hospital/);
});
