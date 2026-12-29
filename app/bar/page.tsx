import type { Metadata } from 'next';
import Link from 'next/link';
import Gallery from '@/components/Gallery';
import Photo from '@/components/Photo';
import { bar } from '@/lib/content';

export const metadata: Metadata = { title: 'Bar', description: bar.text[0] };

export default function Bar() {
  return (
    <main className="bar dark">
      <div className="martinis">
        <Photo name={bar.mainPhoto} sizes="(max-width: 800px) 100vw, 55vw" priority />
      </div>
      <div className="intro">
        <h1>The bar</h1>
        {bar.text.map((t) => (
          <p key={t}>{t}</p>
        ))}
        <p>{bar.guests}</p>
        <p>
          <Link href="/membership">Become a member</Link>
        </p>
      </div>
      <Gallery className="plates" photos={bar.photos} />
    </main>
  );
}
