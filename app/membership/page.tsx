import type { Metadata } from 'next';
import { Figure } from '@/components/Photo';
import { membership } from '@/lib/content';
import { asset } from '@/lib/paths';

export const metadata: Metadata = {
  title: 'Membership',
  description: 'One Night, Classic and Enthusiast membership at Visit, Newburgh.',
};

export default function Membership() {
  return (
    <main className="membership">
      <div>
        <h1>Membership</h1>
        <p className="lede">{membership.intro}</p>
        <div className="tiers">
          {membership.tiers.map((t) => (
            <section key={t.name}>
              <div className="card">
                <img src={asset('/visit-logo.png')} alt="" width={931} height={440} />
                <span>{t.name}</span>
              </div>
              <h2>
                {t.name}, {t.price}
              </h2>
              <ul>
                {t.perks.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
      <Figure name={membership.photo} sizes="(max-width: 800px) 100vw, 45vw" priority />
    </main>
  );
}
