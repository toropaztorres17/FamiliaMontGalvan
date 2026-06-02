import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export function WhatsAppButton() {
  const [hovered, setHovered] = useState(false);

  return (
    <div className="fixed bottom-8 right-8 z-50 flex items-center justify-end">
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, x: 10, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 10, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            className="mr-3 bg-white text-gray-800 px-4 py-2 rounded-xl shadow-xl border border-gray-100 whitespace-nowrap"
          >
            <p className="font-semibold text-sm">¡Únete al movimiento!</p>
            <p className="text-xs text-gray-500">Escríbenos por WhatsApp</p>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.a
        href="https://wa.me/525551234567"
        target="_blank"
        rel="noopener noreferrer"
        className="relative w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-2xl hover:shadow-[#25D366]/50 transition-shadow duration-300"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, type: 'spring', stiffness: 260, damping: 20 }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        aria-label="Contactar por WhatsApp"
      >
        {/* Ping animation */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30" />

        {/* WhatsApp SVG icon */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 32 32"
          className="w-7 h-7 fill-white relative z-10"
        >
          <path d="M16 0C7.163 0 0 7.163 0 16c0 2.82.737 5.463 2.025 7.756L0 32l8.493-2.025A15.926 15.926 0 0016 32c8.837 0 16-7.163 16-16S24.837 0 16 0zm8.4 22.4c-.35.987-1.75 1.8-2.45 1.913-.65.1-1.462.15-2.362-.15a20.97 20.97 0 01-2.138-.787C14.3 22.05 11.5 19.2 10.7 18.1c-.788-1.1-1.3-2.313-1.3-3.513 0-1.2.387-2.175 1.15-2.937a1.56 1.56 0 011.112-.463c.15 0 .3 0 .425.013.375.012.562.025.812.612.312.75 1.063 2.588 1.163 2.775.1.188.163.413.05.65-.1.25-.163.4-.325.612-.162.213-.337.475-.475.637-.162.188-.337.388-.144.763.2.362.875 1.45 1.875 2.35 1.3 1.163 2.387 1.525 2.75 1.7.362.162.575.137.787-.087.225-.238.938-1.1 1.188-1.475.25-.375.5-.312.837-.187.338.125 2.138 1.012 2.5 1.2.362.187.613.275.7.425.1.15.1.875-.25 1.725z" />
        </svg>
      </motion.a>
    </div>
  );
}
