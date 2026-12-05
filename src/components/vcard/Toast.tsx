import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, Info } from 'lucide-react';

interface ToastProps {
  message: string | null;
  type?: 'success' | 'info';
}

export const Toast: React.FC<ToastProps> = ({ message, type = 'success' }) => {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: 16, x: '-50%' }}
          animate={{ opacity: 1, y: 0, x: '-50%' }}
          exit={{ opacity: 0, y: 16, x: '-50%' }}
          transition={{ duration: 0.2 }}
          className="fixed bottom-8 left-1/2 z-50 bg-[#121212] border border-[#FFD700] text-white px-5 py-3 shadow-[0_10px_35px_rgba(255,215,0,0.25)] flex items-center gap-2.5 font-montserrat text-xs tracking-wider uppercase font-semibold pointer-events-none rounded-none"
        >
          {type === 'success' ? (
            <Check className="w-4 h-4 text-[#FFD700]" />
          ) : (
            <Info className="w-4 h-4 text-blue-400" />
          )}
          <span>{message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
