import { motion } from "motion/react";
import { ArrowRight, Tag, Percent, Sparkles } from "lucide-react";

interface PromoCardsProps {
  onPromoClick: (categoryName: string) => void;
}

export default function PromoCards({ onPromoClick }: PromoCardsProps) {
  const promos = [
    {
      id: "promo1",
      title: "Set Perfumería Fina L'Bel",
      subtitle: "Colección Exclusiva",
      description: "Lleva el perfume Mithyka + Serum Renovador con un 20% de descuento automático en tu orden.",
      discount: "20% OFF",
      bgGradient: "from-gold-900/90 via-gold-950/85 to-black/90",
      textColor: "text-white",
      btnStyle: "bg-gold-500 hover:bg-gold-600 text-white",
      image: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=600",
      filterCategory: "Perfumería"
    },
    {
      id: "promo2",
      title: "Hogar y Organización",
      subtitle: "Betterware Solutions",
      description: "Combina difusores ultrasónicos y cestas de mimbre para crear un ambiente equilibrado.",
      discount: "Combos Especiales",
      bgGradient: "from-amber-900/90 via-amber-950/85 to-stone-900/90",
      textColor: "text-white",
      btnStyle: "bg-amber-600 hover:bg-amber-700 text-white",
      image: "https://images.unsplash.com/photo-1608248597481-496100c8c836?auto=format&fit=crop&q=80&w=600",
      filterCategory: "Hogar"
    },
    {
      id: "promo3",
      title: "Belleza Radiante Yanbal",
      subtitle: "Tendencias de Verano",
      description: "Paletas de sombras intensas y bases que cuidan tu piel. Compra original con asesoría directa.",
      discount: "Novedad",
      bgGradient: "from-rose-900/90 via-rose-950/85 to-pink-950/90",
      textColor: "text-white",
      btnStyle: "bg-rose-500 hover:bg-rose-600 text-white",
      image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&q=80&w=600",
      filterCategory: "Belleza"
    }
  ];

  return (
    <section id="promociones" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 bg-rose-50 px-3.5 py-1.5 rounded-full mb-4 border border-rose-100">
            <Tag className="w-3.5 h-3.5 text-dusty-pink animate-pulse" />
            <span className="font-sans text-[10px] sm:text-xs font-semibold uppercase tracking-widest text-dusty-pink">
              Ofertas Imperdibles
            </span>
          </div>
          
          <h2 className="font-serif text-3xl sm:text-4xl text-gold-950 font-medium mb-4">
            Promociones Destacadas
          </h2>
          
          <p className="font-sans text-sm sm:text-base text-gray-500 leading-relaxed font-light max-w-2xl mx-auto">
            Disfruta de rebajas exclusivas y packs de temporada cuidadosamente armados para resaltar tu esencia y transformar tus espacios cotidianos.
          </p>
        </div>

        {/* Promos Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {promos.map((promo, idx) => (
            <motion.div
              key={promo.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative rounded-3xl overflow-hidden shadow-lg group aspect-[4/5] sm:aspect-[3/4] md:aspect-auto md:h-[480px] border border-gold-200/20"
            >
              {/* Background Product Image */}
              <img
                src={promo.image}
                alt={promo.title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              
              {/* Black/Color Overlay Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-t ${promo.bgGradient} opacity-90 transition-opacity duration-300`} />
              
              {/* Promo badge */}
              <div className="absolute top-6 left-6 bg-white/95 backdrop-blur-sm px-4 py-1.5 rounded-full shadow-md flex items-center space-x-1.5 z-10">
                <Percent className="w-3.5 h-3.5 text-dusty-pink" />
                <span className="font-sans text-xs font-bold text-dusty-pink uppercase tracking-wide">
                  {promo.discount}
                </span>
              </div>

              {/* Promo Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-8 z-10 text-white">
                <span className="font-sans text-xs font-semibold uppercase tracking-widest text-gold-300 mb-2 block">
                  {promo.subtitle}
                </span>
                
                <h3 className="font-serif text-2xl sm:text-3xl font-medium tracking-tight mb-3">
                  {promo.title}
                </h3>
                
                <p className="font-sans text-xs sm:text-sm text-gray-300 font-light leading-relaxed mb-6">
                  {promo.description}
                </p>

                <div>
                  <button
                    onClick={() => onPromoClick(promo.filterCategory)}
                    className={`inline-flex items-center space-x-2 font-sans font-medium text-xs sm:text-sm px-6 py-3 rounded-xl transition-all duration-300 cursor-pointer ${promo.btnStyle}`}
                  >
                    <span>Ver Colección</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
