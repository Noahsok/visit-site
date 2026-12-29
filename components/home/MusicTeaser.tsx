import Link from 'next/link';
import Photo from '@/components/Photo';
import { music } from '@/lib/content';

export default function MusicTeaser() {
  return (
    <section className="listen">
      <div>
        <h2>{music.title}</h2>
        <p>{music.lede}</p>
        <p>
          <Link href="/music">Music at Visit</Link>
        </p>
      </div>
      <Photo name="music-dj" sizes="(max-width: 800px) 100vw, 60vw" />
    </section>
  );
}
