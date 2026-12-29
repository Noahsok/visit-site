import type { Metadata } from 'next';
import Gallery from '@/components/Gallery';
import Nights from '@/components/Nights';
import { Figure } from '@/components/Photo';
import { details, music, today } from '@/lib/content';

export const metadata: Metadata = { title: 'Music', description: music.lede };

export default function Music() {
  const { title, lede, text, lastminute } = music;
  const nights = [...music.nights].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <main className="music dark">
      <div className="music-open">
        <Figure name={music.mainPhoto} sizes="(max-width: 800px) 100vw, 60vw" priority />
        <div>
          <h1>{title}</h1>
          <p className="lede">{lede}</p>
          {text.map((t) => (
            <p key={t}>{t}</p>
          ))}
        </div>
      </div>
      <Nights title="Coming up" nights={nights.filter((n) => n.date >= today()).reverse()}>
        <p className="lastminute">
          {lastminute} <a href={`https://www.instagram.com/${details.instagram}/`}>@{details.instagram}</a>.
        </p>
      </Nights>
      <Gallery className="vibes" photos={music.photos} />
      <Nights title="Past nights" nights={nights.filter((n) => n.date < today())} />
    </main>
  );
}
