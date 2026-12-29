import Link from 'next/link';
import { exhibitions, type Night } from '@/lib/content';

const when = (date: string) =>
  new Date(`${date}T12:00:00Z`).toLocaleDateString('en-US', {
    timeZone: 'UTC',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

/** A list of music nights, each linked to the show that was up. */
export default function Nights({
  title,
  nights,
  children,
}: {
  title: string;
  nights: Night[];
  children?: React.ReactNode;
}) {
  if (!nights.length && !children) return null;
  return (
    <section className="nights">
      <h2>{title}</h2>
      <ul>
        {nights.map((n) => {
          const show = exhibitions.find((e) => e.slug === n.show);
          const href = show && `/exhibitions/${show.slug}`;
          return (
            <li key={n.date}>
              <h3>{n.name}</h3>
              <p>
                {when(n.date)}
                {show && href && (
                  <>
                    <br />
                    During{' '}
                    <Link href={href}>
                      {show.artist}, <i>{show.title}</i>
                    </Link>
                  </>
                )}
              </p>
            </li>
          );
        })}
      </ul>
      {children}
    </section>
  );
}
