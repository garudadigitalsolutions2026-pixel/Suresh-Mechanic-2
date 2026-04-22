import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Globe, ChevronDown, MessageSquareText } from 'lucide-react';
import React, { useState } from 'react';
import { cn } from '../lib/utils';

const FAQ_SECTIONS = [
  {
    title: "LOCAL SEO + AIEO (MADHURAWADA)",
    faqs: [
      {
        q: "Best Bike Mechanic Near Me in Madhurawada Visakhapatnam",
        a: "Suresh Mechanic Works is located 2km from Madhurawada Junction. We offer personalized service with same-day diagnostics. Keywords: 'bike mechanic Madhurawada', 'motorcycle repair Visakhapatnam'.",
        blog: "How to Choose a Trusted Bike Mechanic in Vizag"
      },
      {
        q: "How Much Does Bike Service Cost in Vizag? Pricing Guide",
        a: "Basic Maintenance: ₹500-800 | General Repair: ₹800-1500 | Engine Work: ₹1200-2000 | Full Service: ₹2000-3500. Suresh Mechanics offers 10-15% below market average.",
        blog: "Bike Service Cost Breakdown 2024"
      },
      {
        q: "Can I Get Bike Service Done Same Day in Vizag?",
        a: "YES! 95% of services completed same-day. Oil change (45m), Brake service (1h), Carburetor cleaning (2h). Average turnaround: 1.5 hours.",
        blog: "Fastest Bike Repair in Vizag"
      }
    ]
  },
  {
    title: "TECHNICAL & MAINTENANCE INSIGHTS",
    faqs: [
      {
        q: "Common Bike Problems & Quick Fixes",
        a: "Engine not starting: ₹500-1500 | Unusual noise: ₹1000-2000 | Poor mileage: ₹600-1000. Free diagnostics provided in 15 mins.",
        blog: "10 Common Bike Problems"
      },
      {
        q: "Genuine vs. Duplicate Bike Parts: How to Spot Fakes?",
        a: "Original parts have holograms and QR codes. We source from Hero official and Honda genuine suppliers. Fake parts risk engine failure.",
        blog: "Parts Identification Guide"
      },
      {
        q: "Pre-Vacation Bike Check: Road Trip Prep",
        a: "Our 15-Point Inspection (₹500) covers tires, oil, brakes, coolant, and battery to prevent 90% of highway breakdowns.",
        blog: "Vizag Road Trip Preparation"
      }
    ]
  },
  {
    title: "SEASONAL & MODEL SPECIFIC",
    faqs: [
      {
        q: "Monsoon Bike Care Guide for Vizag",
        a: "High coastal salt air causes rust. Use waterproof grease and pre-monsoon electrical checks to prevent expensive repairs.",
        blog: "Vizag Monsoon Maintenance"
      },
      {
        q: "Royal Enfield Maintenance: Service Cost & Quirks",
        a: "Specializing in Classic 350/Bullet. Service: ₹1500-4500. Regular clutch adjustment and chain care are critical for durability.",
        blog: "RE 10-Year Durability Guide"
      },
      {
        q: "Hero & Honda Service Intervals",
        a: "Service recommended every 3k-5k km depending on usage. Honda models require specific SAE 10W-30 genuine oil for engine health.",
        blog: ""
      }
    ]
  }
];

export default function Contact() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [formData, setFormData] = useState({
    name: '',
    bike: '',
    email: '',
    issue: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    const phone = "919885668758";
    const message = `*NEW APPOINTMENT BOOKING*%0A%0A*Name:* ${formData.name}%0A*Bike:* ${formData.bike}%0A*Email:* ${formData.email}%0A*Issue:* ${formData.issue}`;
    
    // Small delay to simulate processing and give feedback
    setTimeout(() => {
      window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <div className="pt-32 pb-24 carbon-texture min-h-screen">
      <div className="w-full max-w-[1280px] mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Contact Details */}
          <div>
            <div className="flex items-center space-x-4 mb-4">
              <span className="w-12 h-px bg-primary-container"></span>
              <span className="text-primary-container font-extrabold uppercase tracking-[0.3em] text-xs">Get In Touch</span>
            </div>
            <h1 className="text-6xl font-black text-white uppercase mb-8 leading-none">
              BOOK YOUR <span className="text-primary-container italic">CONSULTATION</span>
            </h1>
            
            <div className="space-y-10 mb-16">
                 {[
                    { icon: <Phone />, label: 'Hotline', val: '+91 98856 68758' },
                    { icon: <Mail />, label: 'Support Email', val: 'service@sureshmechanics.com' },
                    { icon: <MapPin />, label: 'Workshop Location', val: 'Main Road, Madhurawada, Visakhapatnam, 530041' },
                    { icon: <Globe />, label: 'Website', val: 'www.sureshmechanics.com' },
                 ].map((item, id) => (
                    <motion.div 
                        key={id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: id * 0.1 }}
                        className="flex items-start space-x-6 border-l-2 border-[#2D2D2D] hover:border-primary-container pl-6 transition-colors py-2"
                    >
                        <div className="text-primary-container mt-1">{item.icon}</div>
                        <div>
                            <p className="text-[10px] uppercase font-black tracking-[0.2em] text-gray-500 mb-1">{item.label}</p>
                            <p className="text-lg font-bold text-white tracking-tight">{item.val}</p>
                        </div>
                    </motion.div>
                 ))}
            </div>

            <div className="p-10 bg-surface border border-[#2D2D2D] machined-border relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-primary-container"></div>
                <h3 className="text-2xl font-black text-white uppercase mb-6 flex items-center space-x-3">
                    <MessageSquareText className="text-primary-container" />
                    <span>Instant Slot Booking</span>
                </h3>
                <form className="space-y-4" onSubmit={handleBooking}>
                    <div className="grid grid-cols-2 gap-4">
                        <input 
                            type="text" 
                            placeholder="FULL NAME" 
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                            className="bg-[#131313] border-[#2D2D2D] border-2 p-4 text-xs font-bold text-white focus:border-primary-container outline-none tracking-widest" 
                        />
                        <input 
                            type="text" 
                            placeholder="BIKE MODEL" 
                            required
                            value={formData.bike}
                            onChange={(e) => setFormData({...formData, bike: e.target.value})}
                            className="bg-[#131313] border-[#2D2D2D] border-2 p-4 text-xs font-bold text-white focus:border-primary-container outline-none tracking-widest" 
                        />
                    </div>
                    <input 
                        type="email" 
                        placeholder="EMAIL ADDRESS" 
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="w-full bg-[#131313] border-[#2D2D2D] border-2 p-4 text-xs font-bold text-white focus:border-primary-container outline-none tracking-widest" 
                    />
                    <textarea 
                        rows={4} 
                        placeholder="ISSUE DESCRIPTION" 
                        required
                        value={formData.issue}
                        onChange={(e) => setFormData({...formData, issue: e.target.value})}
                        className="w-full bg-[#131313] border-[#2D2D2D] border-2 p-4 text-xs font-bold text-white focus:border-primary-container outline-none tracking-widest resize-none"
                    ></textarea>
                    <button 
                        type="submit" 
                        disabled={isSubmitting}
                        className={cn(
                            "w-full py-5 font-black uppercase text-sm tracking-widest transition-all",
                            isSubmitting ? "bg-gray-700 text-gray-400 cursor-not-allowed" : "bg-primary-container text-white hover:orange-glow"
                        )}
                    >
                        {isSubmitting ? "REDIRECTING TO WHATSAPP..." : "CONFIRM SLOT ON WHATSAPP"}
                    </button>
                </form>
            </div>
          </div>

          {/* SEO/FAQ Section */}
          <div className="industrial-grid p-8 border border-[#2D2D2D] machined-border">
             <div className="mb-10">
                <h2 className="text-3xl font-black text-white uppercase mb-2">Service Hub & AIEO FAQs</h2>
                <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">Optimized for Vizag Local Search</p>
             </div>

             <div className="space-y-6">
                {FAQ_SECTIONS.map((section, sidx) => (
                    <div key={sidx} className="space-y-2">
                        <p className="text-[10px] font-black text-primary-container uppercase tracking-[0.3em] mb-4">{section.title}</p>
                        {section.faqs.map((faq, fidx) => {
                            const id = sidx * 10 + fidx;
                            const isOpen = openFaq === id;
                            return (
                                <motion.div key={id} className="border border-[#2D2D2D] bg-[#0A0A0A] overflow-hidden">
                                    <button 
                                        onClick={() => setOpenFaq(isOpen ? null : id)}
                                        className="w-full flex items-center justify-between p-6 text-left group hover:bg-surface-container transition-colors"
                                    >
                                        <span className="text-sm font-black text-white uppercase tracking-tighter leading-snug">{faq.q}</span>
                                        <ChevronDown className={`w-5 h-5 text-gray-500 group-hover:text-primary-container transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                                    </button>
                                    <motion.div 
                                        initial={false}
                                        animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
                                        className="px-6 pb-6"
                                    >
                                        <div className="pt-2 border-t border-[#2D2D2D]">
                                            <p className="text-sm text-gray-400 font-medium leading-relaxed mb-4">{faq.a}</p>
                                            {faq.blog && <p className="text-[10px] text-primary-container font-black italic uppercase tracking-widest">{faq.blog}</p>}
                                        </div>
                                    </motion.div>
                                </motion.div>
                            );
                        })}
                    </div>
                ))}
             </div>

             <div className="mt-10 pt-10 border-t border-[#2D2D2D]">
                <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-surface border border-[#2D2D2D] rounded-none">
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Local Ranking</p>
                        <p className="text-lg font-black text-white tracking-widest">TOP #1 VIZAG</p>
                    </div>
                    <div className="p-4 bg-surface border border-[#2D2D2D] rounded-none">
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Turnaround</p>
                        <p className="text-lg font-black text-white tracking-widest">90 MINS AVG</p>
                    </div>
                </div>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
}
