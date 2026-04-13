import React from 'react';
import { ArrowRight, HardHat, Ruler, Building, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import heroImg from '../assets/hero.png';

const Hero = () => {
  return (
    <section className="relative bg-dark pt-24 pb-32 flex items-center min-h-[85vh] overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImg} 
          alt="Modern Construction" 
          className="w-full h-full object-cover object-center opacity-40 animate-pulse-slow"
        />
        {/* Sleek Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-dark via-dark/80 to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          <div className="inline-flex items-center space-x-2 bg-primary/20 border border-primary/50 text-primary px-4 py-2 rounded-full mb-6 animate-fade-in-up">
            <HardHat size={18} />
            <span className="text-sm font-bold tracking-widest uppercase">Premium Construction Services</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight mb-6 leading-tight drop-shadow-lg">
            Building Your Vision, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-yellow-200">
              Securing Your Future.
            </span>
          </h1>
          
          <p className="text-lg md:text-2xl text-gray-300 mb-10 max-w-2xl font-light leading-relaxed border-l-4 border-primary pl-6">
            We deliver uncompromising quality in residential, commercial, and industrial construction. Driven by engineering excellence and perfection.
          </p>
          
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
            <Link to="/projects" className="bg-primary hover:bg-yellow-400 text-dark font-bold py-4 px-10 rounded-full flex items-center justify-center transition-all duration-300 transform hover:-translate-y-1 hover:shadow-[0_10px_40px_-10px_rgba(251,191,36,0.6)]">
              View Our Work <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link to="/contact" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-dark font-bold py-4 px-10 rounded-full transition-all duration-300 flex items-center justify-center backdrop-blur-sm hover:shadow-2xl">
              Get an Estimate
            </Link>
          </div>

          {/* Mini Trust Highlights */}
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-white/20 pt-8">
            <div className="flex items-center text-gray-300">
              <CheckCircle className="text-primary mr-3 h-6 w-6" />
              <span className="font-semibold">Timely Delivery</span>
            </div>
            <div className="flex items-center text-gray-300">
              <Ruler className="text-primary mr-3 h-6 w-6" />
              <span className="font-semibold">Precision Engineering</span>
            </div>
            <div className="flex items-center text-gray-300">
              <Building className="text-primary mr-3 h-6 w-6" />
              <span className="font-semibold">Commercial & Residential</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
