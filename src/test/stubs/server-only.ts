// Vitest doesn't run through Next.js's bundler, which is what makes the
// real "server-only" package's client/server aliasing work. Stub it out
// here so server-only modules stay importable in tests.
export {};
