import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Figure } from '@/components/Photo';
import { exhibitions, photos, status } from '@/lib/content';

type Props = { params: Promise<{ slug: string }> };
const find = (slug: string) => exhibitions.find((e) => e.slug === slug);

export const generateStaticParams = () => exhibitions.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const e = find((await params).slug);
  if (!e) return {};
  return {
    title: `${e.artist}: ${e.title}`,
    description: e.summary,
    openGraph: e.photos[0] ? { images: [`/photos/${e.photos[0]}.jpg`] } : undefined,
  };
}

export default async function ExhibitionPage({ params }: Props) {
  const e = find((await params).slug);
  if (!e) notFound();
  const next = exhibitions[(exhibitions.indexOf(e) + 1) % exhibitions.length];
  const shape = (p: string) => (photos[p].w > photos[p].h ? 'wide' : 'tall');
  return (
    <main className="show">
      <div className="title">
        <h1>
          {e.artist}
          <em>{e.title}</em>
        </h1>
        <div>
          {status(e) && (
            <p>
              <b>{status(e)}</b>
            </p>
          )}
          <p>{e.dates}</p>
          {e.notes?.map((n) => (
            <p key={n}>{n}</p>
          ))}
        </div>
      </div>
      {e.photos[0] && <Figure name={e.photos[0]} className={`lead ${shape(e.photos[0])}`} priority />}
      <div className="text">
        {(e.text.length ? e.text : [e.summary]).map((t) => (
          <p key={t}>{t}</p>
        ))}
        {e.bio && (
          <>
            <h2>About the artist</h2>
            {e.bio.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </>
        )}
      </div>
      {e.photos.length > 1 && (
        <div className="photos">
          {e.photos.slice(1).map((p) => (
            <Figure key={p} name={p} className={shape(p)} sizes="(max-width: 800px) 100vw, 50vw" />
          ))}
        </div>
      )}
      {e.credit && <p className="credit">{e.credit}</p>}
      <p className="next">
        See also{' '}
        <Link href={`/exhibitions/${next.slug}`}>
          {next.artist}, <i>{next.title}</i>
        </Link>
      </p>
    </main>
  );
}
