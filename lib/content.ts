import { readdirSync, readFileSync } from 'node:fs';
import bar from '@/data/bar.json';
import details from '@/data/details.json';
import membership from '@/data/membership.json';
import musicData from '@/data/music.json';
import photosData from '@/data/photos.json';

export type Exhibition = {
  slug: string;
  artist: string;
  title: string;
  start: string;
  end: string;
  dates: string;
  summary: string;
  photos: string[];
  text: string[];
  notes?: string[];
  bio?: string[];
  credit?: string;
};
export type Night = { date: string; name: string; show?: string };
type Photo = { w: number; h: number; alt: string; caption?: string };

export { bar, details, membership };
export const music = { ...musicData, nights: musicData.nights as Night[] };

/** Width and height come from the photo files themselves, so nobody has to type them in. */
const sizes = JSON.parse(readFileSync('data/generated/photo-sizes.json', 'utf8'));
export const photos: Record<string, Photo> = Object.fromEntries(
  Object.entries(photosData).map(([name, p]) => [name, { ...p, ...sizes[name] }]),
);

export const today = () => new Date().toLocaleDateString('en-CA', { timeZone: 'America/New_York' });

/** One file per show in data/exhibitions. Newest first. */
export const exhibitions = readdirSync('data/exhibitions')
  .filter((f) => f.endsWith('.json'))
  .map((f) => JSON.parse(readFileSync(`data/exhibitions/${f}`, 'utf8')) as Exhibition)
  .sort((a, b) => b.start.localeCompare(a.start));

/** "On view now", "Opening soon", or nothing once a show has closed. */
export function status(e: Exhibition) {
  if (today() < e.start) return 'Opening soon';
  return today() <= e.end ? 'On view now' : null;
}

/** The show that leads the home page: on view, else next to open, else none (the home page then leads with the room). */
export const leading = () =>
  exhibitions.find((e) => status(e) === 'On view now') ?? exhibitions.filter((e) => status(e)).at(-1);
