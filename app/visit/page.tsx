import type { Metadata } from 'next';
import { Figure } from '@/components/Photo';
import { details } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Find us',
  description: `${details.address.join(', ')}. ${details.days}, ${details.hours}.`,
};

export default function Visit() {
  return (
    <main className="find">
      <Figure name="gate" sizes="(max-width: 800px) 100vw, 40vw" priority />
      <div>
        <h1>Enter through the iron gate</h1>
        <p className="lede">{details.directions}</p>
        <p>
          {details.address[0]}
          <br />
          {details.address[1]}
          <br />
          <a href={details.map}>Get directions</a>
        </p>
        <p>
          {details.days}
          <br />
          {details.hours}
        </p>
        <p>The gallery is open to everyone. The bar is for members and their guests.</p>
      </div>
    </main>
  );
}
