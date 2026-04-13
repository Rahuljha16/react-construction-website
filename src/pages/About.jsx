import React from 'react';
import AboutSection from '../components/AboutSection';
import TeamSlider from '../components/TeamSlider';

const About = () => {
  return (
    <div className="pt-8">
      <div className="bg-dark text-white py-12 text-center">
        <h1 className="text-5xl font-bold">More About Us</h1>
      </div>
      <AboutSection />
      <TeamSlider />
    </div>
  );
};

export default About;
