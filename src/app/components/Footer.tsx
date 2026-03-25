import { Link } from "react-router";
import { Mail, Phone, MapPin, Linkedin, Facebook, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div className="col-span-1">
            <div className="text-3xl mb-4">
              <span className="font-bold text-white">MEGA</span>
              <span className="font-light text-white">SIM</span>
            </div>
            <p className="text-gray-400 text-sm">
              Líder en soluciones de conectividad IoT y M2M para empresas en Chile y Latinoamérica.
            </p>
          </div>

          {/* Solutions */}
          <div>
            <h3 className="mb-4 text-white">Soluciones</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/soluciones" className="text-gray-400 hover:text-white transition-colors">
                  Conectividad IoT
                </Link>
              </li>
              <li>
                <Link to="/soluciones" className="text-gray-400 hover:text-white transition-colors">
                  Gestión de SIM M2M
                </Link>
              </li>
              <li>
                <Link to="/soluciones" className="text-gray-400 hover:text-white transition-colors">
                  Plataforma de Gestión
                </Link>
              </li>
              <li>
                <Link to="/soluciones" className="text-gray-400 hover:text-white transition-colors">
                  Seguridad IoT
                </Link>
              </li>
            </ul>
          </div>

          {/* Industries */}
          <div>
            <h3 className="mb-4 text-white">Industrias</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/industrias" className="text-gray-400 hover:text-white transition-colors">
                  Logística
                </Link>
              </li>
              <li>
                <Link to="/industrias" className="text-gray-400 hover:text-white transition-colors">
                  Smart Cities
                </Link>
              </li>
              <li>
                <Link to="/industrias" className="text-gray-400 hover:text-white transition-colors">
                  Agricultura
                </Link>
              </li>
              <li>
                <Link to="/industrias" className="text-gray-400 hover:text-white transition-colors">
                  Retail
                </Link>
              </li>
              <li>
                <Link to="/industrias" className="text-gray-400 hover:text-white transition-colors">
                  Energía
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-white">Contacto</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2 text-gray-400">
                <Mail className="h-5 w-5 mt-0.5 flex-shrink-0" />
                <span>info@megasim.cl</span>
              </li>
              <li className="flex items-start gap-2 text-gray-400">
                <Phone className="h-5 w-5 mt-0.5 flex-shrink-0" />
                <span>+56 2 1234 5678</span>
              </li>
              <li className="flex items-start gap-2 text-gray-400">
                <MapPin className="h-5 w-5 mt-0.5 flex-shrink-0" />
                <span>Santiago, Chile</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2026 MegaSIM. Todos los derechos reservados.
          </p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              <Linkedin className="h-5 w-5" />
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              <Facebook className="h-5 w-5" />
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              <Twitter className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
