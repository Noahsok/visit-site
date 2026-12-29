import CurrentShow from '@/components/home/CurrentShow';
import PastExhibitions from '@/components/home/PastExhibitions';
import HoursAndBar from '@/components/home/HoursAndBar';
import Welcome from '@/components/home/Welcome';
import MusicTeaser from '@/components/home/MusicTeaser';

export default function Home() {
  return (
    <main className="home">
      <CurrentShow />
      <PastExhibitions />
      <HoursAndBar />
      <Welcome />
      <MusicTeaser />
    </main>
  );
}
