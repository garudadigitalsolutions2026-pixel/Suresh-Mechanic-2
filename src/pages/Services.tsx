import { motion } from 'motion/react';
import { ShieldCheck, HardHat, Cog, Zap, CheckCircle2 } from 'lucide-react';

const SERVICES = [
  {
    title: "Premium Engine Overhaul",
    price: "₹8,000 - ₹12,000",
    desc: "Complete teardown, decarbonization, and parts replacement using factory-spec components.",
    icon: <Cog className="w-10 h-10" />,
    features: ["Piston/Ring Replacement", "Valve Lapping", "Timing Correction", "Clutch Plate Check"]
  },
  {
    title: "Dyno Performance Tuning",
    price: "₹3,500 - ₹5,000",
    desc: "Optimization of air-fuel ratio and ignition timing for maximum torque and fuel efficiency.",
    icon: <Zap className="w-10 h-10" />,
    features: ["ECU Remapping", "Exhaust Tuning", "Spark Plug Calibration", "Air Filter Upgrade"]
  },
  {
    title: "Industrial General Service",
    price: "₹1,200 - ₹1,800",
    desc: "A meticulous 40-point maintenance protocol designed to keep your machine in peak condition.",
    icon: <Settings className="w-10 h-10" />,
    features: ["Brake Bleeding", "Chain Lubrication", "Battery Voltage Test", "Fluid Top-up"]
  },
  {
      title: "Monsoon Care Package",
      price: "₹2,500 - ₹4,000",
      desc: "Critical weatherproofing and electrical insulation for Vizag's coastal humidity.",
      icon: <ShieldCheck className="w-10 h-10" />,
      features: ["Rust Treatment", "Electrical Greasing", "Carburetor Seal Check", "Full Corrosion Defense"]
  }
];

import { Settings } from 'lucide-react';

export default function Services() {
  const phone = "919885668758";

  const handleConfigure = (serviceTitle: string, price: string) => {
    const message = `*SERVICE CONFIGURATION REQUEST*%0A%0A*Service:* ${serviceTitle}%0A*Starting Price:* ${price}%0A%0AI would like to book this service for my bike. Please let me know the next steps.`;
    window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
  };

  const handleConsult = () => {
    const message = `*CUSTOM MODIFICATION INQUIRY*%0A%0AI am interested in custom modifications (Exhaust, Suspension, ECU flash) for my bike. Can we schedule a consultation?`;
    window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
  };

  return (
    <div className="pt-32 pb-24 industrial-grid min-h-screen">
      <div className="w-full max-w-[1280px] mx-auto px-8">
        <div className="mb-20 text-center">
          <div className="flex justify-center items-center space-x-4 mb-4">
            <span className="w-12 h-px bg-primary-container"></span>
            <span className="text-primary-container font-extrabold uppercase tracking-[0.3em] text-xs">Full Spectrum Care</span>
            <span className="w-12 h-px bg-primary-container"></span>
          </div>
          <h1 className="text-6xl font-black text-white uppercase mb-6 leading-none">
            ENGINEERED <span className="text-primary-container">SERVICES</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto font-light leading-relaxed">
            From vintage restoration to modern performance tuning, we apply industrial precision to every motorcycle that enters our workshop.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
            {SERVICES.map((s, idx) => (
                <motion.div 
                    key={idx}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    className="p-12 bg-surface-container border border-[#2D2D2D] machined-border group hover:border-primary-container transition-all flex flex-col"
                >
                    <div className="flex justify-between items-start mb-8">
                        <div className="text-primary-container">{s.icon}</div>
                        <div className="text-right">
                            <p className="text-[10px] text-gray-600 font-black uppercase tracking-[0.2em] mb-1">Estimate Starts At</p>
                            <p className="text-2xl font-black text-white italic tracking-tighter">{s.price}</p>
                        </div>
                    </div>
                    <h3 className="text-3xl font-black text-white uppercase mb-4 tracking-tighter">{s.title}</h3>
                    <p className="text-gray-400 font-medium text-base mb-10 border-b border-[#2D2D2D] pb-8">{s.desc}</p>
                    <div className="grid grid-cols-2 gap-4 mb-10">
                        {s.features.map(f => (
                            <div key={f} className="flex items-center space-x-3">
                                <CheckCircle2 className="w-4 h-4 text-primary-container flex-shrink-0" />
                                <span className="text-xs font-bold text-gray-300 uppercase tracking-tight">{f}</span>
                            </div>
                        ))}
                    </div>
                    <button 
                        onClick={() => handleConfigure(s.title, s.price)}
                        className="mt-auto bg-[#131313] border border-primary-container/30 text-primary-container py-4 font-black uppercase text-xs tracking-widest hover:bg-primary-container hover:text-white transition-all group-hover:machined-border"
                    >
                        CONFIGURE SERVICE
                    </button>
                </motion.div>
            ))}
        </div>

        <div className="bg-[#1A1A1A] p-12 border-2 border-dashed border-[#2D2D2D] flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center space-x-8">
                <HardHat className="w-16 h-16 text-gray-700" />
                <div>
                    <h4 className="text-2xl font-black text-white uppercase mb-2">CUSTOM MODIFICATIONS?</h4>
                    <p className="text-gray-500 font-medium text-sm">We handle specialty exhaust fitting, suspension lowering, and ECU flash for international spec bikes.</p>
                </div>
            </div>
            <button 
                onClick={handleConsult}
                className="whitespace-nowrap bg-white text-black px-10 py-5 font-black uppercase tracking-tighter hover:bg-primary-container hover:text-white transition-all"
            >
                CONSULT THE EXPERT
            </button>
        </div>
      </div>
    </div>
  );
}
