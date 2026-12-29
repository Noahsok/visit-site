import { details } from '@/lib/content';
import { asset } from '@/lib/paths';

export default function Footer() {
  return (
    <footer>
      <p>
        <b>{details.days}</b>
        {details.hours}
      </p>
      <p>
        <b>{details.address[0]}</b>
        {details.address[1]}
      </p>
      <p>
        <b>
          <a href={`https://www.instagram.com/${details.instagram}/`}>@{details.instagram}</a>
        </b>
        A second Visit is on its way to Bushwick.
      </p>
      <img src={asset('/visit-logo.png')} alt="" width={931} height={440} />
    </footer>
  );
}
