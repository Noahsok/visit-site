import Link from 'next/link';
import { asset } from '@/lib/paths';

export default function Header() {
  return (
    <header>
      <Link className="logo" href="/">
        <img src={asset('/visit-logo.png')} alt="Visit, home" width={931} height={440} />
      </Link>
      <nav aria-label="Main">
        <Link href="/exhibitions">Exhibitions</Link>
        <Link href="/bar">Bar</Link>
        <Link href="/music">Music</Link>
        <Link href="/membership">Membership</Link>
        <Link href="/visit">Find us</Link>
      </nav>
    </header>
  );
}
