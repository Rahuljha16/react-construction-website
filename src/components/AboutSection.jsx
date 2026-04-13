import React, { useState } from 'react';
import { Phone, Award } from 'lucide-react';

const AboutSection = () => {
  const [showTeam, setShowTeam] = useState(false);

  const teamMembers = [
    {
      name: "Deepak Jha",
      role: "Director & Civil Engineer",
      experience: "10+ years",
      phone: "+91 8349214614"
    },
    {
      name: "Dheeraj Chaudhary",
      role: "Director & Civil Engineer",
      experience: "10+ years",
      phone: "+91 8825300906"
    }
  ];

  return (
    <section className="py-20 px-4 bg-gray-50">
      <div className="container mx-auto">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-dark mb-6">About NEXTHAUS</h2>
          <div className="h-1 w-20 bg-primary mx-auto mb-8 rounded"></div>
          
          <p className="text-lg text-gray-700 leading-relaxed mb-6 font-medium">
            Nexthaus is a premier construction firm dedicated to turning visions into reality through excellence in engineering and design. Specializing in residential, commercial, and industrial projects, we pride ourselves on delivering high-quality craftsmanship, structural integrity, and timely project completion.
          </p>
          
          <p className="text-lg text-gray-700 leading-relaxed mb-6 font-medium">
            Led by <span className="text-dark font-bold">Deepak Jha</span> and <span className="text-dark font-bold">Dheeraj Chaudhary</span>, our team combines traditional expertise with modern innovation to build spaces that are durable, functional, and aesthetically superior.
          </p>
          
          <p className="text-xl text-dark font-bold italic mt-8 border-l-4 border-primary pl-6 py-2 text-left bg-white shadow-sm inline-block rounded-r-lg mb-10 w-full">
            "At Nexthaus, we don't just build structures, we build trust and long-lasting foundations for your future."
          </p>

          <button 
            onClick={() => setShowTeam(!showTeam)}
            className="bg-dark text-white hover:bg-gray-800 font-bold py-3 px-8 rounded transition shadow-lg mt-4"
          >
            {showTeam ? "Hide Team Details" : "Show Team Details"}
          </button>

          {/* Expandable Team Grid */}
          <div className={`transition-all duration-500 overflow-hidden ${showTeam ? 'max-h-[1000px] opacity-100 mt-10' : 'max-h-0 opacity-0'}`}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              {teamMembers.map((member, index) => (
                <div key={index} className="bg-white p-6 rounded-lg shadow-md border-t-4 border-primary">
                  <h3 className="text-2xl font-bold text-dark mb-1">{member.name}</h3>
                  <p className="text-primary font-semibold mb-4">{member.role}</p>
                  <div className="flex items-center space-x-2 text-gray-600 mb-2">
                    <Award size={18} className="text-gray-400"/>
                    <span>{member.experience} Experience</span>
                  </div>
                  <div className="flex items-center space-x-2 text-gray-600">
                    <Phone size={18} className="text-gray-400"/>
                    <a href={`tel:${member.phone.replace(/\s+/g, '')}`} className="hover:text-primary transition">{member.phone}</a>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;
