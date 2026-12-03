// PostToolUse hook: after Edit/Write, run Prettier on the changed file.
// Plain Node (no jq, no shell tricks), so it works on macOS, Linux and Windows.
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import path from "node:path";

let input = "";
for await (const chunk of process.stdin) input += chunk;

let filePath;
try {
  filePath = JSON.parse(input)?.tool_input?.file_path;
} catch {
  process.exit(0);
}
if (!filePath || !existsSync(filePath)) process.exit(0);

const projectDir = process.env.CLAUDE_PROJECT_DIR ?? process.cwd();
const prettier = path.join(projectDir, "node_modules", "prettier", "bin", "prettier.cjs");
if (!existsSync(prettier)) process.exit(0);

// --ignore-unknown skips files Prettier can't parse; .prettierignore is respected
// (podklady/, README.md, ...), so those files are left as they are.
const result = spawnSync(
  process.execPath,
  [prettier, "--write", "--ignore-unknown", filePath],
  { cwd: projectDir, encoding: "utf8" },
);

if (result.status !== 0) {
  // Non-blocking: show the problem to Claude, but don't fail the edit.
  process.stderr.write(`Prettier failed on ${filePath}:\n${result.stderr}`);
}
process.exit(0);
