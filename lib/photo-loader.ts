import { asset } from './paths';

/** Sends each screen the closest photo size. The sizes are made by scripts/resize-photos.mjs. */
export default function photoLoader({ src, width }: { src: string; width: number }) {
  return asset(`/sizes/${src}-${width}.jpg`);
}
