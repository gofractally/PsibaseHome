// THE PREPARED QUERIES ARE WHAT THEIR TEXTS GIVE. The page is built with the modules of ./generated. A maintainer's
// command writes them (tools/prepare-queries.mjs) and they are committed: nothing in the build prepares them. Here each
// is prepared again, by psio's compiler (../psio), from its text and the schema beside it, and held equal to the
// committed module. A query or a schema changed without the command run again fails here.
import fs from "node:fs";
import path from "node:path";
import { describe, expect, test } from "vitest";

import { loadSchema, prepareArtifact } from "../psio/index";

const here = path.dirname(new URL(import.meta.url).pathname);
const texts = path.join(here, "queries");
const made = path.join(here, "generated");
const under = (dir: string) => fs.readdirSync(dir).sort();

describe("the prepared queries are what their texts give", () => {
    const all = under(texts).flatMap((app) =>
        under(path.join(texts, app))
            .filter((file) => file.endsWith(".graphql"))
            .map((file): [string, string] => [app, file.replace(/\.graphql$/, "")]),
    );

    test("every query has its module and every module its query", () => {
        expect(all.length).toBeGreaterThan(0);
        const modules = under(made).flatMap((app) => under(path.join(made, app)).map((file) => `${app}/${file}`));
        expect(modules).toEqual(all.map(([app, name]) => `${app}/${name}.ts`));
    });

    test.each(all)("%s/%s", (app, name) => {
        const schema = loadSchema(new Uint8Array(fs.readFileSync(path.join(texts, app, "schema.bin"))));
        const fresh = prepareArtifact(schema, fs.readFileSync(path.join(texts, app, `${name}.graphql`), "utf8"));
        const committed = fs.readFileSync(path.join(made, app, `${name}.ts`), "utf8");
        // The module is one line: the artifact as the command writes it.
        expect(committed.startsWith("export default ") && committed.endsWith(";\n")).toBe(true);
        expect(JSON.parse(committed.slice("export default ".length, -2))).toEqual(JSON.parse(JSON.stringify(fresh)));
        expect(committed).toBe(`export default ${JSON.stringify(fresh)};\n`);
    });
});
