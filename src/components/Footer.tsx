import { Mail, Phone, MapPin, Sparkles, Facebook, Instagram, MessageCircle, Flame } from "lucide-react";

interface FooterProps {
  onNavToSection: (sectionId: string) => void;
}

export default function Footer({ onNavToSection }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const links = [
    { label: "Inicio", target: "inicio" },
    { label: "Productos", target: "productos" },
    { label: "Marcas", target: "marcas" },
    { label: "Promociones", target: "promociones" },
    { label: "Nosotros", target: "nosotros" },
    { label: "Contacto", target: "contacto" },
  ];

  return (
    <footer className="bg-gold-950 text-white pt-16 pb-8 relative overflow-hidden border-t border-gold-900">
      {/* Subtle graphic accent */}
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-gold-500/5 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-gold-900/60">
          
          {/* Column 1: Brand Intro */}
          <div className="lg:col-span-4 space-y-4">
            <button
              onClick={() => onNavToSection("inicio")}
              className="flex items-center space-x-2 text-left group"
            >
              <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-gold-400 to-gold-200 flex items-center justify-center">
                <Sparkles className="w-4.5 h-4.5 text-gold-950" />
              </div>
              <div>
                <span className="block font-serif text-lg font-bold tracking-wide text-gold-100">
                  Belleza, Aroma
                </span>
                <span className="block font-sans text-[10px] tracking-widest text-gold-300 uppercase font-medium">
                  & Hogar
                </span>
              </div>
            </button>
            
            <p className="font-sans text-xs sm:text-sm text-gold-200/70 leading-relaxed font-light">
              Brindamos bienestar a través de productos cosméticos, de perfumería fina y del hogar que resaltan tu elegancia y llenan tus espacios favoritos de armonía.
            </p>

            <div className="flex items-center space-x-3 pt-2">
              <a href="https://facebook.com" className="w-8 h-8 rounded-full bg-gold-900/50 hover:bg-gold-500 hover:text-gold-950 flex items-center justify-center transition-all duration-300">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="https://instagram.com" className="w-8 h-8 rounded-full bg-gold-900/50 hover:bg-gold-500 hover:text-gold-950 flex items-center justify-center transition-all duration-300">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="https://wa.me/1234567890" className="w-8 h-8 rounded-full bg-gold-900/50 hover:bg-gold-500 hover:text-gold-950 flex items-center justify-center transition-all duration-300">
                <MessageCircle className="w-4 h-4" />
              </a>
              <a href="https://tiktok.com" className="w-8 h-8 rounded-full bg-gold-900/50 hover:bg-gold-500 hover:text-gold-950 flex items-center justify-center transition-all duration-300">
                <Flame className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-sans text-xs font-semibold uppercase tracking-wider text-gold-300">
              Navegación
            </h4>
            <ul className="space-y-2">
              {links.map((link) => (
                <li key={link.target}>
                  <button
                    onClick={() => onNavToSection(link.target)}
                    className="font-sans text-xs sm:text-sm text-gold-200/70 hover:text-gold-300 hover:translate-x-1 transition-all duration-200 text-left cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Brand Partner tags */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-sans text-xs font-semibold uppercase tracking-wider text-gold-300">
              Nuestras Marcas
            </h4>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {["Yanbal", "Cy Zone", "L'Bel", "Ésika", "Avon", "Leonisa", "Betterware", "Productos Boom"].map((item) => (
                <span
                  key={item}
                  className="font-sans text-[10px] sm:text-xs text-gold-200/80 bg-gold-900/40 border border-gold-900 px-2.5 py-1 rounded-lg"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Column 4: Location / Hour info */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-sans text-xs font-semibold uppercase tracking-wider text-gold-300">
              Atención Telefónica
            </h4>
            <ul className="space-y-2.5">
              <li className="flex items-center space-x-2.5 text-gold-200/70">
                <Phone className="w-4 h-4 text-gold-400" />
                <span className="font-sans text-xs sm:text-sm">+1 (555) 019-2834</span>
              </li>
              <li className="flex items-center space-x-2.5 text-gold-200/70">
                <Mail className="w-4 h-4 text-gold-400" />
                <span className="font-sans text-xs sm:text-sm">contacto@bellezaaromahogar.com</span>
              </li>
              <li className="flex items-start space-x-2.5 text-gold-200/70">
                <MapPin className="w-4 h-4 text-gold-400 mt-0.5" />
                <span className="font-sans text-xs sm:text-sm">Av. Principal de la Estética #405, Zona Central</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Footer legal & rights */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-sans text-xs text-gold-300/50 text-center md:text-left">
            &copy; {currentYear} Belleza, Aroma & Hogar. Todos los derechos reservados.
          </p>
          
          <div className="flex items-center space-x-4">
            <a href="#" className="font-sans text-[11px] text-gold-300/40 hover:text-gold-300 transition-colors">
              Políticas de Privacidad
            </a>
            <span className="text-gold-900 text-xs">•</span>
            <a href="#" className="font-sans text-[11px] text-gold-300/40 hover:text-gold-300 transition-colors">
              Términos & Condiciones
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
