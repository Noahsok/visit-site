import Image from 'next/image';
import { photos } from '@/lib/content';

type Props = { name: string; sizes?: string; priority?: boolean };

export default function Photo({ name, sizes = '100vw', priority }: Props) {
  const p = photos[name];
  if (!p?.w)
    throw new Error(`Photo "${name}" needs a file in public/photos and an entry in data/photos.json`);
  return <Image src={name} alt={p.alt} width={p.w} height={p.h} sizes={sizes} priority={priority} />;
}

export function Figure(props: Props & { className?: string }) {
  const { caption } = photos[props.name];
  return (
    <figure className={props.className}>
      <Photo {...props} />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
