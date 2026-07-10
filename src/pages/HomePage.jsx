import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import HeroSection from '../components/sections/HeroSection';
import TopicExplorer from '../components/sections/TopicExplorer';
import TipsGrid from '../components/sections/TipsGrid';
import BodyAwareness from '../components/sections/BodyAwareness';
import TimelineHabits from '../components/sections/TimelineHabits';
import MythFactCards from '../components/sections/MythFactCards';
import InteractiveTools from '../components/sections/InteractiveTools';
import ContactForm from '../components/sections/ContactForm';

const HomePage = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const element = document.getElementById(location.hash.substring(1));
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, [location]);

  return (
    <main className="relative z-10 w-full flex flex-col items-center">
      <HeroSection />
      <TopicExplorer />
      <TipsGrid />
      <BodyAwareness />
      <InteractiveTools />
      <TimelineHabits />
      <MythFactCards />
      <ContactForm />
    </main>
  );
};

export default HomePage;
