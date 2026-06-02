import { motion } from 'motion/react';
import { Target, Eye, Heart, Users, Zap, Shield, Award, Lightbulb } from 'lucide-react';

const timeline = [
  { year: '2023', title: 'Fundación', description: 'Nace FamiliaMonGalvan con la visión de transformar la participación política juvenil en México.' },
  { year: '2024', title: 'Expansión', description: 'Alcanzamos más de 1,000 jóvenes comprometidos con el cambio social en la Ciudad de México.' },
  { year: '2025', title: 'Consolidación', description: 'Más de 100 actividades comunitarias realizadas, impactando positivamente a miles de personas.' },
  { year: '2026', title: 'Presente', description: 'Liderando el movimiento juvenil más importante del PAN con 2,500+ miembros activos.' },
];

const values = [
  { icon: Heart, title: 'Compromiso Social', description: 'Dedicación absoluta al servicio de nuestra comunidad y el bienestar de todos.' },
  { icon: Shield, title: 'Integridad', description: 'Actuamos con honestidad, transparencia y ética en cada una de nuestras acciones.' },
  { icon: Users, title: 'Inclusión', description: 'Valoramos la diversidad y promovemos la participación de todos sin distinción.' },
  { icon: Zap, title: 'Innovación', description: 'Utilizamos métodos creativos y modernos para resolver problemas tradicionales.' },
  { icon: Award, title: 'Excelencia', description: 'Buscamos la calidad en todo lo que hacemos para generar un impacto real.' },
  { icon: Lightbulb, title: 'Liderazgo', description: 'Formamos líderes capaces de inspirar y transformar su entorno positivamente.' },
];

const team = [
  {
    name: 'Montserrat Galván',
    role: 'Líder y Fundadora',
    description: 'Joven política comprometida con el futuro de México. Líder visionaria del movimiento juvenil más importante del PAN.',
    image: 'https://images.unsplash.com/photo-1580854603524-9da346658940?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyME1leGljYW4lMjB3b21hbiUyMHBvbGl0aWNhbCUyMGxlYWRlciUyMHBvcnRyYWl0fGVufDF8fHx8MTc3OTkyMjkzN3ww&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    name: 'Equipo de Liderazgo',
    role: 'Coordinadores Regionales',
    description: 'Grupo de jóvenes talentosos que coordinan nuestras actividades en diferentes zonas de la Ciudad de México.',
    image: 'https://images.unsplash.com/photo-1619040766540-4b1ea1639c8f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXZlcnNlJTIweW91bmclMjBwZW9wbGUlMjBncm91cCUyMHRlYW13b3JrJTIwTWV4aWNvfGVufDF8fHx8MTc3OTkyMjkzN3ww&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    name: 'Voluntarios',
    role: 'Corazón del Movimiento',
    description: 'Más de 2,500 jóvenes activos que dedican su tiempo y energía a construir un México mejor.',
    image: 'https://images.unsplash.com/photo-1628717341663-0007b0ee2597?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tdW5pdHklMjBzZXJ2aWNlJTIwdm9sdW50ZWVycyUyMGhlbHBpbmclMjBwZW9wbGV8ZW58MXx8fHwxNzc5OTIyOTM4fDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
];

export function Conocenos() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative h-[70vh] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3V0aCUyMG1lZXRpbmclMjBkaXNjdXNzaW9uJTIwbGVhZGVyc2hpcHxlbnwxfHx8fDE3Nzk5MjI5Mzh8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Equipo FamiliaMonGalvan"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />
        
        <div className="absolute inset-0 flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-3xl"
            >
              <h1 className="text-6xl md:text-7xl font-bold text-white mb-6 leading-tight">
                Conócenos
              </h1>
              <p className="text-2xl text-white/90 leading-relaxed">
                Somos una familia de jóvenes unidos por el compromiso de transformar México
              </p>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Mission & Vision */}
      <section className="py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-2xl p-10 shadow-xl border border-gray-100"
            >
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#0057B8] to-[#1E88E5] flex items-center justify-center mb-6">
                <Target className="text-white" size={32} />
              </div>
              <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-[#0057B8] to-[#1E88E5] bg-clip-text text-transparent">
                Nuestra Misión
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                Empoderar a la juventud mexicana para que sea protagonista del cambio político y social 
                en su comunidad, desarrollando liderazgos comprometidos con los valores democráticos y 
                el servicio público.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-2xl p-10 shadow-xl border border-gray-100"
            >
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#0057B8] to-[#1E88E5] flex items-center justify-center mb-6">
                <Eye className="text-white" size={32} />
              </div>
              <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-[#0057B8] to-[#1E88E5] bg-clip-text text-transparent">
                Nuestra Visión
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                Ser la agrupación juvenil líder en México, reconocida por su impacto social, 
                la formación de nuevos líderes y su capacidad para transformar positivamente 
                las comunidades donde actuamos.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-[#0057B8] to-[#1E88E5] bg-clip-text text-transparent">
              Nuestros Valores
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Los principios que guían cada una de nuestras acciones y decisiones
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#0057B8] to-[#1E88E5] flex items-center justify-center mb-6">
                  <value.icon className="text-white" size={28} />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-[#0057B8] to-[#1E88E5] bg-clip-text text-transparent">
              Nuestra Historia
            </h2>
            <p className="text-xl text-gray-600">
              El camino que hemos recorrido juntos
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline line - centered on md+, left-aligned on mobile */}
            <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-0 h-full w-1 bg-gradient-to-b from-[#0057B8] to-[#1E88E5]" />

            {timeline.map((item, index) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                className={`relative mb-12 flex items-center md:${
                  index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                } pl-14 md:pl-0`}
              >
                {/* Spacer for desktop alternating layout */}
                <div className="hidden md:block md:w-5/12" />

                {/* Center/left dot */}
                <div className="absolute left-2 md:left-1/2 md:-translate-x-1/2 w-5 h-5 rounded-full bg-gradient-to-br from-[#0057B8] to-[#1E88E5] border-4 border-white shadow-lg z-10" />

                <div className="w-full md:w-5/12">
                  <div className="bg-white rounded-xl p-6 shadow-xl border border-gray-100">
                    <div className="text-3xl font-bold bg-gradient-to-r from-[#0057B8] to-[#1E88E5] bg-clip-text text-transparent mb-2">
                      {item.year}
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-gray-600">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-[#0057B8] to-[#1E88E5] bg-clip-text text-transparent">
              Nuestro Equipo
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Las personas que hacen posible este movimiento
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ y: -10 }}
                className="group"
              >
                <div className="relative overflow-hidden rounded-2xl shadow-xl">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-80 object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-80" />
                  <div className="absolute inset-0 bg-gradient-to-br from-[#0057B8]/60 to-[#1E88E5]/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <h3 className="text-2xl font-bold mb-2">{member.name}</h3>
                    <p className="text-[#1E88E5] font-semibold mb-2">{member.role}</p>
                    <p className="text-sm text-white/90 leading-relaxed">
                      {member.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-[#0057B8] to-[#1E88E5]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              ¿Quieres conocernos más?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Únete a nuestras actividades y descubre cómo puedes ser parte del cambio
            </p>
            <motion.a
              href="/contactanos"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block px-10 py-4 bg-white text-[#0057B8] rounded-full font-bold text-lg shadow-2xl hover:shadow-white/30 transition-all duration-300"
            >
              Contáctanos
            </motion.a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
