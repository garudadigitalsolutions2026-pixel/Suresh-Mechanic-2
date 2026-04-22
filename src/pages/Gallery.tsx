import { motion } from 'motion/react';
import { Camera, CheckCircle2, ShieldCheck, Zap, Wrench } from 'lucide-react';

const GALLERY_ITEMS = [
  {
    title: 'ENGINE PRECISION',
    subtitle: 'DIAGNOSTIC & REPAIR PHASE',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAn_6Yx9JpG5v1T_2T5x8zZ6qP_4T5y8zZ6qP_4T5y8zZ6qP_4T5y8zZ6qP_4T5y8zZ6qP_4T5y8zZ6qP_4T5y8zZ6qP_4T5y8zZ6qP_4T5y8zZ6qP_4T5y8zZ6qP_4T5y8zZ6qP_4T5y8zZ6qP_4T5y8zZ6qP_4T5y8zZ6qP_4T5y8zZ6qP_4T5y8zZ6qP_4T5y8zZ6qP_4T5y8zZ6qP_4', 
    aspect: 'video'
  },
  {
    title: 'QUALITY CHECK',
    subtitle: '40-POINT INSPECTION',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAn_6Yx9JpG5v1T_2T5x8zZ6qP_4T5y8zZ6qP_4T5y8zZ6qP_4T5y8zZ6qP_4T5y8zZ6qP_4T5y8zZ6qP_4T5y8zZ6qP_4T5y8zZ6qP_4T5y8zZ6qP_4T5y8zZ6qP_4T5y8zZ6qP_4T5y8zZ6qP_4T5y8zZ6qP_4T5y8zZ6qP_4T5y8zZ6qP_4T5y8zZ6qP_4T5y8zZ6qP_4T5y8zZ6qP_4T5y8zZ6qP_4',
    aspect: 'square'
  }
];

export default function Gallery() {
  return (
    <div className="pt-32 pb-24 industrial-grid min-h-screen">
      <div className="w-full max-w-[1280px] mx-auto px-8">
        <div className="mb-20">
          <div className="flex items-center space-x-4 mb-4">
            <span className="w-12 h-px bg-primary-container"></span>
            <span className="text-primary-container font-extrabold uppercase tracking-[0.3em] text-xs">Precision Engineering</span>
          </div>
          <h1 className="text-6xl font-black text-white uppercase mb-6 leading-none">
            OUR WORKSHOP <span className="text-primary-container">IN ACTION</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl font-light leading-relaxed">
            Witness the grit and precision of Madhurawada's premier motorcycle service center. From Royal Enfield restorations to KTM performance tuning, our floor is where Vizag's finest machines come to get revived.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-24">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="md:col-span-8 relative group cursor-crosshair"
          >
            <div className="aspect-video bg-surface-container machined-border overflow-hidden">
                <img 
                    src="https://images.unsplash.com/photo-1615172282427-9a57ef2d142e?q=80&w=2070&auto=format&fit=crop" 
                    alt="Indian Mechanic working on Royal Enfield"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 opacity-80"
                />
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-10 bg-gradient-to-t from-black to-transparent">
                <h3 className="text-2xl font-black text-white mb-1">ENGINE PRECISION</h3>
                <p className="text-primary-container text-xs font-black uppercase tracking-widest">DIAGNOSTIC & REPAIR PHASE</p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="md:col-span-4 relative group"
          >
            <div className="h-full bg-surface-container p-8 machined-border border border-primary-container/20 relative overflow-hidden flex flex-col items-center justify-center text-center">
               <div className="absolute top-0 right-0 p-4 opacity-10">
                   <ShieldCheck className="w-32 h-32 text-primary-container" />
               </div>
               <div className="mb-10 p-6 border-2 border-primary-container relative">
                   <div className="text-4xl font-black text-white italic">40+</div>
                   <div className="text-[10px] text-gray-400 uppercase font-bold tracking-[0.2em] mt-2 leading-tight">MECHANIC SERVICE CHECKLIST</div>
               </div>
               <div className="space-y-4 w-full">
                   {[1,2,3,4,5].map(i => (
                       <div key={i} className="h-0.5 bg-[#2D2D2D] w-full flex justify-between items-center px-4 relative overflow-hidden">
                           <div className="h-full bg-primary-container w-[70%]" style={{ width: `${Math.random() * 80 + 20}%` }}></div>
                       </div>
                   ))}
               </div>
               <div className="mt-12">
                   <h3 className="text-xl font-black text-white mb-1 uppercase">QUALITY CHECK</h3>
                   <p className="text-primary-container text-[10px] font-black uppercase tracking-widest">40-POINT INSPECTION</p>
               </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="md:col-span-4 relative group"
          >
            <div className="aspect-square bg-surface border border-[#2D2D2D] p-10 flex flex-col justify-end">
                <div className="mb-auto">
                    <Camera className="w-10 h-10 text-gray-700 mb-6" />
                </div>
                <h3 className="text-3xl font-black text-white mb-1 uppercase leading-none">PREMIUM BAY</h3>
                <p className="text-primary-container text-xs font-black uppercase tracking-widest">SUPERBIKE SPECIALISTS</p>
                <div className="mt-8 pt-8 border-t border-[#2D2D2D]">
                    <p className="text-gray-500 text-xs font-medium">Equipped for Ducati, Triumph, and Harley performance metrics.</p>
                </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="md:col-span-8 relative group overflow-hidden machined-border"
          >
            <img 
                src="https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=2070&auto=format&fit=crop" 
                alt="Reliability Restored"
                className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-1000"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-black/80 via-transparent to-transparent"></div>
            <div className="absolute bottom-10 left-10">
                <h3 className="text-4xl font-black text-white mb-1 uppercase tracking-tight">RELIABILITY RESTORED</h3>
                <p className="text-primary-container text-xs font-black uppercase tracking-widest">DAILY COMMUTER CARE</p>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-[#2D2D2D] pt-16">
            <div className="flex space-x-6">
                <div className="w-12 h-12 bg-primary-container/10 flex items-center justify-center flex-shrink-0">
                    <Wrench className="w-6 h-6 text-primary-container" />
                </div>
                <div>
                    <h4 className="text-white font-black uppercase text-sm mb-2 tracking-tight">EXPERT MECHANICS</h4>
                    <p className="text-gray-500 text-xs font-medium leading-relaxed uppercase tracking-tighter">15+ years of combined experience in handling premium Indian and international brands.</p>
                </div>
            </div>
            <div className="flex space-x-6">
                <div className="w-12 h-12 bg-primary-container/10 flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="w-6 h-6 text-primary-container" />
                </div>
                <div>
                    <h4 className="text-white font-black uppercase text-sm mb-2 tracking-tight">GENUINE PARTS</h4>
                    <p className="text-gray-500 text-xs font-medium leading-relaxed uppercase tracking-tighter">We only use OEM parts for Royal Enfield, KTM, and Hero bikes to ensure longevity.</p>
                </div>
            </div>
            <div className="flex space-x-6">
                <div className="w-12 h-12 bg-primary-container/10 flex items-center justify-center flex-shrink-0">
                    <Zap className="w-6 h-6 text-primary-container" />
                </div>
                <div>
                    <h4 className="text-white font-black uppercase text-sm mb-2 tracking-tight">FAST TURNAROUND</h4>
                    <p className="text-gray-500 text-xs font-medium leading-relaxed uppercase tracking-tighter">Most periodic services in Madhurawada are completed within 4-6 business hours.</p>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}
