import React from 'react';
import { Trophy, Users, Clock, ThumbsUp } from 'lucide-react';

const StatsBanner = () => {
  const stats = [
    { id: 1, number: "10+", label: "Years Experience", icon: <Clock className="h-8 w-8 text-dark mb-4" /> },
    { id: 2, number: "250+", label: "Projects Completed", icon: <Trophy className="h-8 w-8 text-dark mb-4" /> },
    { id: 3, number: "3", label: "Core Directors", icon: <Users className="h-8 w-8 text-dark mb-4" /> },
    { id: 4, number: "100%", label: "Client Satisfaction", icon: <ThumbsUp className="h-8 w-8 text-dark mb-4" /> },
  ];

  return (
    <div className="bg-primary relative z-20 shadow-2xl -mt-10 mx-4 md:mx-auto md:max-w-6xl rounded-2xl overflow-hidden">
      <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 divide-dark/10 md:divide-x border border-dark/5">
        {stats.map((stat) => (
          <div key={stat.id} className="p-8 flex flex-col items-center justify-center text-center hover:bg-yellow-400 transition-colors duration-300 group">
            <div className="transform group-hover:scale-110 transition-transform duration-300">
              {stat.icon}
            </div>
            <h4 className="text-4xl md:text-5xl font-extrabold text-dark mb-2">{stat.number}</h4>
            <p className="font-bold text-dark/80 tracking-wide uppercase text-sm">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StatsBanner;
