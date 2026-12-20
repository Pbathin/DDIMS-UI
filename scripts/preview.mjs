/**
 * Local Node preview only. Preserve Nitro's hosting preset selection for the
 * normal production build; never invoke a deployment command here.
 */
import { spawn, spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const vite = fileURLToPath(new URL("../node_modules/vite/bin/vite.js", import.meta.url));
const server = fileURLToPath(new URL("../.output/preview/server/index.mjs", import.meta.url));
const args = process.argv.slice(2);
const buildOnly = args.includes("--build-only");
const portIndex = args.indexOf("--port");
const port = portIndex >= 0 ? args[portIndex + 1] : (process.env.PORT ?? "4173");
if (!/^\d+$/.test(port ?? "") || Number(port) < 1 || Number(port) > 65535) {
  console.error("Choose a valid local preview port.");
  process.exit(1);
}

const build = spawnSync(process.execPath, [vite, "build"], {
  cwd: root,
  stdio: "inherit",
  env: { ...process.env, DDIMS_LOCAL_PREVIEW: "1" },
});
if (build.status !== 0) process.exit(build.status ?? 1);
if (buildOnly) process.exit(0);

const child = spawn(process.execPath, [server], {
  cwd: root,
  stdio: "inherit",
  env: { ...process.env, HOST: "127.0.0.1", PORT: port },
});
for (const signal of ["SIGINT", "SIGTERM"]) {
  process.once(signal, () => child.kill(signal));
}
child.once("error", (error) => {
  console.error(error.message);
  process.exitCode = 1;
});
child.once("exit", (code, signal) => {
  process.exitCode = code ?? (signal === "SIGINT" ? 130 : 1);
});
