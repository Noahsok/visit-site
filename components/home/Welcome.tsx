import Photo from '@/components/Photo';
import { details } from '@/lib/content';

export default function Welcome() {
  return (
    <section className="opening">
      <Photo name="triad-opening" />
      <p>{details.intro}</p>
    </section>
  );
}
