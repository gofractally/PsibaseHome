// A maintainer's command, never a step of a build: prepares the dock's live
// queries (ui/src/queries/<app>/*.graphql) against the schema the client
// plugin of <app> publishes (ui/src/queries/<app>/schema.bin, a copy), and
// writes each as a module of ui/src/generated/<app>/. Run it when a query or
// a schema changes, with the folder of an installed kit:
//
//   node tools/prepare-queries.mjs <the kit's folder>
//
// The compiler is psio's (`prepareArtifact`), as the kit carries it. A text
// that does not fit the schema stops here with the compiler's words.
import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

if (!process.argv[2]) throw Error("Pass the folder of an installed kit (the one that holds ide/sdk/pql/pql-prepare.js)");
const top = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const { loadSchema, prepareArtifact } = await import(pathToFileURL(join(resolve(process.argv[2]), "ide/sdk/pql/pql-prepare.js")));
const queries = join(top, "ui/src/queries");
for (const app of (await readdir(queries)).sort()) {
    const schema = loadSchema(new Uint8Array(await readFile(join(queries, app, "schema.bin"))));
    for (const file of (await readdir(join(queries, app))).sort()) {
        if (!file.endsWith(".graphql")) continue;
        const text = await readFile(join(queries, app, file), "utf8");
        let artifact;
        try {
            artifact = prepareArtifact(schema, text);
        } catch (e) {
            throw Error(`ui/src/queries/${app}/${file} does not fit the plugin's schema: ${e?.message ?? e}`);
        }
        const made = join(top, "ui/src/generated", app, file.replace(/\.graphql$/, ".ts"));
        await mkdir(dirname(made), { recursive: true });
        await writeFile(made, `export default ${JSON.stringify(artifact)};\n`);
        console.log(`ui/src/generated/${app}/${file.replace(/\.graphql$/, ".ts")}`);
    }
}
