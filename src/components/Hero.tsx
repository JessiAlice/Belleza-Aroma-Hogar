import { motion } from "motion/react";
import { Sparkles, ArrowRight, ShoppingBag } from "lucide-react";

interface HeroProps {
  onShopNow: () => void;
}

export default function Hero({ onShopNow }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-gold-50 via-warm-beige to-white py-16 lg:py-24">
      {/* Decorative ambient elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-dusty-pink/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold-200/20 rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Text Content */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center space-x-2 bg-gold-100/60 border border-gold-300/30 px-4 py-1.5 rounded-full"
            >
              <Sparkles className="w-4 h-4 text-gold-500" />
              <span className="font-sans text-xs font-semibold tracking-wider text-gold-800 uppercase">
                Estilo • Bienestar • Calidad
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-serif text-4xl sm:text-5xl lg:text-6xl text-gold-900 leading-tight tracking-tight font-medium"
            >
              Todo lo que necesitas para{" "}
              <span className="text-dusty-pink italic block sm:inline">cuidar tu belleza</span>,{" "}
              <span className="relative inline-block">
                perfumar tu vida
                <span className="absolute left-0 bottom-1 w-full h-[3px] bg-gold-300/40 rounded" />
              </span>{" "}
              y hacer de tu hogar un lugar especial.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-sans text-base sm:text-lg text-gray-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-light"
            >
              Descubre un catálogo de excelencia donde la elegancia y la cercanía se unen. 
              Trabajamos con marcas líderes para ofrecerte el bienestar que tú y tu hogar merecen.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <button
                onClick={onShopNow}
                className="w-full sm:w-auto bg-gold-500 hover:bg-gold-600 active:bg-gold-700 text-white font-sans font-medium px-8 py-4 rounded-full shadow-lg hover:shadow-xl hover:shadow-gold-500/20 transition-all duration-300 flex items-center justify-center space-x-2 group cursor-pointer"
              >
                <span>Comprar Ahora</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
              </button>
              
              <button
                onClick={() => {
                  const el = document.getElementById("nosotros");
                  el?.scrollIntoView({ behavior: "smooth" });
                }}
                className="w-full sm:w-auto bg-white hover:bg-gold-50 text-gold-900 border border-gold-300/40 px-8 py-4 rounded-full font-sans font-medium transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer"
              >
                <span>Conócenos</span>
              </button>
            </motion.div>
          </div>

          {/* Visual Presentation Collage */}
          <div className="lg:col-span-5 relative mt-8 lg:mt-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative w-full aspect-square max-w-[440px] mx-auto"
            >
              {/* Main Background Aesthetic Circle */}
              <div className="absolute inset-4 rounded-full border-2 border-dashed border-gold-300/30 animate-spin-slow" />
              <div className="absolute inset-12 rounded-full bg-gradient-to-tr from-gold-100 to-dusty-pink/15 -z-10" />

              {/* Top Image: Perfume & Cosmetics (Luxury Fragrance) */}
              <motion.div
                whileHover={{ y: -5, scale: 1.02 }}
                className="absolute top-0 right-4 w-44 sm:w-52 aspect-[3/4] rounded-2xl overflow-hidden shadow-xl shadow-gold-900/5 border border-white"
              >
                <img
                  src="https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=500"
                  alt="Perfumería Fina"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent flex items-end p-3">
                  <span className="font-sans text-xs font-semibold text-white tracking-wide">
                    Perfumes Premium
                  </span>
                </div>
              </motion.div>

              {/* Bottom Left Image: Cosmetics / Skin Care */}
              <motion.div
                whileHover={{ y: -5, scale: 1.02 }}
                className="absolute bottom-4 left-0 w-40 sm:w-48 aspect-square rounded-2xl overflow-hidden shadow-xl shadow-gold-900/5 border border-white"
              >
                <img
                  src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&q=80&w=500"
                  alt="Belleza y Cosméticos"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent flex items-end p-3">
                  <span className="font-sans text-xs font-semibold text-white tracking-wide">
                    Cosméticos de Calidad
                  </span>
                </div>
              </motion.div>

              {/* Bottom Right Image: Hogar / Aromas (Candles) */}
              <motion.div
                whileHover={{ y: -5, scale: 1.02 }}
                className="absolute bottom-12 right-2 w-36 sm:w-44 aspect-square rounded-2xl overflow-hidden shadow-xl shadow-gold-900/5 border border-white"
              >
                <img
                  src="https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&q=80&w=500"
                  alt="Velas y Hogar"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent flex items-end p-3">
                  <span className="font-sans text-xs font-semibold text-white tracking-wide">
                    Hogar & Armonía
                  </span>
                </div>
              </motion.div>

              {/* Floating badge */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="absolute -top-4 left-4 bg-white/95 backdrop-blur-md border border-gold-300/40 py-2.5 px-4 rounded-2xl shadow-lg flex items-center space-x-2.5"
              >
                <div className="w-7 h-7 bg-dusty-pink-light text-dusty-pink rounded-full flex items-center justify-center">
                  <ShoppingBag className="w-3.5 h-3.5" />
                </div>
                <div>
                  <span className="block font-sans text-[10px] uppercase tracking-wider text-gray-400 font-medium leading-none">
                    Marcas
                  </span>
                  <span className="font-serif text-xs font-semibold text-gold-900">
                    100% Originales
                  </span>
                </div>
              </motion.div>

            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
