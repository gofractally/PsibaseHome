// WHAT THIS BUILD IS. The kit that builds the page gives a script no value of
// the build, so what the page must know of it is written here.

/**
 * Whether the build has the dock's service worker (sw.ts). It has none: the worker is handed the list of the built
 * files, each with the hash of its content, and the kit gives a script nothing of a build. `/sw.js` is then the
 * script that removes a worker in place and all it kept (site/sw.js), and the page registers none (pwa.ts).
 */
export const WORKER: boolean = false;
