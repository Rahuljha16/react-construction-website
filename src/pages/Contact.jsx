import React from 'react';
import { Phone, Mail, MapPin, ArrowRight, Globe } from 'lucide-react';
import contactBg from '../assets/exterior_facelift_ai.png';

const Contact = () => {
  return (
    <div className="bg-dark flex-grow min-h-screen font-sans selection:bg-primary selection:text-dark">
      
      {/* Hero Section with Parallax-esque Background */}
      <div className="relative h-[40vh] md:h-[50vh] overflow-hidden flex items-center justify-center">
        <img 
          src={contactBg} 
          alt="Luxury Architecture" 
          className="absolute inset-0 w-full h-full object-cover object-center opacity-40 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark/20 via-dark/60 to-dark"></div>
        
        <div className="relative z-10 text-center px-4">
          <span className="text-primary font-bold tracking-[0.3em] uppercase text-sm mb-4 block">Get In Touch</span>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tighter italic">
            CONTACT <span className="text-primary">US</span>
          </h1>
          <div className="h-1.5 w-24 bg-primary mx-auto rounded-full shadow-[0_0_15px_rgba(255,215,0,0.5)]"></div>
        </div>
      </div>

      <div className="container mx-auto px-4 -mt-20 md:-mt-32 pb-24 relative z-20">
        <div className="max-w-5xl mx-auto">
          
          {/* Main Glassmorphism Container */}
          <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-[2.5rem] shadow-2xl overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              
              {/* Vertical Title Bar (Desktop Only) */}
              <div className="hidden lg:flex lg:col-span-1 bg-primary items-center justify-center [writing-mode:vertical-lr] rotate-180 py-12">
                <span className="text-dark font-black tracking-widest uppercase text-2xl">NEXTHAUS BUILDERS</span>
              </div>

              {/* Contact Info Content */}
              <div className="lg:col-span-11 p-8 md:p-16">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                  
                  {/* Left Side: Large CTA */}
                  <div>
                    <h2 className="text-5xl md:text-6xl font-black text-white mb-8 leading-tight">
                      Let's Build <br/>
                      Something <br/>
                      <span className="text-primary underline decoration-4 underline-offset-8">Iconic</span>.
                    </h2>
                    <p className="text-gray-400 text-lg leading-relaxed mb-10">
                      Based in the heart of the national capital region, we combine architectural vision with structural precision. Your dream project deserves a foundation built on trust and engineering excellence.
                    </p>
                    
                    {/* Social Quick Links */}
                    <div className="flex space-x-6 text-gray-500">
                      <a href="#" className="hover:text-primary transition-colors"><Globe size={24}/></a>
                      <a href="#" className="hover:text-primary transition-colors"><Globe size={24}/></a>
                      <a href="#" className="hover:text-primary transition-colors"><Globe size={24}/></a>
                    </div>
                  </div>

                  {/* Right Side: Interactive Cards */}
                  <div className="space-y-6">
                    
                    {/* Phone Card */}
                    <a href="tel:+918349214614" className="group block p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-primary/50 hover:bg-white/10 transition-all duration-300">
                      <div className="flex items-center">
                        <div className="h-14 w-14 rounded-xl bg-primary/20 flex items-center justify-center group-hover:bg-primary group-hover:text-dark text-primary transition-all duration-300">
                          <Phone size={28} />
                        </div>
                        <div className="ml-6">
                          <p className="text-xs font-bold text-primary uppercase tracking-widest mb-1">Direct Line</p>
                          <h4 className="text-xl md:text-2xl font-black text-white">+91 8349214614</h4>
                        </div>
                        <ArrowRight className="ml-auto text-white/20 group-hover:text-primary group-hover:translate-x-2 transition-all" />
                      </div>
                    </a>

                    {/* Email Card */}
                    <a href="mailto:nexthausbuilderspvtltd@gmail.com" className="group block p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-primary/50 hover:bg-white/10 transition-all duration-300">
                      <div className="flex items-center">
                        <div className="h-14 w-14 rounded-xl bg-primary/20 flex items-center justify-center group-hover:bg-primary group-hover:text-dark text-primary transition-all duration-300">
                          <Mail size={28} />
                        </div>
                        <div className="ml-6">
                          <p className="text-xs font-bold text-primary uppercase tracking-widest mb-1">Business Inquiry</p>
                          <h4 className="text-lg md:text-xl font-black text-white break-all">nexthausbuilderspvtltd@gmail.com</h4>
                        </div>
                        <ArrowRight className="ml-auto text-white/20 group-hover:text-primary group-hover:translate-x-2 transition-all" />
                      </div>
                    </a>

                    {/* Location Card */}
                    <div className="p-6 rounded-2xl bg-white/5 border border-white/5">
                      <div className="flex items-start">
                        <div className="h-14 w-14 rounded-xl bg-primary/20 flex items-center justify-center text-primary">
                          <MapPin size={28} />
                        </div>
                        <div className="ml-6">
                          <p className="text-xs font-bold text-primary uppercase tracking-widest mb-1">Operations</p>
                          <h4 className="text-xl font-black text-white leading-snug">
                            NCR Territory <br/>
                            & Bihar Region
                          </h4>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Footer Quote */}
          <div className="mt-16 text-center">
            <p className="text-gray-600 font-medium tracking-widest uppercase text-xs">
              "We don't just build structures, we build legacies."
            </p>
          </div>

        </div>
      </div>

    </div>
  );
};

export default Contact;
