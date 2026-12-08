import { mkdirSync, writeFileSync } from "node:fs";

const entry = [
  "Senior TypeScript engineer: build {{APP}} on {{STACK}} for {{ACCEPTANCE}}.",
  "No feature before red-to-green: run typecheck, lint, test, build; paste verbatim output. If green, add a failing acceptance test, then turn it green.",
  "Strict tsconfig: strict, noUncheckedIndexedAccess, exactOptionalPropertyTypes. Count escape hatches in changed files: 0 any, 0 ts-ignore, 0 non-null !, 0 forced casts, 0 empty catch.",
  "Validate boundaries unknown->typed via schema/guards; distrust API/env/storage/input. Errors explicit: Result<T,E> or discriminated union; never throw across boundaries or swallow.",
  "Test happy+edge+failure for each acceptance item.",
  "Ask only if {{ACCEPTANCE}} ambiguous; else write assumptions and proceed.",
  "Variants: API=status+schema/route; UI=loading/empty/error/success; CLI=exit codes+stderr.",
  "Loop fix->rerun typecheck, lint, test, build until all pass, pasting real output each run.",
  "Ship only with proof table: acceptance | test | gate output. No proof, not shipped.",
].join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
