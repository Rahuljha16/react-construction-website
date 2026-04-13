import React from 'react';
import { Home, Building2, Hammer, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const ServicesOverview = () => {
  const topServices = [
    {
      title: 'Residential Construction',
      description: 'Custom home building and luxury developments tailored seamlessly to your family.',
      icon: <Home className="h-10 w-10 text-primary mb-4" />
    },
    {
      title: 'Commercial Projects',
      description: 'Scalable office spaces and retail fronts engineered to maximize your business.',
      icon: <Building2 className="h-10 w-10 text-primary mb-4" />
    },
    {
      title: 'Remodeling & Renovation',
      description: 'Breathe new life into your existing properties with our modern high-end upgrades.',
      icon: <Hammer className="h-10 w-10 text-primary mb-4" />
    }
  ];

  return (
    <section className="py-20 px-4 bg-white relative">
      <div className="container mx-auto text-center">
        <h2 className="text-4xl font-bold text-dark mb-4">Our Core Expertise</h2>
        <div className="h-1 w-20 bg-primary mx-auto mb-12 rounded"></div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 text-left">
          {topServices.map((service, index) => (
            <div key={index} className="bg-gray-50 p-8 rounded-lg shadow-sm hover:shadow-md transition border border-gray-100">
              {service.icon}
              <h3 className="text-2xl font-bold text-dark mb-3">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>

        <Link to="/services" className="inline-flex items-center bg-dark hover:bg-gray-800 text-white font-bold py-3 px-8 rounded transition shadow-lg">
          View All 9 Services <ArrowRight className="ml-2 h-5 w-5 text-primary" />
        </Link>
      </div>
    </section>
  );
};

export default ServicesOverview;
