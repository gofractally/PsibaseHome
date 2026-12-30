// THE DOCK'S LIVE QUERIES AS THE BUILD PREPARED THEM (queries/<app>/*.graphql, pql-prepared.vite.ts), each with
// psio's maker of its request's bytes and reader of its answers' bytes (`loadPrepared`).
//
// A PART OF THE PAGE BY ITSELF: the live hooks fetch it when the first live query is opened (hooks-live.ts), so the
// page a person waits for carries neither the queries nor psio's reader.
import { loadPrepared } from "../psio/pql-prepared";
import type { Queries } from "./hooks-live";
import appQuery from "./generated/appstore/app";
import appsQuery from "./generated/appstore/apps";
import categoriesQuery from "./generated/appstore/categories";
import featuredQuery from "./generated/appstore/featured";
import providerQuery from "./generated/profiles/provider";

export const PREPARED: Queries = {
    provider: loadPrepared(providerQuery),
    featured: loadPrepared(featuredQuery),
    categories: loadPrepared(categoriesQuery),
    apps: loadPrepared(appsQuery),
    app: loadPrepared(appQuery),
};
