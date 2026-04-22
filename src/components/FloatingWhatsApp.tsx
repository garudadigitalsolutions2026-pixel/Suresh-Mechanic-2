import { MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function FloatingWhatsApp() {
  return (
    <div className="fixed bottom-8 right-8 z-[100]">
      <motion.a
        href="https://wa.me/919885668758"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="flex items-center justify-center w-16 h-16 bg-[#25D366] rounded-full shadow-2xl group transition-all"
      >
        <MessageCircle className="w-8 h-8 text-white" />
        <div className="absolute right-full mr-4 bg-[#1A1A1A] border border-[#2D2D2D] px-4 py-2 text-white font-bold uppercase text-[10px] tracking-widest whitespace-nowrap hidden group-hover:block machined-border">
          Chat with Specialist
        </div>
      </motion.a>
    </div>
  );
}
