import { motion } from 'motion/react';
import { Settings, Wrench, Gauge, ArrowRight, MapPin, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const SPECIALIZATIONS = [
  {
    id: '01',
    title: 'Engine Work',
    desc: 'Complete engine overhauls, piston replacement, and precision timing adjustments for all premium bike brands.',
    icon: <Wrench className="w-8 h-8" />,
    action: 'LEARN MORE'
  },
  {
    id: '02',
    title: 'General Service',
    desc: 'Comprehensive 40-point diagnostic check, oil change, filter cleaning, and full brake calibration.',
    icon: <Settings className="w-8 h-8" />,
    action: 'BOOK SLOT'
  },
  {
    id: '03',
    title: 'Performance Tuning',
    desc: 'ECU remapping, suspension tuning, and aftermarket part integration for maximum track and road performance.',
    icon: <Gauge className="w-8 h-8" />,
    action: 'UPGRADE NOW'
  },
];

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            alt="Premium Motorcycle Workshop"
            className="w-full h-full object-cover opacity-60"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCHiVDGs1KqAfyg1YW-a9Fvooj7Ja8aY-OnzcWCTcCM93rhhYU8z9rdxW2OjerqQY13h1jP5pzJyif_KEjvclPwbzgwFd0dYZFGwTVFVk6vzaUnnLrYs_ogT2-55KqoLLzmkeVB5XvBvcvbLyj3r3r0hr0WkDU9esuxGHMT8meDJ4ADnn_6-j_Po5KVMta2fEKWShYHc_Si7XLBqkTVTtaRPlXXtEodHPf07C7cTbneIJKmfNplwtaX_xObzPfTwITMG1qa-X2_0rY"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent"></div>
        </div>
        <div className="w-full max-w-[1280px] mx-auto px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <div className="flex items-center space-x-4 mb-4">
              <span className="w-12 h-px bg-primary-container"></span>
              <span className="text-primary-container font-extrabold uppercase tracking-[0.3em] text-xs">Precision Engineering</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-white uppercase leading-[0.9] mb-8">
              BEST BIKE MECHANIC IN <span className="text-primary-container italic">MADHURAWADA</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-xl font-normal leading-relaxed">
              Experience world-class diagnostic and repair services for premium motorcycles. We specialize in Royal Enfield, Yamaha, and KTM high-performance tuning in the heart of Vizag.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="https://wa.me/919885668758?text=Hello%20Suresh%20Mechanic%20Works,%20I'd%20like%20to%20inquire%20about%20a%20service%20for%20my%20bike."
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary-container text-white text-lg font-black px-10 py-5 uppercase tracking-tighter hover:bg-white hover:text-black transition-all orange-glow"
              >
                WhatsApp Now
              </a>
              <Link
                to="/services"
                className="border border-white/20 bg-white/5 backdrop-blur-md text-white text-lg font-black px-10 py-5 uppercase tracking-tighter hover:bg-white hover:text-black transition-all"
              >
                View Services
              </Link>
            </div>
          </motion.div>
        </div>
        
        <div className="absolute bottom-10 right-10 hidden lg:block opacity-10">
          <div className="flex flex-col items-end space-y-0 leading-none">
            <span className="text-8xl font-black text-white uppercase select-none">PERFORMANCE</span>
            <span className="text-8xl font-black text-white uppercase select-none">EXCELLENCE</span>
          </div>
        </div>
      </section>

      {/* Master Mechanic Section */}
      <section className="py-24 bg-surface border-y border-[#2D2D2D] relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none carbon-texture"></div>
        <div className="w-full max-w-[1280px] mx-auto px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <div className="absolute -inset-4 border border-primary-container/30 translate-x-4 translate-y-4 -z-10"></div>
              <div className="aspect-square w-full max-w-md mx-auto lg:mx-0 border-4 border-[#2D2D2D] machined-border overflow-hidden bg-surface-container">
                <img
                  alt="Master Mechanic Suresh"
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida/ADBb0uiurrQ_w3yOgCOxghvvImL49BbQJGJRPgb1YjCOtOYm1QWGPFIvesEsbmqeJaPTpAfNfwnGO7OUsZALvv_pp5kBQSE0rBGjdcJntntImK7yBsqmQkQSt0NrtYKaOf8aLECixhpr0OKLt0NVhjoB3-g7pvAXb-C1XF4rp1AxvZWiPKS3OGAnrZVJmQ40XwY11heXOPUsMQ2utXMUPR-y7FrHcRyP0LlG7OX3P2bsYbfGvTWUWt58EaoZyYBfPA4gEfm638GdYg1u"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-primary-container p-6">
                <div className="text-black font-black text-4xl italic leading-none">15+</div>
                <div className="text-black font-bold text-[10px] uppercase tracking-[0.1em]">Years Experience</div>
              </div>
            </div>

            <div>
              <div className="flex items-center space-x-4 mb-6">
                <span className="w-12 h-px bg-primary-container"></span>
                <span className="text-primary-container font-extrabold uppercase tracking-[0.2em] text-xs">The Expert Behind The Machine</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-black text-white uppercase mb-8">MEET THE <br /> <span className="text-primary-container">MASTER MECHANIC</span></h2>
              <div className="space-y-6">
                <p className="text-lg text-gray-300 leading-relaxed font-medium">
                  With over 15 years of hands-on experience in the heart of Vizag, <span className="text-white font-black italic">SURESH</span> has built a reputation for excellence that riders across Andhra Pradesh trust.
                </p>
                <p className="text-base text-gray-400 font-normal">
                  His deep-rooted passion for premium machinery drives him to master every nuance of <span className="text-white font-bold italic underline decoration-primary-container">Royal Enfield</span> thumps and <span className="text-white font-bold italic underline decoration-primary-container">KTM</span> performance curves. At Suresh Mechanic Works, quality isn't just a promise; it's a commitment to your safety and your bike's soul.
                </p>
              </div>
              <div className="mt-12 pt-10 border-t border-[#2D2D2D] flex flex-wrap gap-10">
                <div>
                  <span className="text-gray-600 text-[10px] font-black uppercase tracking-widest block mb-2">Specialty</span>
                  <span className="text-white font-bold uppercase text-sm tracking-tighter">Premium Tuning</span>
                </div>
                <div>
                  <span className="text-gray-600 text-[10px] font-black uppercase tracking-widest block mb-2">Location</span>
                  <span className="text-white font-bold uppercase text-sm tracking-tighter">Madhurawada, Vizag</span>
                </div>
                <div>
                  <span className="text-gray-600 text-[10px] font-black uppercase tracking-widest block mb-2">Heritage</span>
                  <span className="text-white font-bold uppercase text-sm tracking-tighter">Est. 2009</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specializations Section */}
      <section className="py-24 industrial-grid relative">
        <div className="w-full max-w-[1280px] mx-auto px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div>
              <h2 className="text-4xl font-black text-white uppercase mb-2 tracking-tighter">Our Specializations</h2>
              <p className="text-gray-500 font-bold uppercase tracking-[0.2em] text-xs">Expert Bike Repair in Madhurawada</p>
            </div>
            <div className="h-0.5 flex-grow bg-[#2D2D2D] mx-10 hidden md:block opacity-30"></div>
            <span className="text-primary-container font-black italic text-5xl opacity-80">01 //</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SPECIALIZATIONS.map((service, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -10 }}
                className="group relative bg-[#1A1A1A] p-10 border border-[#2D2D2D] machined-border hover:border-primary-container hover:orange-glow transition-all duration-300"
              >
                <div className="absolute top-0 right-0 p-6 text-gray-800 group-hover:text-primary-container transition-colors">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-black text-white uppercase mb-4 tracking-tight">{service.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-8 font-medium">
                  {service.desc}
                </p>
                <Link to="/contact" className="flex items-center space-x-3 text-primary-container font-black text-xs tracking-widest group-hover:translate-x-2 transition-transform">
                  <span>{service.action}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Expertise Rolling Ticker */}
      <section className="py-6 bg-black border-y border-primary-container/30 overflow-hidden relative">
        {/* Glow Effects */}
        <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-black to-transparent z-10"></div>
        <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-black to-transparent z-10"></div>
        
        <div className="flex whitespace-nowrap">
          <motion.div 
            animate={{ x: [0, -1035] }}
            transition={{ 
              duration: 20, 
              repeat: Infinity, 
              ease: "linear" 
            }}
            className="flex items-center space-x-12 pr-12"
          >
            {[
              { name: 'ROYAL ENFIELD', color: 'text-[#DA291C]' },
              { name: 'YAMAHA', color: 'text-[#2D2D2D] hover:text-[#0034AD]' },
              { name: 'KTM', color: 'text-[#FF6600]' },
              { name: 'HONDA', color: 'text-[#FF0000]' },
              { name: 'BAJAJ', color: 'text-[#00529B]' },
              { name: 'HERO', color: 'text-[#E21E26]' },
              { name: 'BMW MOTORRAD', color: 'text-[#0066B3]' },
              { name: 'DUCATI', color: 'text-[#CE1126]' },
            ].map((brand, i) => (
              <div key={i} className="flex items-center space-x-12">
                <span className={`text-3xl font-black italic tracking-tighter ${brand.color} transition-all duration-300 drop-shadow-[0_0_8px_rgba(255,255,255,0.1)]`}>
                  {brand.name}
                </span>
                <span className="w-2 h-2 bg-primary-container rotate-45"></span>
              </div>
            ))}
            {/* Duplicate for seamless loop */}
            {[
              { name: 'ROYAL ENFIELD', color: 'text-[#DA291C]' },
              { name: 'YAMAHA', color: 'text-[#2D2D2D] hover:text-[#0034AD]' },
              { name: 'KTM', color: 'text-[#FF6600]' },
              { name: 'HONDA', color: 'text-[#FF0000]' },
              { name: 'BAJAJ', color: 'text-[#00529B]' },
              { name: 'HERO', color: 'text-[#E21E26]' },
              { name: 'BMW MOTORRAD', color: 'text-[#0066B3]' },
              { name: 'DUCATI', color: 'text-[#CE1126]' },
            ].map((brand, i) => (
              <div key={`dup-${i}`} className="flex items-center space-x-12">
                <span className={`text-3xl font-black italic tracking-tighter ${brand.color} transition-all duration-300`}>
                  {brand.name}
                </span>
                <span className="w-2 h-2 bg-primary-container rotate-45"></span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 carbon-texture relative border-b border-[#2D2D2D]">
        <div className="w-full max-w-[1280px] mx-auto px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div>
                   <span className="inline-block bg-primary-container/10 border border-primary-container text-primary-container px-4 py-1 text-[10px] font-black uppercase mb-6 tracking-widest">Local Workshop</span>
                   <h2 className="text-5xl md:text-6xl font-black text-white uppercase leading-[1.1] mb-10">Located in the heart of <span className="text-primary-container italic">Madhurawada</span></h2>
                   <div className="space-y-8 mb-12">
                       <div className="flex items-start space-x-6">
                           <MapPin className="w-6 h-6 text-primary-container flex-shrink-0 mt-1" />
                           <div>
                               <p className="text-white font-black text-sm uppercase tracking-tighter mb-2">Our Address</p>
                               <p className="text-gray-400 font-medium text-base">Suresh Mechanic Works, Main Road, Madhurawada, Visakhapatnam, Andhra Pradesh 530041</p>
                           </div>
                       </div>
                       <div className="flex items-start space-x-6">
                           <Clock className="w-6 h-6 text-primary-container flex-shrink-0 mt-1" />
                           <div>
                               <p className="text-white font-black text-sm uppercase tracking-tighter mb-2">Business Hours</p>
                               <p className="text-gray-400 font-medium text-base">Mon - Sat: 09:00 AM - 08:30 PM | Sun: Emergency Support</p>
                           </div>
                       </div>
                   </div>
                   <a 
                     href="https://maps.app.goo.gl/qUYMLyxcZxd8fTR77" 
                     target="_blank" 
                     rel="noopener noreferrer"
                     className="inline-flex items-center space-x-4 bg-white text-black px-10 py-5 text-lg font-black uppercase hover:bg-primary-container hover:text-white transition-all transform hover:-translate-y-1"
                   >
                       <span>Open in Google Maps</span>
                       <ArrowRight className="w-6 h-6" />
                   </a>
                </div>
                <div className="relative group">
                    <div className="absolute -inset-4 border border-primary-container/20 translate-x-4 translate-y-4 -z-10 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform"></div>
                    <div className="aspect-video w-full bg-surface-container border border-[#2D2D2D] overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700">
                        <img 
                            src="https://lh3.googleusercontent.com/aida/ADBb0ugGl2QWPMOa1ieQCp6UDFgKUJcGxkimEq6S2kUzJEb-qGjK0cmzm8IuIFwy9vBJpXp8QT4Z8JuIccG2AvSGXNAh5g7hzowVEa2MUehgXz3VvdXuc3Fu3ypExUM5NvW4fyw0PejrbfnRjL_SvfM56omI7Ko-63o-B51LTgR_SZvqtxMfjiy26VopNDE_N2xR_hDoK0DTGdEFH-m1icXQcP85FLzJYNE95pFRicr8I7XX2SHns5A_H3WpYQY6nSHpj6Yop3qeuHeWbg" 
                            alt="Suresh Mechanic Works Map Location Vizag"
                            className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-[2s]"
                        />
                    </div>
                </div>
            </div>
        </div>
      </section>
    </div>
  );
}
