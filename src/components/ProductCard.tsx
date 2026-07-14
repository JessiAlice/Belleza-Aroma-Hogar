import React, { useState, MouseEvent } from "react";
import { Star, ShoppingCart, Plus, Eye, Check } from "lucide-react";
import { Product } from "../types";

interface ProductCardProps {
  key?: string | number;
  product: Product;
  onAddToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export default function ProductCard({ product, onAddToCart, onQuickView }: ProductCardProps) {
  const [added, setAdded] = useState(false);

  const handleAddToCart = (e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    onAddToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="group bg-white rounded-2xl border border-gold-200/30 overflow-hidden shadow-sm hover:shadow-xl hover:shadow-gold-500/5 transition-all duration-300 flex flex-col justify-between h-full">
      
      {/* Product Image Wrapper */}
      <div className="relative aspect-square overflow-hidden bg-gold-50/20 cursor-pointer" onClick={() => onQuickView(product)}>
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        
        {/* Hover Action Triggers */}
        <div className="absolute inset-0 bg-gold-950/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-3">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            className="w-10 h-10 rounded-full bg-white text-gold-950 flex items-center justify-center shadow-md hover:bg-gold-500 hover:text-white transition-colors cursor-pointer"
            title="Vista Rápida"
          >
            <Eye className="w-4.5 h-4.5" />
          </button>
          
          <button
            onClick={handleAddToCart}
            className="w-10 h-10 rounded-full bg-white text-gold-950 flex items-center justify-center shadow-md hover:bg-gold-500 hover:text-white transition-colors cursor-pointer"
            title="Añadir al Carrito"
          >
            <ShoppingCart className="w-4.5 h-4.5" />
          </button>
        </div>

        {/* Brand Tag overlay */}
        <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm border border-gold-200/50 text-gold-900 font-sans text-[10px] sm:text-xs font-semibold px-2.5 py-1 rounded-lg shadow-sm">
          {product.brand}
        </span>

        {/* Out of stock overlay */}
        {!product.inStock && (
          <div className="absolute inset-0 bg-white/80 backdrop-blur-xs flex items-center justify-center">
            <span className="font-sans text-xs font-bold text-gray-500 uppercase tracking-widest bg-gray-100 border px-3 py-1.5 rounded-full">
              Agotado
            </span>
          </div>
        )}
      </div>

      {/* Product Details */}
      <div className="p-4 sm:p-5 flex-grow flex flex-col justify-between">
        
        <div className="space-y-1.5">
          {/* Category */}
          <span className="font-sans text-[10px] uppercase tracking-widest text-dusty-pink font-semibold">
            {product.category}
          </span>

          {/* Title */}
          <h3
            onClick={() => onQuickView(product)}
            className="font-sans text-sm font-semibold text-gold-950 line-clamp-1 group-hover:text-gold-600 transition-colors cursor-pointer"
            title={product.name}
          >
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center space-x-1 pt-0.5">
            <div className="flex items-center text-amber-400">
              <Star className="w-3 h-3 fill-current" />
              <span className="font-sans text-[11px] font-bold text-gray-700 ml-1">
                {product.rating}
              </span>
            </div>
            <span className="text-gray-300 text-xs">•</span>
            <span className="font-sans text-[10px] text-gray-400 font-light">Original</span>
          </div>

          {/* Brief Desc */}
          <p className="font-sans text-[11px] sm:text-xs text-gray-500 line-clamp-2 leading-relaxed font-light">
            {product.description}
          </p>
        </div>

        {/* Pricing and Cart Button */}
        <div className="mt-4 pt-3 border-t border-gold-50 flex items-center justify-between">
          <div>
            <span className="font-sans text-[10px] text-gray-400 block uppercase tracking-wider">Precio</span>
            <span className="font-sans text-sm sm:text-base font-bold text-gold-950">
              ${product.price.toLocaleString("es-MX", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </div>

          <button
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className={`font-sans font-semibold text-xs py-2.5 px-3.5 rounded-xl transition-all duration-300 cursor-pointer flex items-center space-x-1.5 ${
              added
                ? "bg-emerald-500 text-white"
                : "bg-gold-50 hover:bg-gold-500 text-gold-900 hover:text-white"
            }`}
          >
            {added ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Agregado</span>
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5" />
                <span>Agregar</span>
              </>
            )}
          </button>
        </div>

      </div>

    </div>
  );
}
