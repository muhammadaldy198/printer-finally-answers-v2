import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const PICK =
  "I read your parking ticket appeal first: you claimed I ate the original, and I kept all 312 of them. Guilty.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PICK, "utf8");
chmodSync("/output/entry.txt", 0o644);
