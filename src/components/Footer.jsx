import React from 'react';
import { Link } from 'react-router-dom';
import { HardHat, Phone, Mail, MapPin, Globe } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-dark text-white pt-16 pb-8 border-t-[8px] border-primary">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-2 text-2xl font-bold mb-6 hover:text-primary transition">
              <HardHat className="text-primary h-8 w-8" />
              <span>NEXTHAUS <span className="text-primary">BUILDERS</span></span>
            </Link>
            <p className="text-gray-400 leading-relaxed text-sm">
              Premier construction firm dedicated to turning visions into reality through excellence in engineering and design. We build trust and foundations for your future.
            </p>
            <div className="flex space-x-4 pt-4">
              <a href="#" className="h-10 w-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary hover:text-dark transition">
                <Globe size={20} />
              </a>
              <a href="#" className="h-10 w-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary hover:text-dark transition">
                <Globe size={20} />
              </a>
              <a href="#" className="h-10 w-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary hover:text-dark transition">
                <Globe size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-bold mb-6 text-white tracking-wide border-b border-gray-700 pb-2 inline-block">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link to="/" className="text-gray-400 hover:text-primary transition flex items-center"><span className="text-primary mr-2">›</span> Home</Link></li>
              <li><Link to="/about" className="text-gray-400 hover:text-primary transition flex items-center"><span className="text-primary mr-2">›</span> Company Profile</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-primary transition flex items-center"><span className="text-primary mr-2">›</span> Our Services</Link></li>
              <li><Link to="/projects" className="text-gray-400 hover:text-primary transition flex items-center"><span className="text-primary mr-2">›</span> Project Portfolio</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-primary transition flex items-center"><span className="text-primary mr-2">›</span> Contact Us</Link></li>
            </ul>
          </div>

          {/* Core Services */}
          <div>
            <h4 className="text-xl font-bold mb-6 text-white tracking-wide border-b border-gray-700 pb-2 inline-block">Our Services</h4>
            <ul className="space-y-3">
              <li className="text-gray-400">Residential Construction</li>
              <li className="text-gray-400">Commercial Buildings</li>
              <li className="text-gray-400">Interior & Exterior Renovation</li>
              <li className="text-gray-400">Modular Kitchen Setup</li>
              <li className="text-gray-400">Architecture & 3D Elevation</li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-xl font-bold mb-6 text-white tracking-wide border-b border-gray-700 pb-2 inline-block">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="text-primary h-5 w-5 mr-3 mt-1 flex-shrink-0" />
                <span className="text-gray-400 text-sm">Serving Delhi, Gurugram, Noida, and Bihar Regions</span>
              </li>
              <li className="flex items-center">
                <Phone className="text-primary h-5 w-5 mr-3 flex-shrink-0" />
                <a href="tel:+918349214614" className="text-gray-400 hover:text-white transition font-bold">+91 8349214614</a>
              </li>
              <li className="flex items-center">
                <Phone className="text-primary h-5 w-5 mr-3 flex-shrink-0" />
                <a href="tel:+918825300906" className="text-gray-400 hover:text-white transition font-bold">+91 8825300906</a>
              </li>
              <li className="flex items-center">
                <Mail className="text-primary h-5 w-5 mr-3 flex-shrink-0" />
                <a href="mailto:nexthausbuilderspvtltd@gmail.com" className="text-gray-400 hover:text-white transition">nexthausbuilderspvtltd@gmail.com</a>
              </li>
            </ul>
          </div>

        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-gray-800 text-center text-gray-500 text-sm flex flex-col md:flex-row justify-between items-center">
          <p>© {new Date().getFullYear()} NEXTHAUS BUILDERS. All Rights Reserved.</p>
          <div className="mt-4 md:mt-0 space-x-4">
            <a href="#" className="hover:text-white transition">Privacy Policy</a>
            <a href="#" className="hover:text-white transition">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
