import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, MapPin, Users, Heart, Lightbulb, Flower2, GraduationCap, Stethoscope } from 'lucide-react';

const categories = [
  { id: 'todas', name: 'Todas', icon: Heart },
  { id: 'brigadas', name: 'Brigadas', icon: Heart },
  { id: 'liderazgo', name: 'Liderazgo', icon: Lightbulb },
  { id: 'medio-ambiente', name: 'Medio Ambiente', icon: Flower2 },
  { id: 'educacion', name: 'Educación', icon: GraduationCap },
  { id: 'salud', name: 'Salud', icon: Stethoscope },
];

const activities = [
  {
    id: 1,
    category: 'brigadas',
    title: 'Brigada de Apoyo Alimentario',
    date: '15 de Mayo, 2026',
    location: 'Iztapalapa, CDMX',
    participants: 120,
    description: 'Distribución de despensas y alimentos a familias en situación de vulnerabilidad en diferentes colonias de Iztapalapa.',
    image: 'https://images.unsplash.com/photo-1599059813005-11265ba4b4ce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwZG9uYXRpb24lMjB2b2x1bnRlZXJzJTIwY2hhcml0eXxlbnwxfHx8fDE3Nzk5MjMwNzV8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 2,
    category: 'liderazgo',
    title: 'Taller de Liderazgo Juvenil',
    date: '20 de Mayo, 2026',
    location: 'Auditorio PAN, CDMX',
    participants: 85,
    description: 'Formación integral en habilidades de liderazgo, oratoria y participación política para jóvenes de 18 a 30 años.',
    image: 'https://images.unsplash.com/photo-1565689157206-0fddef7589a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3V0aCUyMHdvcmtzaG9wJTIwdHJhaW5pbmclMjBzZW1pbmFyfGVufDF8fHx8MTc3OTkyMzA3Nnww&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 3,
    category: 'medio-ambiente',
    title: 'Jornada de Limpieza Ambiental',
    date: '25 de Mayo, 2026',
    location: 'Bosque de Chapultepec',
    participants: 200,
    description: 'Actividad de recolección de residuos y reforestación en el Bosque de Chapultepec con el objetivo de cuidar nuestros espacios públicos.',
    image: 'https://images.unsplash.com/photo-1616680214084-22670de1bc82?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tdW5pdHklMjBjbGVhbnVwJTIwZW52aXJvbm1lbnRhbCUyMHZvbHVudGVlcnN8ZW58MXx8fHwxNzc5OTIzMDc2fDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 4,
    category: 'educacion',
    title: 'Programa de Apoyo Escolar',
    date: '1 de Junio, 2026',
    location: 'Escuela Primaria Benito Juárez',
    participants: 45,
    description: 'Asesorías académicas gratuitas para niños de primaria en matemáticas, español y ciencias, impartidas por voluntarios universitarios.',
    image: 'https://images.unsplash.com/photo-1588072432836-e10032774350?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlZHVjYXRpb24lMjB0dXRvcmluZyUyMGNoaWxkcmVuJTIwdm9sdW50ZWVyc3xlbnwxfHx8fDE3Nzk5MjMwNzd8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 5,
    category: 'salud',
    title: 'Jornada de Salud Comunitaria',
    date: '8 de Junio, 2026',
    location: 'Centro Comunitario Tlalpan',
    participants: 150,
    description: 'Consultas médicas gratuitas, chequeos preventivos y pláticas de salud para la comunidad en colaboración con profesionales de la salud.',
    image: 'https://images.unsplash.com/photo-1516841273335-e39b37888115?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGglMjBjbGluaWMlMjBtZWRpY2FsJTIwdm9sdW50ZWVyc3xlbnwxfHx8fDE3Nzk5MjMwNzd8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 6,
    category: 'brigadas',
    title: 'Brigada Social de Invierno',
    date: '12 de Junio, 2026',
    location: 'Varias colonias, CDMX',
    participants: 95,
    description: 'Entrega de cobijas, ropa abrigadora y alimentos calientes a personas en situación de calle durante la temporada invernal.',
    image: 'https://images.unsplash.com/photo-1628717341663-0007b0ee2597?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tdW5pdHklMjBzZXJ2aWNlJTIwdm9sdW50ZWVycyUyMGhlbHBpbmclMjBwZW9wbGV8ZW58MXx8fHwxNzc5OTIyOTM4fDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
];

export function Actividades() {
  const [selectedCategory, setSelectedCategory] = useState('todas');

  const filteredActivities = selectedCategory === 'todas'
    ? activities
    : activities.filter(activity => activity.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-[#0057B8] to-[#1E88E5] py-32">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="1"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }} />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Nuestras Actividades
            </h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Conoce las iniciativas y eventos que están transformando vidas y construyendo una mejor comunidad
            </p>
          </motion.div>
        </div>
      </div>

      {/* Filters */}
      <div className="sticky top-20 z-40 bg-white/95 backdrop-blur-xl shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <motion.button
                key={category.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  selectedCategory === category.id
                    ? 'bg-gradient-to-r from-[#0057B8] to-[#1E88E5] text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <category.icon size={18} />
                <span>{category.name}</span>
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* Activities Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredActivities.map((activity, index) => (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ y: -10 }}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={activity.image}
                    alt={activity.title}
                    className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md px-4 py-2 rounded-full">
                    <span className="text-white font-medium text-sm">
                      {categories.find(c => c.id === activity.category)?.name}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-3">
                    {activity.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                    {activity.description}
                  </p>

                  <div className="space-y-2 text-sm text-gray-500">
                    <div className="flex items-center space-x-2">
                      <Calendar size={16} className="text-[#0057B8]" />
                      <span>{activity.date}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <MapPin size={16} className="text-[#0057B8]" />
                      <span>{activity.location}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Users size={16} className="text-[#0057B8]" />
                      <span>{activity.participants} participantes</span>
                    </div>
                  </div>

                  <button className="mt-6 w-full py-3 bg-gradient-to-r from-[#0057B8] to-[#1E88E5] text-white rounded-lg font-medium hover:shadow-lg hover:shadow-[#0057B8]/30 transition-all duration-300">
                    Más información
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {filteredActivities.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <p className="text-gray-500 text-lg">
              No se encontraron actividades en esta categoría
            </p>
          </motion.div>
        )}
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-[#0057B8] to-[#1E88E5] py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold text-white mb-6">
              ¿Quieres ser parte de nuestras actividades?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Únete a FamiliaMonGalvan y participa en eventos que transforman comunidades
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
      </div>
    </div>
  );
}
