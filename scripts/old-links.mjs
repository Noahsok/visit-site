// Old Squarespace addresses keep working, so links and search results don't break.
// Runs by itself after "build".
import { mkdir, writeFile } from 'node:fs/promises';

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
const OLD = {
  'fragments-of-an-absence-press-release-1-1-1': '/exhibitions/yuichiro-shibata-monoprints/',
  'fragments-of-an-absence-press-release-1-1': '/exhibitions/an-inconsistent-triad/',
  'fragments-of-an-absence-press-release-1': '/exhibitions/ruby-bailey-fragments-of-an-absence/',
  'fragments-of-an-absence-press-release': '/exhibitions/brian-oakes-lumen-spectra/',
  'real-feelings-press-release': '/exhibitions/zarina-nares-real-feelings/',
  about: '/',
  beverage: '/bar/',
  memberships: '/membership/',
  members: '/membership/',
  crossover: '/',
  cart: '/',
};
for (const [from, to] of Object.entries(OLD)) {
  await mkdir(`out/${from}`, { recursive: true });
  await writeFile(
    `out/${from}/index.html`,
    `<!doctype html><title>Visit</title><link rel="canonical" href="https://www.the-visit.com${to}"><meta http-equiv="refresh" content="0; url=${base}${to}"><a href="${base}${to}">This page has moved</a>`,
  );
}
