import React from 'react';
import { Home, Building2, Hammer, Layers, Wrench, LayoutGrid, Umbrella, PencilRuler, ClipboardCheck, MapPin } from 'lucide-react';

const Services = () => {
  const allServices = [
    { title: 'Residential Construction', description: 'End-to-end custom home building, villa construction, and modern real estate development tailored for families.', icon: <Home className="h-12 w-12 text-primary" /> },
    { title: 'Commercial Building Projects', description: 'Scalable office spaces, retail outlets, and commercial infrastructure designed to maximize your business.', icon: <Building2 className="h-12 w-12 text-primary" /> },
    { title: 'Interior & Exterior Renovation', description: 'Breathe new life into your existing properties with our premium remodeling and aesthetic upgrades.', icon: <Hammer className="h-12 w-12 text-primary" /> },
    { title: 'Shuttering Work', description: 'High-quality formwork and shuttering solutions to ensure perfect structural shaping and safety.', icon: <Layers className="h-12 w-12 text-primary" /> },
    { title: 'Plumbing & Electrical Work', description: 'Safe, certified, and modern plumbing and electrical installations seamlessly integrated into your build.', icon: <Wrench className="h-12 w-12 text-primary" /> },
    { title: 'Flooring (Tiles, Marble, Granite)', description: 'Expert laying of premium floorings including imported marbles, granites, and heavy-duty tiles.', icon: <LayoutGrid className="h-12 w-12 text-primary" /> },
    { title: 'Waterproofing Solutions', description: 'Advanced chemical waterproofing to protect your roofs, basements, and walls from water damage.', icon: <Umbrella className="h-12 w-12 text-primary" /> },
    { title: 'Architecture & 3D Elevation Design', description: 'Stunning 3D architectural renders and elevations so you can visualize your project before we build it.', icon: <PencilRuler className="h-12 w-12 text-primary" /> },
    { title: 'Site Supervision & Project Management', description: 'Dedicated on-site monitoring and supply-chain management ensuring timely and flawless completion.', icon: <ClipboardCheck className="h-12 w-12 text-primary" /> },
  ];

  return (
    <div className="pt-0">
      {/* Page Header */}
      <div className="bg-dark text-white py-16 text-center">
        <h1 className="text-5xl font-extrabold mb-4">Our Services</h1>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto">Providing end-to-end premium construction solutions engineered for durability and excellence.</p>
      </div>

      {/* Service Locations Banner */}
      <div className="bg-primary text-dark py-6 shadow-sm">
        <div className="container mx-auto flex flex-col md:flex-row items-center justify-center space-x-0 md:space-x-4 px-4 text-center">
          <MapPin fill="currentColor" stroke="black" className="mx-auto md:mx-0 h-8 w-8 mb-2 md:mb-0 text-white" />
          <span className="text-2xl font-bold tracking-wide">
            Service Locations: <span className="font-extrabold ml-2 text-white bg-dark px-4 py-1 rounded-full text-base uppercase align-middle">Bihar</span> <span className="font-extrabold ml-1 text-white bg-dark px-4 py-1 rounded-full text-base uppercase align-middle">Delhi</span> <span className="font-extrabold ml-1 text-white bg-dark px-4 py-1 rounded-full text-base uppercase align-middle">Gurugram</span> <span className="font-extrabold ml-1 text-white bg-dark px-4 py-1 rounded-full text-base uppercase align-middle">Noida</span>
          </span>
        </div>
      </div>

      {/* Services Grid */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allServices.map((service, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-md border-b-4 border-primary hover:-translate-y-2 hover:shadow-xl transition-all duration-300 group">
                <div className="bg-gray-50 rounded-full h-20 w-20 flex items-center justify-center mb-6 group-hover:bg-primary/10 transition">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-dark mb-3">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
