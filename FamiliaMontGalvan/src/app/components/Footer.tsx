import { Link } from 'react-router';
import { Facebook, Instagram, Twitter, Youtube, Mail, MapPin, Phone } from 'lucide-react';
import { motion } from 'motion/react';

export function Footer() {
  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Youtube, href: '#', label: 'YouTube' },
  ];

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'Actividades', path: '/actividades' },
    { name: 'Conócenos', path: '/conocenos' },
    { name: 'Contáctanos', path: '/contactanos' },
  ];

  return (
    <footer className="bg-gradient-to-b from-gray-900 to-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Section */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-[#0057B8] to-[#1E88E5] bg-clip-text text-transparent">
              FamiliaMonGalvan
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Agrupación política juvenil comprometida con transformar México a través de la participación ciudadana y el liderazgo joven.
            </p>
            <div className="flex space-x-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-gradient-to-r hover:from-[#0057B8] hover:to-[#1E88E5] flex items-center justify-center transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon size={18} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Enlaces Rápidos</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-[#1E88E5] transition-colors duration-300 text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4">Contacto</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-start space-x-3">
                <Mail size={18} className="mt-0.5 text-[#1E88E5] flex-shrink-0" />
                <span>contacto@familiamongalvan.mx</span>
              </li>
              <li className="flex items-start space-x-3">
                <Phone size={18} className="mt-0.5 text-[#1E88E5] flex-shrink-0" />
                <span>+52 (555) 123-4567</span>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="mt-0.5 text-[#1E88E5] flex-shrink-0" />
                <span>Ciudad de México, México</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-semibold mb-4">Mantente Informado</h4>
            <p className="text-gray-400 text-sm mb-4">
              Recibe noticias sobre nuestras actividades y eventos.
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Tu email"
                className="flex-1 px-4 py-2 rounded-l-lg bg-white/10 border border-white/20 focus:outline-none focus:ring-2 focus:ring-[#0057B8] text-sm"
              />
              <button className="px-4 py-2 bg-gradient-to-r from-[#0057B8] to-[#1E88E5] rounded-r-lg hover:shadow-lg hover:shadow-[#0057B8]/30 transition-all duration-300">
                Enviar
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-gray-400">
              © 2026 FamiliaMonGalvan. Todos los derechos reservados.
            </p>
            <div className="flex items-center space-x-2 text-sm text-gray-400">
              <span>En alianza con</span>
              <span className="font-semibold text-[#0057B8]">Partido Acción Nacional</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
