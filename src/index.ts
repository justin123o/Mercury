import { Lexer } from "../lexer.ts";
import { Parser } from "../parser.ts";
import { evaluate } from "./interpreter.ts";
import { Environment } from "./environment.ts";
import { makeNativeFn, makeNull } from "../runtime-values.ts";

// 1. Write an advanced multi-step Mercury flight update script
const flightScriptSource = `
  state altitude = 150
  altitude = 120
  hardware_log(altitude)
  learn altitude
`;

console.log("⚡ [MERCURY ENGINE RUNNING V2] ⚡");

const globalEnv = new Environment();

// 2. Inject our native global hardware library hook
globalEnv.declareVar("hardware_log", makeNativeFn((args) => {
  console.log(`[📟 HARDWARE BUS DUMP]: Output pin broadcast value -> ${args[0].value}`);
  return makeNull();
}), false);

try {
  const lexer = new Lexer(flightScriptSource);
  const tokens = lexer.tokenize();

  const parser = new Parser(tokens);
  const ast = parser.parse();

  console.log("\n--- STARTING HARDWARE RUN ---");
  evaluate(ast, globalEnv);
  console.log("--- HARDWARE RUN FINISHED ---\n");

  // Verify that the modified state value is perfectly isolated for the SD backup
  const persistentStateDump = globalEnv.getPersistentState();
  console.log("💾 [PERMANENT SD MEMORY ALLOCATION IMAGE]:");
  console.log(JSON.stringify(persistentStateDump, null, 2));

} catch (err: any) {
  console.error(`\n💥 [RUNTIME ENGINE FAULT]: ${err.message}`);
}