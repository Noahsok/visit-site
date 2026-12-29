import Link from 'next/link';
import { Figure } from '@/components/Photo';
import { bar, details } from '@/lib/content';

export default function HoursAndBar() {
  return (
    <section className="dado">
      <p className="hours">
        <span>
          {details.days}, {details.hours}
        </span>
        <Link href="/visit">{details.address[0]}, through the iron gate</Link>
      </p>
      <div className="barroom">
        <Figure name="americano" sizes="(max-width: 800px) 100vw, 45vw" />
        <div>
          <h2>The bar is in the next room</h2>
          <p>{bar.text[0]}</p>
          <p>
            <Link href="/bar">Come through</Link>
          </p>
        </div>
        <Figure name="hand" sizes="(max-width: 800px) 60vw, 25vw" />
      </div>
    </section>
  );
}
