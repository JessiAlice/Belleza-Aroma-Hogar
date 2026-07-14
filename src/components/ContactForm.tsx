import React, { useState, FormEvent } from "react";
import { motion } from "motion/react";
import { Send, Phone, Mail, MapPin, Clock, CheckCircle, MessageCircle, Facebook, Instagram, Flame } from "lucide-react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    nombre: "",
    correo: "",
    telefono: "",
    mensaje: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.nombre || !formData.correo || !formData.mensaje) {
      setStatus("error");
      return;
    }

    setStatus("sending");
    
    // Simulate API call
    setTimeout(() => {
      setStatus("success");
      setFormData({ nombre: "", correo: "", telefono: "", mensaje: "" });
    }, 1500);
  };

  const socialLinks = [
    {
      name: "WhatsApp",
      url: "https://wa.me/1234567890?text=Hola,%20quisiera%20hacer%20una%20consulta%20en%20Belleza,%20Aroma%20&%20Hogar",
      icon: <MessageCircle className="w-5 h-5" />,
      colorClass: "bg-emerald-500 hover:bg-emerald-600 text-white shadow-emerald-500/20",
    },
    {
      name: "Facebook",
      url: "https://facebook.com/bellezaaromahogar",
      icon: <Facebook className="w-5 h-5" />,
      colorClass: "bg-blue-600 hover:bg-blue-700 text-white shadow-blue-600/20",
    },
    {
      name: "Instagram",
      url: "https://instagram.com/bellezaaromahogar",
      icon: <Instagram className="w-5 h-5" />,
      colorClass: "bg-gradient-to-tr from-yellow-500 via-pink-500 to-purple-600 hover:opacity-90 text-white shadow-pink-500/20",
    },
    {
      name: "TikTok",
      url: "https://tiktok.com/@bellezaaromahogar",
      icon: <Flame className="w-5 h-5" />, // Or another modern representing icon
      colorClass: "bg-stone-900 hover:bg-black text-white shadow-stone-900/20",
    },
  ];

  return (
    <section id="contacto" className="py-24 bg-warm-beige/25 relative overflow-hidden">
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-gold-200/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-sans text-[10px] sm:text-xs font-semibold uppercase tracking-widest text-gold-700 bg-gold-100/50 px-3 py-1.5 rounded-full">
            Estamos para Ayudarte
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-gold-950 font-medium mt-4 mb-3">
            Contacta con Nosotros
          </h2>
          <p className="font-sans text-sm sm:text-base text-gray-500 font-light max-w-xl mx-auto">
            ¿Tienes dudas sobre algún producto o marca? Envíanos tus datos o conéctate directamente en nuestras redes sociales.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Column 1: Contact Info / Social Links */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-6 bg-white p-8 rounded-2xl border border-gold-200/30 shadow-sm">
              <h3 className="font-serif text-2xl text-gold-950 font-medium">
                Información de la Tienda
              </h3>
              
              <p className="font-sans text-xs sm:text-sm text-gray-500 leading-relaxed font-light">
                Te brindamos una atención personalizada, guiándote en la selección de cosméticos, 
                prendas íntimas Leonisa o increíbles soluciones Betterware para tu hogar.
              </p>

              {/* Specific info rows */}
              <div className="space-y-4 pt-4">
                <div className="flex items-start space-x-3.5">
                  <div className="w-9 h-9 rounded-full bg-gold-50 border border-gold-200/20 flex items-center justify-center text-gold-500 flex-shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block font-sans text-xs text-gray-400">Llámanos o Escríbenos</span>
                    <a href="tel:+573001234567" className="font-sans text-sm font-medium text-gold-900 hover:text-gold-600 transition-colors">
                      +1 (555) 019-2834
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <div className="w-9 h-9 rounded-full bg-gold-50 border border-gold-200/20 flex items-center justify-center text-gold-500 flex-shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block font-sans text-xs text-gray-400">Correo Electrónico</span>
                    <a href="mailto:info@bellezaaromahogar.com" className="font-sans text-sm font-medium text-gold-900 hover:text-gold-600 transition-colors">
                      contacto@bellezaaromahogar.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <div className="w-9 h-9 rounded-full bg-gold-50 border border-gold-200/20 flex items-center justify-center text-gold-500 flex-shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block font-sans text-xs text-gray-400">Ubicación de Atención</span>
                    <span className="font-sans text-sm font-medium text-gold-900">
                      Av. Principal de la Estética #405, Zona Central
                    </span>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <div className="w-9 h-9 rounded-full bg-gold-50 border border-gold-200/20 flex items-center justify-center text-gold-500 flex-shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block font-sans text-xs text-gray-400">Horarios de Atención</span>
                    <span className="font-sans text-sm font-medium text-gold-950">
                      Lunes a Sábado: 9:00 AM – 7:00 PM <br />
                      Domingos: Cerrado
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Connect Container */}
            <div className="bg-white p-8 rounded-2xl border border-gold-200/30 shadow-sm space-y-4">
              <h4 className="font-sans text-sm font-bold text-gold-950 uppercase tracking-wider">
                Conexión Inmediata
              </h4>
              <p className="font-sans text-xs text-gray-500 font-light">
                Haz clic en cualquiera de nuestras redes sociales para chatear, ver nuevos tutoriales, catálogos en vivo u ofertas flash.
              </p>
              
              <div className="grid grid-cols-2 gap-3 pt-2">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center justify-center space-x-2 py-3 px-4 rounded-xl font-sans text-xs font-semibold transition-all duration-300 shadow-sm hover:shadow-md cursor-pointer ${social.colorClass}`}
                  >
                    {social.icon}
                    <span>{social.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Column 2: Elegant Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-10 border border-gold-200/30 shadow-sm relative flex flex-col justify-center">
            
            {status === "success" ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12 space-y-4"
              >
                <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center mx-auto text-emerald-500">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-2xl text-gold-950 font-medium">
                  ¡Mensaje Enviado con Éxito!
                </h3>
                <p className="font-sans text-xs sm:text-sm text-gray-500 max-w-md mx-auto leading-relaxed font-light">
                  Agradecemos tu interés en Belleza, Aroma & Hogar. Un asesor especializado se pondrá en contacto contigo muy pronto.
                </p>
                <button
                  onClick={() => setStatus("idle")}
                  className="mt-4 bg-gold-500 hover:bg-gold-600 text-white font-sans text-xs font-semibold py-2 px-6 rounded-full transition-colors"
                >
                  Enviar otro mensaje
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <h3 className="font-serif text-2xl text-gold-950 font-medium mb-2">
                  Escríbenos tus inquietudes
                </h3>
                
                {status === "error" && (
                  <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl">
                    Por favor, completa los campos requeridos (*).
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="block font-sans text-xs font-semibold text-gray-600">
                      Nombre Completo <span className="text-dusty-pink">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.nombre}
                      onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                      placeholder="Ej. Ana María Pérez"
                      className="w-full text-xs sm:text-sm bg-warm-beige/30 border border-gold-200 rounded-xl px-4 py-3.5 focus:outline-none focus:border-gold-400 focus:bg-white transition-all text-gray-800"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block font-sans text-xs font-semibold text-gray-600">
                      Correo Electrónico <span className="text-dusty-pink">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.correo}
                      onChange={(e) => setFormData({ ...formData, correo: e.target.value })}
                      placeholder="Ej. ana@gmail.com"
                      className="w-full text-xs sm:text-sm bg-warm-beige/30 border border-gold-200 rounded-xl px-4 py-3.5 focus:outline-none focus:border-gold-400 focus:bg-white transition-all text-gray-800"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block font-sans text-xs font-semibold text-gray-600">
                    Teléfono de Contacto
                  </label>
                  <input
                    type="tel"
                    value={formData.telefono}
                    onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                    placeholder="Ej. +1 555 123456"
                    className="w-full text-xs sm:text-sm bg-warm-beige/30 border border-gold-200 rounded-xl px-4 py-3.5 focus:outline-none focus:border-gold-400 focus:bg-white transition-all text-gray-800"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block font-sans text-xs font-semibold text-gray-600">
                    Mensaje o Consulta <span className="text-dusty-pink">*</span>
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formData.mensaje}
                    onChange={(e) => setFormData({ ...formData, mensaje: e.target.value })}
                    placeholder="Escribe tu consulta o cotización aquí..."
                    className="w-full text-xs sm:text-sm bg-warm-beige/30 border border-gold-200 rounded-xl px-4 py-3.5 focus:outline-none focus:border-gold-400 focus:bg-white transition-all text-gray-800 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="w-full bg-gold-500 hover:bg-gold-600 active:bg-gold-700 text-white font-sans font-medium py-3.5 rounded-xl shadow-md transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer"
                >
                  {status === "sending" ? (
                    <span>Enviando mensaje...</span>
                  ) : (
                    <>
                      <span>Enviar Mensaje</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}

          </div>

        </div>
      </div>
    </section>
  );
}
