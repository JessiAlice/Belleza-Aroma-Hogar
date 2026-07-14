import { useState } from "react";
import { ShoppingBag, Search, Menu, X, Sparkles } from "lucide-react";
import { CartItem } from "../types";

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  cart: CartItem[];
  setIsCartOpen: (isOpen: boolean) => void;
  onScrollToSection: (sectionId: string) => void;
}

export default function Header({
  activeTab,
  setActiveTab,
  searchQuery,
  setSearchQuery,
  cart,
  setIsCartOpen,
  onScrollToSection,
}: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showSearch, setShowSearch] = useState(false);

  const navItems = [
    { id: "inicio", label: "Inicio" },
    { id: "productos", label: "Productos" },
    { id: "marcas", label: "Marcas" },
    { id: "promociones", label: "Promociones" },
    { id: "nosotros", label: "Nosotros" },
    { id: "contacto", label: "Contacto" },
  ];

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    setIsMobileMenuOpen(false);
    onScrollToSection(id);
  };

  return (
    <header className="sticky top-0 z-40 w-full transition-all duration-300 glass-gold border-b border-gold-200/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <button
            onClick={() => handleNavClick("inicio")}
            className="flex items-center space-x-2 text-left group"
          >
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-gold-400 to-gold-200 flex items-center justify-center shadow-md shadow-gold-300/20 group-hover:scale-105 transition-transform duration-300">
              <Sparkles className="w-5 h-5 text-white animate-pulse" />
            </div>
            <div>
              <span className="block font-serif text-lg sm:text-xl font-semibold tracking-wide text-gold-900 leading-none">
                Belleza, Aroma
              </span>
              <span className="block font-sans text-xs tracking-widest text-gold-600 uppercase font-medium">
                & Hogar
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`px-3 py-2 rounded-full text-sm font-medium tracking-wide transition-all duration-300 ${
                  activeTab === item.id
                    ? "bg-gold-100 text-gold-800 shadow-sm"
                    : "text-gray-600 hover:text-gold-600 hover:bg-gold-50/50"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-3">
            {/* Search Toggle */}
            <div className="relative flex items-center">
              {showSearch ? (
                <div className="flex items-center bg-white border border-gold-300/50 rounded-full px-3 py-1 shadow-sm w-44 sm:w-64 animate-in fade-in slide-in-from-right duration-200">
                  <Search className="w-4 h-4 text-gold-400 mr-2 flex-shrink-0" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Buscar producto..."
                    className="w-full text-xs text-gray-800 focus:outline-none bg-transparent"
                    autoFocus
                  />
                  <button
                    onClick={() => {
                      setSearchQuery("");
                      setShowSearch(false);
                    }}
                    className="text-gray-400 hover:text-gray-600 ml-1"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setShowSearch(true)}
                  className="p-2 rounded-full text-gray-600 hover:text-gold-600 hover:bg-gold-50 transition-all duration-200"
                  title="Buscar"
                >
                  <Search className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="p-2 rounded-full text-gray-600 hover:text-gold-600 hover:bg-gold-50 transition-all duration-200 relative group"
              title="Ver Carrito de Compras"
            >
              <ShoppingBag className="w-5.5 h-5.5 group-hover:scale-105 transition-transform duration-200" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-dusty-pink text-white font-sans text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center animate-bounce shadow-md">
                  {totalItems}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 md:hidden rounded-full text-gray-600 hover:text-gold-600 hover:bg-gold-50 transition-all duration-200"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-warm-beige border-b border-gold-200/40 px-4 pt-2 pb-6 space-y-2 shadow-inner animate-in fade-in slide-in-from-top duration-300">
          <div className="flex flex-col space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`px-4 py-3 rounded-xl text-base font-medium text-left transition-all duration-200 ${
                  activeTab === item.id
                    ? "bg-gold-100 text-gold-900 font-semibold"
                    : "text-gray-700 hover:text-gold-700 hover:bg-gold-50"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
          
          <div className="pt-2 border-t border-gold-200/20">
            <div className="flex items-center bg-white border border-gold-300/40 rounded-xl px-3 py-2.5 shadow-sm">
              <Search className="w-4 h-4 text-gold-400 mr-2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar productos en toda la tienda..."
                className="w-full text-sm text-gray-800 focus:outline-none bg-transparent"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="text-gray-400 hover:text-gray-600 ml-1"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
