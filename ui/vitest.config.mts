import path from "path";
import { defineConfig } from "vitest/config";

// The dock's pieces without a browser: addresses, what is kept per account,
// and what a frame may say.
//
// THE APP IS NOT BUILT BY THIS FILE. The kit builds it from app.toml, and the
// kit's own tests run in a browser: these need Node (files, timers, a server
// page drawn to text), so they keep the runner they had. `npm install` here,
// then `npm test`.
//
// Two of psibase's sources are not carried in this repository: its common
// library, which the kit holds for the page, and the Supervisor's two files
// that two tests hold the dock equal to. They are read from a psibase checkout
// beside this repository, or from the folder PSIBASE names. Without one, the
// tests that reach them fail to load and say which file is missing.
const psibase = path.resolve(process.env.PSIBASE ?? path.join(__dirname, "../../psibase"));

export default defineConfig({
    resolve: {
        alias: [
            { find: /^@psibase\/common-lib$/, replacement: path.join(psibase, "packages/user/CommonApi/common/packages/common-lib/src/index.ts") },
            { find: /^#supervisor-host\//, replacement: path.join(psibase, "packages/user/Supervisor/ui/src/host") + "/" },
        ],
    },
    esbuild: { jsx: "automatic" },
    test: {
        environment: "node",
        include: ["src/**/*.test.ts"],
    },
});
