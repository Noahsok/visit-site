import { Figure } from './Photo';

/** The photo collage on the bar and music pages. */
export default function Gallery({ photos, className }: { photos: string[]; className: string }) {
  return (
    <div className={className}>
      {photos.map((p) => (
        <Figure key={p} name={p} sizes="(max-width: 800px) 100vw, 50vw" />
      ))}
    </div>
  );
}
