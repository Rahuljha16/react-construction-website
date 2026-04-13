import React, { useState } from 'react';
import { MapPin, ArrowUpRight } from 'lucide-react';
import kitchenImg from '../assets/modular_kitchen_ai.png';
import bedroomImg from '../assets/deluxe_bedroom_ai.png';
import exteriorImg from '../assets/exterior_facelift_ai.png';

const Projects = () => {
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Construction', 'Interior Design', 'Renovation'];

  const projectsData = [
    {
      id: 1,
      title: 'Standard Residential Build',
      location: 'Civil Lines, Delhi',
      category: 'Construction',
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1000'
    },
    {
      id: 2,
      title: 'Modular Kitchen Setup',
      location: 'DLF Phase 3, Gurugram',
      category: 'Interior Design',
      image: kitchenImg
    },
    {
      id: 3,
      title: 'Deluxe Bedroom Design',
      location: 'Patna, Bihar',
      category: 'Interior Design',
      image: bedroomImg
    },
    {
      id: 4,
      title: 'Commercial Office Build',
      location: 'Sector 18, Noida',
      category: 'Construction',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1000'
    },
    {
      id: 5,
      title: 'Bathroom Remodeling',
      location: 'South Extension, Delhi',
      category: 'Renovation',
      image: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&q=80&w=1000'
    },
    {
      id: 6,
      title: 'Home Exterior Facelift',
      location: 'Bodh Gaya, Bihar',
      category: 'Renovation',
      image: exteriorImg
    }
  ];

  const filteredProjects = filter === 'All'
    ? projectsData
    : projectsData.filter(project => project.category === filter);

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-dark text-white py-16 text-center">
        <h1 className="text-5xl font-extrabold mb-4">Our Projects</h1>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto px-4">
          Explore our portfolio of premium residential, commercial, and renovation projects delivered with precision.
        </p>
        
        {/* Project Statistics Badges */}
        <div className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4">
          <div className="bg-primary/10 border border-primary/30 px-6 py-3 rounded-full flex items-center shadow-lg">
            <span className="text-primary font-extrabold text-2xl mr-2">180+</span>
            <span className="text-gray-200 font-semibold tracking-wide text-sm uppercase">Commercial Projects</span>
          </div>
          <div className="bg-primary/10 border border-primary/30 px-6 py-3 rounded-full flex items-center shadow-lg">
            <span className="text-primary font-extrabold text-2xl mr-2">70+</span>
            <span className="text-gray-200 font-semibold tracking-wide text-sm uppercase">Residential Projects</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">

        {/* Category Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((cat, index) => (
            <button
              key={index}
              onClick={() => setFilter(cat)}
              className={`px-8 py-3 rounded-full font-bold transition-all duration-300 ${filter === cat
                  ? 'bg-primary text-dark shadow-lg scale-105'
                  : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-100'
                }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry / Grid Photo Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="relative group rounded-2xl overflow-hidden shadow-md cursor-pointer h-80 md:h-96 w-full"
            >
              {/* Main Image */}
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
              />

              {/* Glassmorphism Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">

                <span className="inline-block bg-primary text-dark text-xs font-bold uppercase tracking-wider py-1 px-3 rounded-full mb-3 self-start">
                  {project.category}
                </span>

                <h3 className="text-2xl font-bold text-white mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  {project.title}
                </h3>

                <div className="flex items-center justify-between translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">
                  <div className="flex items-center text-gray-300">
                    <MapPin size={16} className="mr-1 text-primary" />
                    <span className="text-sm">{project.location}</span>
                  </div>
                  <div className="bg-white/20 p-2 rounded-full backdrop-blur-sm hover:bg-primary transition-colors hover:text-dark text-white">
                    <ArrowUpRight size={20} />
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* Empty State fallback */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-20">
            <p className="text-2xl text-gray-500 font-bold">No projects found in this category yet.</p>
          </div>
        )}

      </div>
    </div>
  );
};

export default Projects;
