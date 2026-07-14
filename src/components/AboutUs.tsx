import { motion } from "motion/react";
import { Check, Sparkles, Heart, Smile, Lock } from "lucide-react";

export default function AboutUs() {
  const highlights = [
    { icon: <Heart className="w-4 h-4 text-dusty-pink" />, label: "Bienestar & Cuidado" },
    { icon: <Sparkles className="w-4 h-4 text-gold-500" />, label: "Aromaterapia & Esencias" },
    { icon: <Smile className="w-4 h-4 text-gold-500" />, label: "Atención Excepcional" },
    { icon: <Lock className="w-4 h-4 text-dusty-pink" />, label: "Transacciones Seguras" },
  ];

  return (
    <section id="nosotros" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative ambient background curves */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold-100/30 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Column 1: Image Collage */}
          <div className="lg:col-span-5 relative order-last lg:order-first">
            <div className="relative mx-auto max-w-[400px]">
              {/* Elegant main image */}
              <div className="rounded-3xl overflow-hidden border border-gold-200/30 shadow-2xl shadow-gold-500/5 aspect-[4/5]">
                <img
                  src="https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?auto=format&fit=crop&q=80&w=600"
                  alt="Nuestra Esencia"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              {/* Overlapping secondary decorative cards */}
              <div className="absolute -bottom-6 -right-6 bg-gold-50 p-4 rounded-2xl shadow-xl border border-gold-200/50 hidden sm:block max-w-[180px]">
                <span className="block font-serif text-3xl font-semibold text-gold-700">100%</span>
                <span className="block font-sans text-xs text-gold-900 font-medium">Original Garantizado</span>
                <p className="font-sans text-[10px] text-gray-500 font-light mt-1">
                  Sello directo de distribuidor autorizado.
                </p>
              </div>

              {/* Little floral accent badge */}
              <div className="absolute -top-5 -left-5 bg-white p-3.5 rounded-full shadow-lg border border-gold-200/40">
                <Sparkles className="w-6 h-6 text-gold-500 animate-pulse" />
              </div>
            </div>
          </div>

          {/* Column 2: Text Content */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center space-x-2 bg-dusty-pink-light px-3.5 py-1.5 rounded-full border border-dusty-pink/20">
              <span className="font-sans text-[10px] sm:text-xs font-semibold uppercase tracking-widest text-dusty-pink">
                Nuestra Identidad
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl text-gold-950 font-medium tracking-tight">
              ¿Quiénes Somos?
            </h2>

            {/* Main paragraph description (MANDATORY EXACT text) */}
            <p className="font-sans text-sm sm:text-base text-gray-700 leading-relaxed font-light bg-gold-50/50 p-6 rounded-2xl border-l-4 border-gold-400">
              En <strong className="text-gold-950 font-semibold">Belleza, Aroma & Hogar</strong> somos una tienda comprometida con brindar productos de calidad que resalten tu belleza, llenen de aroma tus espacios y hagan de tu hogar un lugar más cómodo y acogedor. Nos esforzamos por ofrecer atención personalizada, precios competitivos y una experiencia de compra segura y confiable.
            </p>

            <div className="pt-4 space-y-4">
              <h3 className="font-sans text-sm font-semibold text-gold-900 uppercase tracking-wider">
                Nuestra Promesa de Servicio
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {highlights.map((item, idx) => (
                  <div key={idx} className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-full bg-gold-50 border border-gold-200/30 flex items-center justify-center flex-shrink-0">
                      {item.icon}
                    </div>
                    <span className="font-sans text-xs sm:text-sm text-gray-600 font-medium">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 flex items-center space-x-4">
              <div className="flex -space-x-2">
                <div className="w-8 h-8 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100" alt="Avatar" referrerPolicy="no-referrer" />
                </div>
                <div className="w-8 h-8 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100" alt="Avatar" referrerPolicy="no-referrer" />
                </div>
                <div className="w-8 h-8 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=100" alt="Avatar" referrerPolicy="no-referrer" />
                </div>
              </div>
              <p className="font-sans text-xs text-gray-500 font-light">
                Más de <strong className="text-gold-900 font-semibold">+1,200 clientes</strong> satisfechos en toda la región.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
