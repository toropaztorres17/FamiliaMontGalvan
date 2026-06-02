import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router';

const slides = [
  {
    image: 'https://images.unsplash.com/photo-1580854603524-9da346658940?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyME1leGljYW4lMjB3b21hbiUyMHBvbGl0aWNhbCUyMGxlYWRlciUyMHBvcnRyYWl0fGVufDF8fHx8MTc3OTkyMjkzN3ww&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Los jóvenes sí podemos transformar México',
    subtitle: 'Montserrat Galván',
    description: 'Liderando el cambio con pasión, determinación y visión de futuro',
  },
  {
    image: 'https://images.unsplash.com/photo-1619040766540-4b1ea1639c8f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXZlcnNlJTIweW91bmclMjBwZW9wbGUlMjBncm91cCUyMHRlYW13b3JrJTIwTWV4aWNvfGVufDF8fHx8MTc3OTkyMjkzN3ww&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Somos una familia unida por el cambio',
    subtitle: 'FamiliaMonGalvan',
    description: 'Juventud, comunidad y compromiso con México',
  },
  {
    image: 'https://images.unsplash.com/photo-1628717341663-0007b0ee2597?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tdW5pdHklMjBzZXJ2aWNlJTIwdm9sdW50ZWVycyUyMGhlbHBpbmclMjBwZW9wbGV8ZW58MXx8fHwxNzc5OTIyOTM4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Acción que transforma vidas',
    subtitle: 'Servicio Comunitario',
    description: 'Brigadas, apoyo social y participación ciudadana activa',
  },
];

export function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
    }),
  };

  const paginate = (newDirection: number) => {
    setDirection(newDirection);
    setCurrentSlide((prev) => {
      if (newDirection === 1) {
        return (prev + 1) % slides.length;
      } else {
        return prev === 0 ? slides.length - 1 : prev - 1;
      }
    });
  };

  return (
    <div className="relative h-screen w-full overflow-hidden">
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={currentSlide}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: 'spring', stiffness: 300, damping: 30 },
            opacity: { duration: 0.2 },
          }}
          className="absolute inset-0"
        >
          {/* Background Image with Parallax */}
          <motion.div
            className="absolute inset-0 w-full h-full"
            initial={{ scale: 1.2 }}
            animate={{ scale: 1 }}
            transition={{ duration: 7 }}
          >
            <img
              src={slides[currentSlide].image}
              alt={slides[currentSlide].title}
              className="w-full h-full object-cover"
            />
            {/* Dark overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
          </motion.div>

          {/* Content */}
          <div className="relative z-10 h-full flex items-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="max-w-3xl"
              >
                <motion.p
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 }}
                  className="text-[#1E88E5] font-semibold mb-4 tracking-wider uppercase text-sm"
                >
                  {slides[currentSlide].subtitle}
                </motion.p>
                
                <motion.h1
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight"
                >
                  {slides[currentSlide].title}
                </motion.h1>
                
                <motion.p
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                  className="text-xl text-gray-200 mb-8"
                >
                  {slides[currentSlide].description}
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                  className="flex flex-col sm:flex-row gap-4"
                >
                  <Link
                    to="/contactanos"
                    className="px-8 py-4 bg-gradient-to-r from-[#0057B8] to-[#1E88E5] text-white rounded-full font-semibold shadow-2xl hover:shadow-[#0057B8]/50 hover:scale-105 transition-all duration-300 text-center"
                  >
                    Únete al Movimiento
                  </Link>
                  <Link
                    to="/actividades"
                    className="px-8 py-4 bg-white/10 backdrop-blur-lg text-white rounded-full font-semibold border-2 border-white/30 hover:bg-white/20 hover:scale-105 transition-all duration-300 text-center"
                  >
                    Conoce Nuestras Actividades
                  </Link>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Slide counter */}
      <div className="absolute top-8 right-8 z-20 text-white/70 text-sm font-mono tracking-widest">
        <AnimatePresence mode="wait">
          <motion.span
            key={currentSlide}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="inline-block"
          >
            {String(currentSlide + 1).padStart(2, '0')}
          </motion.span>
        </AnimatePresence>
        <span className="mx-2">—</span>
        <span>{String(slides.length).padStart(2, '0')}</span>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={() => paginate(-1)}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/20 backdrop-blur-md hover:bg-white/30 flex items-center justify-center text-white transition-all duration-300 hover:scale-110"
      >
        <ChevronLeft size={24} />
      </button>
      <button
        onClick={() => paginate(1)}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/20 backdrop-blur-md hover:bg-white/30 flex items-center justify-center text-white transition-all duration-300 hover:scale-110"
      >
        <ChevronRight size={24} />
      </button>

      {/* Indicators with animated progress */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex space-x-3 items-center">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setDirection(index > currentSlide ? 1 : -1);
              setCurrentSlide(index);
            }}
            className="relative h-1 rounded-full overflow-hidden bg-white/30 hover:bg-white/50 transition-all duration-300"
            style={{ width: index === currentSlide ? 48 : 32 }}
          >
            {index === currentSlide && (
              <motion.div
                key={currentSlide}
                className="absolute inset-y-0 left-0 bg-white rounded-full"
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 5, ease: 'linear' }}
              />
            )}
          </button>
        ))}
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        className="absolute bottom-8 right-8 z-20 flex flex-col items-center space-y-2"
      >
        <span className="text-white/60 text-xs tracking-widest uppercase rotate-90 origin-center mb-4">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-0.5 h-10 bg-gradient-to-b from-white/60 to-transparent rounded-full"
        />
      </motion.div>
    </div>
  );
}
