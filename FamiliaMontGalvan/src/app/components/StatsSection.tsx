import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { Users, Calendar, Heart, Trophy } from 'lucide-react';

const stats = [
  { icon: Users, label: 'Jóvenes Participantes', value: 2500, suffix: '+' },
  { icon: Calendar, label: 'Actividades Realizadas', value: 150, suffix: '+' },
  { icon: Heart, label: 'Personas Apoyadas', value: 5000, suffix: '+' },
  { icon: Trophy, label: 'Eventos Comunitarios', value: 80, suffix: '+' },
];

function Counter({ value, suffix = '' }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;

    let startTime: number;
    const duration = 2000;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      
      setCount(Math.floor(progress * value));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

export function StatsSection() {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-[#0057B8] to-[#1E88E5] bg-clip-text text-transparent">
            Nuestro Impacto
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Transformando comunidades a través de la participación activa y el compromiso juvenil
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="relative group"
            >
              <div className="relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 overflow-hidden">
                {/* Gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#0057B8]/5 to-[#1E88E5]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#0057B8] to-[#1E88E5] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <stat.icon className="text-white" size={28} />
                  </div>
                  
                  <div className="text-4xl font-bold mb-3 bg-gradient-to-r from-[#0057B8] to-[#1E88E5] bg-clip-text text-transparent">
                    <Counter value={stat.value} suffix={stat.suffix} />
                  </div>
                  
                  <p className="text-gray-600 font-medium">
                    {stat.label}
                  </p>
                </div>

                {/* Decorative element */}
                <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-br from-[#0057B8]/10 to-[#1E88E5]/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
