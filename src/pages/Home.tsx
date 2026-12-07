import { Hero } from '../components/sections/Hero';
import { About } from '../components/sections/About';
import { LatestRelease } from '../components/sections/LatestRelease';
import { SoundArchive } from '../components/sections/SoundArchive';
import { SpotifyWrapped } from '../components/sections/SpotifyWrapped';
import { UpcomingProject } from '../components/sections/UpcomingProject';
import { Statistics } from '../components/sections/Statistics';
import { Contact } from '../components/sections/Contact';

export default function Home() {
  return (
    <main>
      <Hero />
      <LatestRelease />
      <About />
      <SoundArchive />
      <SpotifyWrapped />
      <UpcomingProject />
      <Statistics />
      <Contact />
    </main>
  );
}
