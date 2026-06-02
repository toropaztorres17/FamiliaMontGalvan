import { motion } from 'motion/react';
import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';

const activities = [
  {
    title: 'Brigadas Comunitarias',
    description: 'Apoyo directo a comunidades en situación de vulnerabilidad con alimentos, medicinas y recursos.',
    image: 'https://images.unsplash.com/photo-1628717341663-0007b0ee2597?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tdW5pdHklMjBzZXJ2aWNlJTIwdm9sdW50ZWVycyUyMGhlbHBpbmclMjBwZW9wbGV8ZW58MXx8fHwxNzc5OTIyOTM4fDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    title: 'Talleres de Liderazgo',
    description: 'Formación de nuevos líderes juveniles con valores, ética y compromiso social.',
    image: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3V0aCUyMG1lZXRpbmclMjBkaXNjdXNzaW9uJTIwbGVhZGVyc2hpcHxlbnwxfHx8fDE3Nzk5MjI5Mzh8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    title: 'Eventos de Participación',
    description: 'Foros, debates y encuentros ciudadanos para fomentar la participación política juvenil.',
    image: 'https://images.unsplash.com/photo-1494192438109-373d5aa2c8c8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb2xpdGljYWwlMjByYWxseSUyMHlvdW5nJTIwYWN0aXZpc3RzfGVufDF8fHx8MTc3OTkyMjkzOXww&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    title: 'Acciones Altruistas',
    description: 'Proyectos de impacto social enfocados en educación, salud y desarrollo comunitario.',
    image: 'https://images.unsplash.com/photo-1557660559-42497f78035b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tdW5pdHklMjBjaGFyaXR5JTIwZXZlbnQlMjB2b2x1bnRlZXJzfGVufDF8fHx8MTc3OTkyMjkzOXww&ixlib=rb-4.1.0&q=80&w=1080',
  },
];

export function ActivitiesGrid() {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-[#0057B8] to-[#1E88E5] bg-clip-text text-transparent">
            Actividades Destacadas
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Conoce las iniciativas que están transformando nuestra comunidad
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {activities.map((activity, index) => (
            <motion.div
              key={activity.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative h-80 overflow-hidden">
                <motion.img
                  src={activity.image}
                  alt={activity.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                
                {/* Blue overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#0057B8]/60 to-[#1E88E5]/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Content */}
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <motion.h3
                    className="text-2xl font-bold text-white mb-3"
                    initial={{ y: 20 }}
                    whileInView={{ y: 0 }}
                    transition={{ delay: index * 0.1 + 0.2 }}
                  >
                    {activity.title}
                  </motion.h3>
                  <motion.p
                    className="text-gray-200 mb-4 line-clamp-2 group-hover:line-clamp-none transition-all duration-300"
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ delay: index * 0.1 + 0.3 }}
                  >
                    {activity.description}
                  </motion.p>
                  <Link
                    to="/actividades"
                    className="flex items-center space-x-2 text-white font-medium opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300"
                  >
                    <span>Ver más</span>
                    <ArrowRight size={18} />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-center mt-12"
        >
          <Link
            to="/actividades"
            className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-[#0057B8] to-[#1E88E5] text-white rounded-full font-semibold shadow-lg hover:shadow-xl hover:shadow-[#0057B8]/30 hover:scale-105 transition-all duration-300"
          >
            <span>Ver Todas las Actividades</span>
            <ArrowRight size={20} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
