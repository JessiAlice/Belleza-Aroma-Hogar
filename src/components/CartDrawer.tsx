import { X, Trash2, Plus, Minus, MessageCircle, ShoppingBag, ArrowRight } from "lucide-react";
import { CartItem } from "../types";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  if (!isOpen) return null;

  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const FREE_SHIPPING_THRESHOLD = 500;
  const isFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;
  const shippingCost = subtotal === 0 ? 0 : isFreeShipping ? 0 : 50;
  const total = subtotal + shippingCost;

  const handleCheckoutWhatsApp = () => {
    if (cart.length === 0) return;

    // Build the elegant order message for WhatsApp
    let message = "¡Hola! 🌸 Vengo de su tienda en línea *Belleza, Aroma & Hogar* y me gustaría concretar la compra de los siguientes productos:\n\n";
    
    cart.forEach((item, index) => {
      const itemTotal = item.product.price * item.quantity;
      message += `${index + 1}. *${item.product.name}* (${item.product.brand})\n`;
      message += `   _Cantidad:_ ${item.quantity} x $${item.product.price}\n`;
      message += `   _Subtotal:_ *$${itemTotal}*\n\n`;
    });

    message += `--------------------------------\n`;
    message += `🛍️ *Subtotal:* $${subtotal}\n`;
    message += `🚚 *Envío:* ${shippingCost === 0 ? "¡Gratis!" : `$${shippingCost}`}\n`;
    message += `✨ *Total Estimado:* *$${total}*\n\n`;
    message += `¿Me podrían indicar los pasos para coordinar la entrega y el método de pago? ¡Muchas gracias! 💕`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/15550192834?text=${encodedMessage}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" aria-labelledby="slide-over-title" role="dialog" aria-modal="true">
      {/* Background Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-stone-900/60 backdrop-blur-xs transition-opacity"
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl border-l border-gold-200/40 flex flex-col justify-between">
          
          {/* Header */}
          <div className="p-6 border-b border-gold-100 flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <ShoppingBag className="w-5 h-5 text-gold-500" />
              <h2 className="font-serif text-lg font-bold text-gold-950">
                Mi Carrito de Compras
              </h2>
            </div>
            <button
              onClick={onClose}
              className="p-1 rounded-full text-gray-400 hover:text-gray-600 hover:bg-gold-50 transition-colors cursor-pointer"
            >
              <X className="w-5.5 h-5.5" />
            </button>
          </div>

          {/* Cart Content / Products list */}
          <div className="flex-grow overflow-y-auto p-6 space-y-6">
            
            {/* Free Shipping Progress bar */}
            {cart.length > 0 && (
              <div className="bg-gold-50/50 rounded-2xl p-4 border border-gold-100 space-y-2 text-center">
                {isFreeShipping ? (
                  <p className="font-sans text-xs text-emerald-700 font-semibold flex items-center justify-center space-x-1">
                    <span>✨ ¡Felicidades! Calificas para envío gratis.</span>
                  </p>
                ) : (
                  <p className="font-sans text-xs text-gray-500 font-light">
                    Agrega <strong className="font-semibold text-gold-900">${FREE_SHIPPING_THRESHOLD - subtotal}</strong> más para obtener <strong className="font-semibold text-emerald-700">Envío Gratis</strong>
                  </p>
                )}
                <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-gold-400 h-full transition-all duration-500"
                    style={{ width: `${Math.min((subtotal / FREE_SHIPPING_THRESHOLD) * 100, 100)}%` }}
                  />
                </div>
              </div>
            )}

            {cart.length === 0 ? (
              <div className="text-center py-20 space-y-4">
                <div className="w-16 h-16 rounded-full bg-gold-50 border border-gold-200/20 flex items-center justify-center mx-auto text-gold-400">
                  <ShoppingBag className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-lg text-gold-900 font-medium">
                  Tu carrito está vacío
                </h3>
                <p className="font-sans text-xs text-gray-400 max-w-xs mx-auto leading-relaxed">
                  Explora nuestras categorías de belleza, perfumería y artículos de organización para el hogar.
                </p>
                <button
                  onClick={onClose}
                  className="bg-gold-500 hover:bg-gold-600 text-white font-sans text-xs font-semibold py-2.5 px-6 rounded-full transition-colors cursor-pointer"
                >
                  Continuar Explorando
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {cart.map((item) => (
                  <div
                    key={item.product.id}
                    className="flex items-center space-x-4 p-3 bg-gold-50/20 rounded-xl border border-gold-100/40 hover:bg-gold-50/40 transition-colors"
                  >
                    {/* Img */}
                    <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 border border-gold-200/20 bg-white">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    {/* Details */}
                    <div className="flex-grow space-y-1">
                      <span className="font-sans text-[9px] uppercase tracking-wider text-dusty-pink font-semibold bg-dusty-pink-light px-2 py-0.5 rounded-md">
                        {item.product.brand}
                      </span>
                      <h4 className="font-sans text-xs font-semibold text-gold-950 line-clamp-1">
                        {item.product.name}
                      </h4>
                      <p className="font-sans text-xs font-bold text-gold-900">
                        ${item.product.price}
                      </p>

                      {/* Quantity Selector */}
                      <div className="flex items-center justify-between pt-1">
                        <div className="flex items-center border border-gold-200 rounded-lg overflow-hidden bg-white">
                          <button
                            onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                            className="p-1 text-gray-500 hover:bg-gold-50 hover:text-gold-900 transition-colors cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="font-sans text-xs font-semibold px-2.5 text-gold-950">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                            className="p-1 text-gray-500 hover:bg-gold-50 hover:text-gold-900 transition-colors cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <button
                          onClick={() => onRemoveItem(item.product.id)}
                          className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                          title="Quitar"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer Calculations & WhatsApp Checkout */}
          {cart.length > 0 && (
            <div className="p-6 border-t border-gold-100 bg-gold-50/20 space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between font-sans text-xs text-gray-500">
                  <span>Subtotal</span>
                  <span>${subtotal.toLocaleString("es-MX", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                </div>
                
                <div className="flex justify-between font-sans text-xs text-gray-500">
                  <span>Envío estimado</span>
                  <span>{shippingCost === 0 ? "¡Gratis!" : `$${shippingCost.toFixed(2)}`}</span>
                </div>
                
                <div className="flex justify-between font-sans text-sm font-bold text-gold-950 pt-2 border-t border-gold-100">
                  <span>Total Estimado</span>
                  <span>${total.toLocaleString("es-MX", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                </div>
              </div>

              <div className="space-y-2">
                <button
                  onClick={handleCheckoutWhatsApp}
                  className="w-full bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 text-white font-sans font-semibold py-3 px-4 rounded-xl shadow-md hover:shadow-emerald-500/20 shadow-sm transition-all duration-300 flex items-center justify-center space-x-2.5 cursor-pointer"
                >
                  <MessageCircle className="w-4.5 h-4.5 fill-current" />
                  <span>Realizar Pedido por WhatsApp</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={onClearCart}
                  className="w-full text-center font-sans text-[11px] text-gray-400 hover:text-red-500 py-1 transition-colors cursor-pointer"
                >
                  Vaciar Carrito de Compras
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
