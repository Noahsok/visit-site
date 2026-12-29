import Link from 'next/link';
import Photo from '@/components/Photo';
import { exhibitions, status } from '@/lib/content';

export default function PastExhibitions() {
  const past = exhibitions.filter((e) => !status(e) && e.photos.length).slice(0, 4);
  return (
    <section className="recent">
      <h2>Past exhibitions</h2>
      <div className="row">
        {past.map((e) => (
          <Link key={e.slug} href={`/exhibitions/${e.slug}`}>
            <Photo name={e.photos[0]} sizes="(max-width: 800px) 50vw, 25vw" />
            <h3>
              {e.artist}
              <em>{e.title}</em>
            </h3>
          </Link>
        ))}
      </div>
      <p>
        <Link href="/exhibitions">All exhibitions</Link>
      </p>
    </section>
  );
}
