import React from 'react';
import Hero from '../components/Hero';
import StatsBanner from '../components/StatsBanner';
import AboutSection from '../components/AboutSection';
import ServicesOverview from '../components/ServicesOverview';
import TeamSlider from '../components/TeamSlider';

const Home = () => {
  return (
    <div>
      <Hero />
      <StatsBanner />
      <AboutSection />
      <ServicesOverview />
      <TeamSlider />
    </div>
  );
};

export default Home;
