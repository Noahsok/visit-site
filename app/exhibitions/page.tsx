import type { Metadata } from 'next';
import Link from 'next/link';
import Photo from '@/components/Photo';
import { details, exhibitions, status } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Exhibitions',
  description: 'Current and past exhibitions at Visit, Newburgh.',
};

export default function Exhibitions() {
  return (
    <main className="index">
      <h1>Exhibitions</h1>
      <p className="lede">{details.about}</p>
      <div className="grid">
        {exhibitions.map((e) => (
          <Link key={e.slug} href={`/exhibitions/${e.slug}`}>
            {e.photos[0] && <Photo name={e.photos[0]} sizes="(max-width: 800px) 100vw, 33vw" />}
            <h2>
              {e.artist}
              <em>{e.title}</em>
            </h2>
            <p>
              {status(e) && <b>{status(e)}. </b>}
              {e.dates}
            </p>
          </Link>
        ))}
      </div>
    </main>
  );
}
