import { motion } from "motion/react";
import { BRANDS } from "../data";
import { Sparkles } from "lucide-react";

export default function BrandsSection() {
  return (
    <section id="marcas" className="py-20 bg-warm-beige/30 relative">
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-gold-200/10 rounded-full blur-3xl -translate-y-1/2" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 bg-gold-100/50 px-3.5 py-1.5 rounded-full mb-4 border border-gold-200/30">
            <Sparkles className="w-3.5 h-3.5 text-gold-500" />
            <span className="font-sans text-[10px] sm:text-xs font-semibold uppercase tracking-widest text-gold-800">
              Marcas de Prestigio
            </span>
          </div>
          
          <h2 className="font-serif text-3xl sm:text-4xl text-gold-900 font-medium mb-4">
            Alianzas que inspiran confianza
          </h2>
          
          <p className="font-sans text-sm sm:text-base text-gray-600 leading-relaxed max-w-2xl mx-auto font-light">
            Trabajamos con marcas reconocidas por su calidad, innovación y confianza para ofrecerte productos que cuidan de ti y de tu hogar.
          </p>
        </div>

        {/* Brands Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8">
          {BRANDS.map((brand, index) => (
            <motion.div
              key={brand.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="bg-white rounded-2xl p-5 border border-gold-200/25 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col items-center text-center group"
            >
              {/* Brand Logo Wrapper */}
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden mb-4 border-2 border-gold-100/30 shadow-inner relative flex items-center justify-center bg-gold-50/20">
                <img
                  src={brand.logo}
                  alt={`Logotipo de ${brand.name}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gold-900/5 mix-blend-multiply opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Category tag */}
              <span className="font-sans text-[10px] tracking-wider text-dusty-pink font-semibold bg-dusty-pink-light px-2.5 py-0.5 rounded-full mb-2">
                {brand.category}
              </span>

              {/* Brand Name */}
              <h3 className="font-sans text-base font-semibold text-gold-950 mb-1 group-hover:text-gold-600 transition-colors duration-200">
                {brand.name}
              </h3>

              {/* Description */}
              <p className="font-sans text-[11px] sm:text-xs text-gray-500 leading-relaxed font-light mt-1">
                {brand.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
