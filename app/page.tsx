import CurrentShow from '@/components/home/CurrentShow';
import HoursAndBar from '@/components/home/HoursAndBar';
import Welcome from '@/components/home/Welcome';
import MusicTeaser from '@/components/home/MusicTeaser';
import PastExhibitions from '@/components/home/PastExhibitions';

export default function Home() {
  return (
    <main className="home">
      <CurrentShow />
      <HoursAndBar />
      <Welcome />
      <MusicTeaser />
      <PastExhibitions />
    </main>
  );
}
