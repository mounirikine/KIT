import { useState } from 'react';
import { Hero } from '../components/sections/Hero';
import { About } from '../components/sections/About';
import { ArtisticUniverse } from '../components/sections/ArtisticUniverse';
import { Discography } from '../components/sections/Discography';
import { SpotifyWrapper } from '../components/sections/SpotifyWrapper';
import { UpcomingProject } from '../components/sections/UpcomingProject';
import { VisualGallery } from '../components/sections/VisualGallery';
import { Statistics } from '../components/sections/Statistics';
import { Collaboration } from '../components/sections/Collaboration';
import { Contact } from '../components/sections/Contact';

export default function Home() {
  const [selectedInquiryCategory, setSelectedInquiryCategory] = useState<string | undefined>(
    undefined
  );

  return (
    <main>
      <Hero />
      <About />
      <ArtisticUniverse />
      <Discography />
      <SpotifyWrapper />
      <UpcomingProject />
      <VisualGallery />
      <Statistics />
      <Collaboration onSelectCategory={(category) => setSelectedInquiryCategory(category)} />
      <Contact preselectedCategory={selectedInquiryCategory} />
    </main>
  );
}
