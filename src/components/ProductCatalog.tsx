import React, { useState, useMemo } from "react";
import { CATEGORIES, BRANDS } from "../data";
import { Product } from "../types";
import ProductCard from "./ProductCard";
import { Search, SlidersHorizontal, X, Star, ShoppingCart, Plus, Minus, Check, HelpCircle } from "lucide-react";

interface ProductCatalogProps {
  products: Product[];
  onAddToCart: (product: Product, quantity?: number) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export default function ProductCatalog({
  products,
  onAddToCart,
  searchQuery,
  setSearchQuery,
}: ProductCatalogProps) {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedBrand, setSelectedBrand] = useState("all");
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [quickViewQty, setQuickViewQty] = useState(1);
  const [quickViewAdded, setQuickViewAdded] = useState(false);

  // Filter products based on search queries, active category and brands
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesSearch =
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory =
        selectedCategory === "all" || p.category === selectedCategory;

      const matchesBrand =
        selectedBrand === "all" || p.brand.toLowerCase() === selectedBrand.toLowerCase();

      return matchesSearch && matchesCategory && matchesBrand;
    });
  }, [products, searchQuery, selectedCategory, selectedBrand]);

  const handleOpenQuickView = (product: Product) => {
    setQuickViewProduct(product);
    setQuickViewQty(1);
    setQuickViewAdded(false);
  };

  const handleQuickViewAdd = () => {
    if (!quickViewProduct) return;
    onAddToCart(quickViewProduct, quickViewQty);
    setQuickViewAdded(true);
    setTimeout(() => {
      setQuickViewAdded(false);
      setQuickViewProduct(null);
    }, 1800);
  };

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    setSelectedBrand("all");
  };

  return (
    <section id="productos" className="py-24 bg-gold-50/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="font-sans text-[10px] sm:text-xs font-semibold uppercase tracking-widest text-dusty-pink bg-dusty-pink-light px-3 py-1.5 rounded-full">
              Catálogo de Excelencia
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-gold-950 font-medium mt-4 mb-2">
              Explora nuestros productos
            </h2>
            <p className="font-sans text-xs sm:text-sm text-gray-500 font-light max-w-xl">
              Organizado detalladamente para ayudarte a encontrar artículos de belleza original, cuidado de prestigio y organización elegante.
            </p>
          </div>

          {/* Inline search bar if header isn't active */}
          <div className="flex items-center space-x-2 w-full md:w-auto max-w-sm bg-white border border-gold-200 rounded-xl px-4 py-3 shadow-xs">
            <Search className="w-4 h-4 text-gold-400 flex-shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar por nombre, marca o palabra..."
              className="w-full text-xs sm:text-sm text-gray-800 focus:outline-none bg-transparent"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery("")} className="text-gray-400 hover:text-gray-600">
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Categories Bar */}
        <div className="flex overflow-x-auto pb-4 gap-2 scrollbar-none mb-10 -mx-4 px-4 sm:mx-0 sm:px-0">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`font-sans text-xs sm:text-sm px-5 py-3 rounded-xl font-medium whitespace-nowrap transition-all duration-300 cursor-pointer border ${
                selectedCategory === cat.id
                  ? "bg-gold-500 text-white border-gold-500 shadow-md shadow-gold-500/10 font-semibold"
                  : "bg-white text-gray-600 border-gold-200 hover:border-gold-400 hover:bg-gold-50/40"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Sub-Filters: Brand Selector */}
        <div className="flex flex-wrap items-center gap-3 mb-8 bg-white p-4 rounded-2xl border border-gold-200/40">
          <div className="flex items-center space-x-2 text-gold-900 font-sans text-xs font-semibold uppercase tracking-wider mr-2">
            <SlidersHorizontal className="w-4 h-4 text-gold-500" />
            <span>Filtrar por Marca:</span>
          </div>
          
          <button
            onClick={() => setSelectedBrand("all")}
            className={`font-sans text-xs px-3.5 py-1.5 rounded-full border transition-all duration-200 cursor-pointer ${
              selectedBrand === "all"
                ? "bg-gold-100 text-gold-900 border-gold-300 font-medium"
                : "bg-gold-50/10 text-gray-500 border-gold-100 hover:border-gold-300 hover:text-gold-900"
            }`}
          >
            Todas las Marcas
          </button>

          {BRANDS.map((b) => (
            <button
              key={b.id}
              onClick={() => setSelectedBrand(b.id)}
              className={`font-sans text-xs px-3.5 py-1.5 rounded-full border transition-all duration-200 cursor-pointer ${
                selectedBrand.toLowerCase() === b.id.toLowerCase()
                  ? "bg-gold-100 text-gold-900 border-gold-300 font-medium"
                  : "bg-gold-50/10 text-gray-500 border-gold-100 hover:border-gold-300 hover:text-gold-900"
              }`}
            >
              {b.name}
            </button>
          ))}
        </div>

        {/* Dynamic Items Counter */}
        <div className="flex justify-between items-center mb-6">
          <p className="font-sans text-xs text-gray-400 font-light">
            Mostrando <strong className="text-gold-900 font-semibold">{filteredProducts.length}</strong> productos
          </p>
          {(selectedCategory !== "all" || selectedBrand !== "all" || searchQuery) && (
            <button
              onClick={resetFilters}
              className="font-sans text-xs font-semibold text-dusty-pink hover:text-gold-600 transition-colors flex items-center space-x-1"
            >
              <X className="w-3.5 h-3.5" />
              <span>Limpiar filtros</span>
            </button>
          )}
        </div>

        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-gold-200/30 shadow-sm space-y-4">
            <HelpCircle className="w-12 h-12 text-gold-300 mx-auto" />
            <h3 className="font-serif text-xl text-gold-950 font-medium">No se encontraron productos</h3>
            <p className="font-sans text-xs sm:text-sm text-gray-400 max-w-md mx-auto leading-relaxed">
              No hallamos productos que coincidan con la búsqueda "{searchQuery}" o filtros seleccionados. Intenta modificando los filtros.
            </p>
            <button
              onClick={resetFilters}
              className="bg-gold-500 hover:bg-gold-600 text-white font-sans text-xs font-semibold py-2.5 px-6 rounded-full transition-colors cursor-pointer"
            >
              Restablecer todos los filtros
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={(p) => onAddToCart(p)}
                onQuickView={handleOpenQuickView}
              />
            ))}
          </div>
        )}

      </div>

      {/* Quick View Modal */}
      {quickViewProduct && (
        <div className="fixed inset-0 z-50 overflow-y-auto" role="dialog" aria-modal="true">
          <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
            {/* Backdrop */}
            <div
              onClick={() => setQuickViewProduct(null)}
              className="fixed inset-0 bg-stone-900/60 backdrop-blur-xs transition-opacity"
            />

            {/* Centered Modal content box */}
            <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
            <div className="inline-block align-bottom bg-white rounded-3xl text-left overflow-hidden shadow-2xl transform transition-all sm:my-8 sm:align-middle sm:max-w-3xl sm:w-full border border-gold-200/40">
              
              {/* Close Button */}
              <button
                onClick={() => setQuickViewProduct(null)}
                className="absolute top-4 right-4 z-10 p-1.5 rounded-full bg-white/80 backdrop-blur-sm text-gray-400 hover:text-gray-600 border border-gold-200/30 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2">
                {/* Product Image */}
                <div className="aspect-square bg-gold-50/10 relative">
                  <img
                    src={quickViewProduct.image}
                    alt={quickViewProduct.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute top-4 left-4 bg-gold-500 text-white font-sans text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                    {quickViewProduct.brand}
                  </span>
                </div>

                {/* Details */}
                <div className="p-6 sm:p-8 flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <span className="font-sans text-[10px] uppercase tracking-widest text-dusty-pink font-semibold block">
                      {quickViewProduct.category}
                    </span>
                    
                    <h3 className="font-serif text-2xl font-bold text-gold-950 leading-tight">
                      {quickViewProduct.name}
                    </h3>

                    {/* Rating stars */}
                    <div className="flex items-center space-x-1.5 pt-1">
                      <div className="flex items-center text-gold-400">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3.5 h-3.5 ${
                              i < Math.floor(quickViewProduct.rating)
                                ? "fill-current"
                                : "text-gray-200"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="font-sans text-xs font-bold text-gold-900">
                        {quickViewProduct.rating}
                      </span>
                      <span className="text-gray-300 text-xs">|</span>
                      <span className="font-sans text-xs text-gray-400">Sello de Autenticidad</span>
                    </div>

                    <p className="font-sans text-xs sm:text-sm text-gray-500 leading-relaxed font-light">
                      {quickViewProduct.description}
                    </p>
                  </div>

                  <div className="space-y-4">
                    {/* Price and Stock */}
                    <div className="flex items-end justify-between">
                      <div>
                        <span className="font-sans text-[10px] text-gray-400 block uppercase tracking-wider">Precio Unitario</span>
                        <span className="font-sans text-xl sm:text-2xl font-bold text-gold-950">
                          ${quickViewProduct.price.toLocaleString("es-MX", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                      </div>
                      
                      <span className={`font-sans text-xs font-semibold px-3 py-1 rounded-full ${
                        quickViewProduct.inStock
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-100"
                          : "bg-red-50 text-red-700 border border-red-100"
                      }`}>
                        {quickViewProduct.inStock ? "Disponible en stock" : "Agotado temporalmente"}
                      </span>
                    </div>

                    {/* Quantity selectors & CTA */}
                    {quickViewProduct.inStock && (
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center border border-gold-300 rounded-xl overflow-hidden bg-white shadow-xs">
                          <button
                            onClick={() => setQuickViewQty(Math.max(1, quickViewQty - 1))}
                            className="p-2 text-gray-500 hover:bg-gold-50 hover:text-gold-900 transition-colors"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="font-sans text-sm font-semibold px-4 text-gold-950 min-w-8 text-center">
                            {quickViewQty}
                          </span>
                          <button
                            onClick={() => setQuickViewQty(quickViewQty + 1)}
                            className="p-2 text-gray-500 hover:bg-gold-50 hover:text-gold-900 transition-colors"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <button
                          onClick={handleQuickViewAdd}
                          className={`flex-grow font-sans font-semibold text-xs sm:text-sm py-3 px-5 rounded-xl transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer ${
                            quickViewAdded
                              ? "bg-emerald-500 text-white"
                              : "bg-gold-500 hover:bg-gold-600 text-white shadow-md shadow-gold-500/10"
                          }`}
                        >
                          {quickViewAdded ? (
                            <>
                              <Check className="w-4 h-4" />
                              <span>¡Añadido al Carrito!</span>
                            </>
                          ) : (
                            <>
                              <ShoppingCart className="w-4 h-4" />
                              <span>Añadir {quickViewQty} al Carrito</span>
                            </>
                          )}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

    </section>
  );
}
