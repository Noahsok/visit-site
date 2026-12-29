import Link from 'next/link';
import Photo from '@/components/Photo';
import { leading, status } from '@/lib/content';

export default function CurrentShow() {
  const show = leading();
  return (
    <section className="wall">
      {show ? (
        <>
          <Link className="hung" href={`/exhibitions/${show.slug}`}>
            <Photo name={show.photos[0]} sizes="(max-width: 800px) 100vw, 60vw" priority />
          </Link>
          <div className="walltext">
            <p>{status(show)}</p>
            <h1>
              <Link href={`/exhibitions/${show.slug}`}>
                {show.artist}
                <em>{show.title}</em>
              </Link>
            </h1>
            <p>{show.dates}</p>
            <p>{show.summary}</p>
            <p>
              <Link href={`/exhibitions/${show.slug}`}>See the exhibition</Link>
            </p>
          </div>
        </>
      ) : (
        <>
          <div className="hung">
            <Photo name="snack" sizes="(max-width: 800px) 100vw, 60vw" priority />
          </div>
          <div className="walltext">
            <h1>Between shows</h1>
            <p>The bar is open while we hang the next one.</p>
          </div>
        </>
      )}
    </section>
  );
}
