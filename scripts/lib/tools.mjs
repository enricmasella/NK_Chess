// Utilidades comunes de los scripts: compilar datos y localizar Stockfish.
import { existsSync, mkdirSync, readdirSync } from "node:fs";
import { basename } from "node:path";
import { build } from "esbuild";

/** Compila un módulo TypeScript del proyecto y lo importa. */
export async function importTs(entry, name) {
  mkdirSync(".tmp", { recursive: true });
  const outfile = `.tmp/${name}.mjs`;
  await build({ entryPoints: [entry], bundle: true, format: "esm", platform: "node", outfile, logLevel: "error" });
  return import(`../../${outfile}?${Date.now()}`);
}

/**
 * Comando para lanzar el motor. Usa el archivo de `STOCKFISH_JS` si se indica, el binario nativo de `.engine/stockfish` si está
 * y, si no, la versión WebAssembly que lleva la propia web.
 */
export function engineCommand() {
  // Otra compilación de Stockfish.js, por ejemplo la de red completa (`stockfish-19-single.js`).
  const custom = process.env.STOCKFISH_JS;
  if (custom) {
    return { path: process.execPath, args: [custom], label: `Stockfish.js (\`${basename(custom)}\`)` };
  }
  const dir = ".engine/stockfish";
  const file = existsSync(dir) && readdirSync(dir).find((f) => f.endsWith(".exe") || f === "stockfish");
  return file
    ? { path: `${dir}/${file}`, args: [], label: "Stockfish 19 (binario nativo en `.engine/`)" }
    : {
        path: process.execPath,
        args: ["public/engine/stockfish-19-lite-single.js"],
        label: "Stockfish 19 lite (WebAssembly, `public/engine/`)",
      };
}
