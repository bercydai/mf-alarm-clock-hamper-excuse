import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const MAX_CHARS = 200;
const ALARM_EXCUSE =
  "I rang at 6:30 sharp; you just couldn't hear me from the laundry hamper you hurled me into on Tuesday, and after six snooze-slams yesterday I'm staying under the socks.";

function assertValid(line: string): void {
  const charCount = [...line].length;
  if (charCount === 0 || charCount > MAX_CHARS) {
    throw new Error(`Alarm excuse length ${charCount} outside 1..${MAX_CHARS}`);
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("Alarm excuse must be a single line with no newline");
  }
}

function main(): void {
  assertValid(ALARM_EXCUSE);
  const dir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true, mode: 0o755 });
  const destination = resolve(dir, "entry.txt");
  writeFileSync(destination, ALARM_EXCUSE, { encoding: "utf8", mode: 0o644 });
  if (process.platform !== "win32") {
    chmodSync(destination, 0o644);
  }
}

main();
