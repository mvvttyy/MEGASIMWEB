import { Link } from "react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <div className="text-3xl text-primary">
              <span className="font-bold">MEGA</span>
              <span className="font-light">SIM</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link to="/soluciones" className="text-foreground hover:text-primary transition-colors">
              Soluciones
            </Link>
            <Link to="/industrias" className="text-foreground hover:text-primary transition-colors">
              Industrias
            </Link>
            <Link to="/contacto">
              <Button className="bg-primary hover:bg-accent">
                Contáctanos
              </Button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="h-6 w-6 text-foreground" />
            ) : (
              <Menu className="h-6 w-6 text-foreground" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden pb-4 space-y-3">
            <Link
              to="/soluciones"
              className="block py-2 text-foreground hover:text-primary transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Soluciones
            </Link>
            <Link
              to="/industrias"
              className="block py-2 text-foreground hover:text-primary transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Industrias
            </Link>
            <Link to="/contacto" onClick={() => setIsMenuOpen(false)}>
              <Button className="w-full bg-primary hover:bg-accent">
                Contáctanos
              </Button>
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
