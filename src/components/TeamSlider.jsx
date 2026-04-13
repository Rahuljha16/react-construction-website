import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import deepakImg from '../assets/deepakjha.jpeg';
import dheerajImg from '../assets/dheeraj.jpeg';

const TeamSlider = () => {
  const teamMembers = [
    {
      name: "Deepak Jha",
      role: "Director & Civil Engineer",
      experience: "10+ years of experience in civil engineering. Contact: +91 8349214614",
      image: deepakImg
    },
    {
      name: "Dheeraj Chaudhary",
      role: "Director & Civil Engineer",
      experience: "10+ years of experience in civil engineering. Contact: +91 8825300906",
      image: dheerajImg
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    const isFirstSlide = currentIndex === 0;
    const newIndex = isFirstSlide ? teamMembers.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
  };

  const nextSlide = () => {
    const isLastSlide = currentIndex === teamMembers.length - 1;
    const newIndex = isLastSlide ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
  };

  return (
    <section className="py-20 px-4 bg-white border-t border-gray-100">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-dark mb-4">Meet The Leadership</h2>
          <div className="h-1 w-20 bg-primary mx-auto rounded"></div>
        </div>

        <div className="max-w-4xl mx-auto relative group">
          {/* Main Slide Card */}
          <div className="bg-gray-50 rounded-xl shadow-lg border border-gray-100 overflow-hidden flex flex-col md:flex-row items-center transition-all duration-500">
            {/* Image Section */}
            <div className="md:w-1/2 h-80 md:h-[400px] w-full overflow-hidden">
              <img
                src={teamMembers[currentIndex].image}
                alt={teamMembers[currentIndex].name}
                className="w-full h-full object-cover object-center"
              />
            </div>

            {/* Text Content */}
            <div className="md:w-1/2 p-8 md:p-12 text-center md:text-left">
              <h3 className="text-3xl font-extrabold text-dark mb-2">{teamMembers[currentIndex].name}</h3>
              <p className="text-primary font-bold text-lg mb-6 uppercase tracking-wider">{teamMembers[currentIndex].role}</p>
              <p className="text-gray-600 leading-relaxed italic text-lg border-l-4 border-gray-300 pl-4">
                "{teamMembers[currentIndex].experience}"
              </p>
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute top-1/2 -left-4 md:-left-8 transform -translate-y-1/2 bg-white text-dark p-3 rounded-full shadow-lg border border-gray-200 hover:bg-primary hover:text-dark transition-all focus:outline-none z-10 hidden md:block"
          >
            <ChevronLeft size={28} />
          </button>

          <button
            onClick={nextSlide}
            className="absolute top-1/2 -right-4 md:-right-8 transform -translate-y-1/2 bg-white text-dark p-3 rounded-full shadow-lg border border-gray-200 hover:bg-primary hover:text-dark transition-all focus:outline-none z-10 hidden md:block"
          >
            <ChevronRight size={28} />
          </button>

          {/* Mobile Arrows (below the card) */}
          <div className="flex md:hidden justify-center space-x-6 mt-8">
            <button onClick={prevSlide} className="bg-white text-dark p-3 rounded-full shadow border border-gray-200 hover:bg-primary transition-all">
              <ChevronLeft size={24} />
            </button>
            <button onClick={nextSlide} className="bg-white text-dark p-3 rounded-full shadow border border-gray-200 hover:bg-primary transition-all">
              <ChevronRight size={24} />
            </button>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-8 space-x-3">
            {teamMembers.map((_, slideIndex) => (
              <div
                key={slideIndex}
                onClick={() => setCurrentIndex(slideIndex)}
                className={`cursor-pointer transition-all w-3 h-3 rounded-full ${currentIndex === slideIndex ? 'bg-primary w-8' : 'bg-gray-300'}`}
              ></div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TeamSlider;
