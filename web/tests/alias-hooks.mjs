import { existsSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, resolve as resolvePath } from "node:path";

const WEB_ROOT = resolvePath(dirname(fileURLToPath(import.meta.url)), "..");

function tryResolveTs(basePath) {
  for (const candidate of [basePath, `${basePath}.ts`, `${basePath}.tsx`, `${basePath}/index.ts`]) {
    if (existsSync(candidate)) {
      return pathToFileURL(candidate).href;
    }
  }
  return null;
}

export async function resolve(specifier, context, nextResolve) {
  if (specifier.startsWith("@/")) {
    const target = resolvePath(WEB_ROOT, "src", specifier.slice(2));
    const resolved = tryResolveTs(target);
    if (resolved) {
      return { url: resolved, shortCircuit: true };
    }
  }
  if ((specifier.startsWith("./") || specifier.startsWith("../")) && context.parentURL) {
    const parentDir = dirname(fileURLToPath(context.parentURL));
    const target = resolvePath(parentDir, specifier);
    const resolved = tryResolveTs(target);
    if (resolved) {
      return { url: resolved, shortCircuit: true };
    }
  }
  return nextResolve(specifier, context);
}
