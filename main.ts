// Oracle Ledger sandbox entrypoint.
// The live race is scored from predicted.gg's signed window snapshot;
// this program only copies the bind receipt to /output, byte-identical.
import { copyFileSync, mkdirSync } from "node:fs";

mkdirSync("/output", { recursive: true });
copyFileSync("/bot/PREDICTED.json", "/output/PREDICTED.json");
console.log("Oracle Ledger: PREDICTED.json copied");
