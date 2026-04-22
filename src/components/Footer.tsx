import { Link } from 'react-router-dom';
import { Share2, ThumbsUp, Camera } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0A0A0A] border-[#2D2D2D] border-t-[1px]">
      <div className="w-full max-w-[1280px] mx-auto px-8 py-12 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-4">
          <div className="text-lg font-bold text-gray-300 uppercase tracking-tighter">SURESH MECHANIC WORKS</div>
          <p className="text-gray-500 text-xs leading-relaxed">
            The gold standard for motorcycle maintenance in Vizag. Engineered for performance and reliability across Madhurawada.
          </p>
          <p className="text-[#a04100] font-bold text-[10px] uppercase tracking-widest">Est. 2009 | Madhurawada Hub</p>
        </div>

        <div className="flex flex-col space-y-3">
          <p className="text-white font-bold text-xs uppercase tracking-widest mb-2 border-l-2 border-primary-container pl-3">Expert Services</p>
          <Link to="/services" className="text-xs uppercase tracking-tight text-gray-500 hover:text-primary-container transition-colors">Emergency Bike Service</Link>
          <Link to="/services" className="text-xs uppercase tracking-tight text-gray-500 hover:text-primary-container transition-colors">Royal Enfield Specialist</Link>
          <Link to="/services" className="text-xs uppercase tracking-tight text-gray-500 hover:text-primary-container transition-colors">Yamaha & KTM Tuning</Link>
          <Link to="/services" className="text-xs uppercase tracking-tight text-gray-500 hover:text-primary-container transition-colors">Premium Engine Overhaul</Link>
        </div>

        <div className="flex flex-col space-y-3">
          <p className="text-white font-bold text-xs uppercase tracking-widest mb-2 border-l-2 border-primary-container pl-3">Quick Links</p>
          <Link to="/gallery" className="text-xs uppercase tracking-tight text-gray-500 hover:text-primary-container transition-colors">Workshop Gallery</Link>
          <Link to="/contact" className="text-xs uppercase tracking-tight text-gray-500 hover:text-primary-container transition-colors">Contact & Location</Link>
          <Link to="/contact" className="text-xs uppercase tracking-tight text-gray-500 hover:text-primary-container transition-colors">Book Service</Link>
          <Link to="/contact" className="text-xs uppercase tracking-tight text-gray-500 hover:text-primary-container transition-colors">SEO Performance Hub</Link>
        </div>

        <div className="flex flex-col space-y-4">
          <p className="text-white font-bold text-xs uppercase tracking-widest mb-2 border-l-2 border-primary-container pl-3">Follow The Shop</p>
          <div className="flex space-x-6">
            <a href="https://wa.me/919885668758" target="_blank" rel="noopener noreferrer">
              <Share2 className="w-5 h-5 text-gray-500 hover:text-primary-container cursor-pointer transition-colors" />
            </a>
            <a href="https://wa.me/919885668758" target="_blank" rel="noopener noreferrer">
              <ThumbsUp className="w-5 h-5 text-gray-500 hover:text-primary-container cursor-pointer transition-colors" />
            </a>
            <Link to="/gallery">
              <Camera className="w-5 h-5 text-gray-500 hover:text-primary-container cursor-pointer transition-colors" />
            </Link>
          </div>
          <div className="pt-4">
             <p className="text-[10px] text-gray-600 uppercase">CRAFTED FOR PERFORMANCE • VIZAG, INDIA</p>
          </div>
        </div>
      </div>
      <div className="border-t border-[#2D2D2D] py-8">
        <div className="w-full max-w-[1280px] mx-auto px-8 text-center text-[10px] uppercase font-bold tracking-widest text-gray-500">
          © 2024 SURESH MECHANIC WORKS - BEST BIKE MECHANIC IN VIZAG. ALL RIGHTS RESERVED.
        </div>
      </div>
    </footer>
  );
}
