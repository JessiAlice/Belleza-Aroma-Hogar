import { Shield, Award, Heart, Sparkles, CheckCircle, Truck } from "lucide-react";
import { BENEFITS } from "../data";

export default function Benefits() {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Shield":
        return <Shield className="w-6 h-6 text-gold-500" />;
      case "Award":
        return <Award className="w-6 h-6 text-gold-500" />;
      case "Heart":
        return <Heart className="w-6 h-6 text-gold-500" />;
      case "Sparkles":
        return <Sparkles className="w-6 h-6 text-gold-500" />;
      case "CheckCircle":
        return <CheckCircle className="w-6 h-6 text-gold-500" />;
      case "Truck":
        return <Truck className="w-6 h-6 text-gold-500" />;
      default:
        return <CheckCircle className="w-6 h-6 text-gold-500" />;
    }
  };

  return (
    <section className="py-16 bg-white border-t border-b border-gold-100/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="font-serif text-3xl text-gold-900 font-medium mb-4">
            ¿Por qué comprar con nosotros?
          </h2>
          <p className="font-sans text-gray-500 font-light text-sm sm:text-base">
            Nos esforzamos cada día para ofrecerte la mejor experiencia de compra, 
            garantizando calidad y un servicio que supera tus expectativas.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {BENEFITS.map((benefit, index) => (
            <div
              key={index}
              className="group p-6 rounded-2xl bg-gold-50/30 hover:bg-gold-50/70 border border-gold-200/20 hover:border-gold-300/30 transition-all duration-300 shadow-sm hover:shadow-md"
            >
              <div className="w-12 h-12 rounded-xl bg-white border border-gold-200/30 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300 shadow-sm">
                {getIcon(benefit.icon)}
              </div>
              <h3 className="font-sans text-base font-semibold text-gold-900 mb-2">
                {benefit.title}
              </h3>
              <p className="font-sans text-xs sm:text-sm text-gray-500 leading-relaxed font-light">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
