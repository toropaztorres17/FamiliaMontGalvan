import { motion } from 'motion/react';
import { Target, Eye, Award, Lightbulb } from 'lucide-react';

const values = [
  {
    icon: Target,
    title: 'Misión',
    description: 'Empoderar a la juventud mexicana para que sea protagonista del cambio político y social en su comunidad.',
  },
  {
    icon: Eye,
    title: 'Visión',
    description: 'Ser la agrupación juvenil líder en México, reconocida por su impacto social y formación de nuevos líderes.',
  },
  {
    icon: Award,
    title: 'Valores',
    description: 'Integridad, transparencia, inclusión, compromiso social y liderazgo responsable.',
  },
  {
    icon: Lightbulb,
    title: 'Objetivo',
    description: 'Crear espacios de participación donde los jóvenes desarrollen habilidades de liderazgo y servicio comunitario.',
  },
];

export function AboutSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Text content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-[#0057B8] to-[#1E88E5] bg-clip-text text-transparent">
              ¿Quiénes Somos?
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              FamiliaMonGalvan es una agrupación política juvenil del Partido Acción Nacional, 
              liderada por Montserrat Galván. Somos un movimiento de jóvenes comprometidos con 
              transformar México a través de la participación activa, el servicio comunitario y 
              el desarrollo de nuevos liderazgos.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Creemos que los jóvenes son la fuerza del cambio. Por eso, trabajamos día a día 
              en brigadas comunitarias, eventos de participación ciudadana y proyectos que 
              impactan positivamente en nuestra sociedad.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-xl border border-gray-100 hover:border-[#0057B8]/30 hover:shadow-lg transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#0057B8] to-[#1E88E5] flex items-center justify-center mb-4">
                    <value.icon className="text-white" size={24} />
                  </div>
                  <h3 className="text-lg font-semibold mb-2 text-gray-800">
                    {value.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {value.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right side - Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3V0aCUyMG1lZXRpbmclMjBkaXNjdXNzaW9uJTIwbGVhZGVyc2hpcHxlbnwxfHx8fDE3Nzk5MjI5Mzh8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Equipo FamiliaMonGalvan"
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0057B8]/20 to-transparent" />
            </div>

            {/* Floating card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="absolute -bottom-8 -left-8 bg-white/95 backdrop-blur-xl rounded-xl p-6 shadow-2xl max-w-xs"
            >
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#0057B8] to-[#1E88E5] flex items-center justify-center">
                  <Award className="text-white" size={32} />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-800">2026</p>
                  <p className="text-sm text-gray-600">Construyendo el futuro</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
