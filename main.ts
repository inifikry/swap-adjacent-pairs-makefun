import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const inputDirectory = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const [inputName] = readdirSync(inputDirectory);
const text = readFileSync(inputDirectory + "/" + inputName, "utf8");

const swapped = text.replace(/([^\n])([^\n])/gu, "$2$1");

writeFileSync(outputDirectory + "/" + inputName.replace(".in", ".out"), swapped);
