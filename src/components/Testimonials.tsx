import { motion } from "motion/react";
import { Star, Quote, CheckCircle } from "lucide-react";
import { TESTIMONIALS } from "../data";

export default function Testimonials() {
  return (
    <section className="py-24 bg-gold-50/25 relative overflow-hidden border-t border-b border-gold-200/20">
      {/* Visual background details */}
      <div className="absolute top-0 left-1/2 w-96 h-96 bg-dusty-pink/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-sans text-[10px] sm:text-xs font-semibold uppercase tracking-widest text-gold-600 bg-gold-100/50 px-3 py-1.5 rounded-full">
            Nuestros Clientes Opinan
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-gold-950 font-medium mt-4 mb-3">
            Testimonios de Bienestar
          </h2>
          <p className="font-sans text-sm sm:text-base text-gray-500 font-light max-w-xl mx-auto">
            La satisfacción y alegría de quienes eligen cuidarse y embellecer sus hogares con nosotros es nuestra mayor recompensa.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial, idx) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -4 }}
              className="bg-white rounded-2xl p-8 border border-gold-200/30 shadow-sm hover:shadow-md relative flex flex-col justify-between transition-all duration-300"
            >
              {/* Quote Mark */}
              <div className="absolute top-6 right-8 text-gold-100">
                <Quote className="w-10 h-10 transform rotate-180" />
              </div>

              {/* Main review */}
              <div className="space-y-4">
                {/* Stars */}
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < testimonial.rating
                          ? "text-gold-400 fill-gold-400"
                          : "text-gray-200"
                      }`}
                    />
                  ))}
                </div>

                {/* Content */}
                <p className="font-sans text-xs sm:text-sm text-gray-600 italic leading-relaxed font-light relative z-10">
                  "{testimonial.content}"
                </p>
              </div>

              {/* User Bio Footer */}
              <div className="mt-8 pt-6 border-t border-gold-100 flex items-center justify-between">
                <div>
                  <h4 className="font-sans text-sm font-semibold text-gold-950">
                    {testimonial.name}
                  </h4>
                  <span className="font-sans text-[11px] text-gray-400 font-light block">
                    {testimonial.role} • {testimonial.date}
                  </span>
                </div>

                <div className="flex items-center space-x-1 bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-full border border-emerald-100">
                  <CheckCircle className="w-3.5 h-3.5" />
                  <span className="font-sans text-[10px] font-semibold uppercase tracking-wider">
                    Verificado
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
