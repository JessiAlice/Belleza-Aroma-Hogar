import { useState, useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Benefits from "./components/Benefits";
import PromoCards from "./components/PromoCards";
import ProductCatalog from "./components/ProductCatalog";
import BrandsSection from "./components/BrandsSection";
import AboutUs from "./components/AboutUs";
import Testimonials from "./components/Testimonials";
import ContactForm from "./components/ContactForm";
import CartDrawer from "./components/CartDrawer";
import Footer from "./components/Footer";

import { PRODUCTS } from "./data";
import { Product, CartItem } from "./types";
import { ShoppingBag, ChevronUp } from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState("inicio");
  const [searchQuery, setSearchQuery] = useState("");
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem("bah_cart");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Sync cart to local storage
  useEffect(() => {
    localStorage.setItem("bah_cart", JSON.stringify(cart));
  }, [cart]);

  // Handle scroll to show scroll-to-top button
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
      
      // Dynamic section highlighting as we scroll
      const sections = ["inicio", "productos", "marcas", "promociones", "nosotros", "contacto"];
      const scrollPosition = window.scrollY + 250;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveTab(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleAddToCart = (product: Product, quantity = 1) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.product.id === product.id);
      if (existing) {
        return prevCart.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prevCart, { product, quantity }];
    });
  };

  const handleUpdateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveCartItem(productId);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveCartItem = (productId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // When clicking "Comprar Ahora" or clicking a category promo banner
  const handlePromoNavigation = (categoryFilter?: string) => {
    setActiveTab("productos");
    handleScrollToSection("productos");
    if (categoryFilter) {
      // The category selection is handled inside the catalog via state. 
      // To select a category from outside, we can pass down a search query or a category ref,
      // or we can sync it. Let's sync category clicks by triggering search query updates.
      setSearchQuery(categoryFilter);
    }
  };

  return (
    <div className="min-h-screen bg-warm-beige/10 text-gray-800 font-sans antialiased selection:bg-gold-200 selection:text-gold-900 scroll-smooth">
      
      {/* Sticky elegant header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        searchQuery={searchQuery}
        setSearchQuery={(query) => {
          setSearchQuery(query);
          // If they search from the navbar, scroll down to the catalog automatically!
          if (query && activeTab !== "productos") {
            setActiveTab("productos");
            handleScrollToSection("productos");
          }
        }}
        cart={cart}
        setIsCartOpen={setIsCartOpen}
        onScrollToSection={handleScrollToSection}
      />

      {/* Main Single Page Layout */}
      <main>
        {/* Banner principal high-impact section */}
        <div id="inicio">
          <Hero onShopNow={() => handlePromoNavigation()} />
        </div>

        {/* Benefits Section */}
        <Benefits />

        {/* Interactive Products Showcase & Catalog with Search */}
        <ProductCatalog
          products={PRODUCTS}
          onAddToCart={handleAddToCart}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />

        {/* Brand Showcase section */}
        <BrandsSection />

        {/* Promotion Campaigns (Offers & Combos cards) */}
        <PromoCards onPromoClick={(cat) => handlePromoNavigation(cat)} />

        {/* Quiénes somos - About Us narration card */}
        <AboutUs />

        {/* Client testimonials carousel style section */}
        <Testimonials />

        {/* Contact Form with map, phone details and social brand buttons */}
        <ContactForm />
      </main>

      {/* Footer */}
      <Footer onNavToSection={handleScrollToSection} />

      {/* Slide-over shopping cart drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
      />

      {/* Floating Action Button: Scroll To Top */}
      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-6 right-6 z-30 p-3 rounded-full bg-gold-500 hover:bg-gold-600 active:bg-gold-700 text-white shadow-lg shadow-gold-500/25 hover:scale-105 transition-all duration-300 cursor-pointer"
          title="Subir al inicio"
        >
          <ChevronUp className="w-5.5 h-5.5" />
        </button>
      )}

      {/* Fast checkout reminder floating badge */}
      {cart.length > 0 && !isCartOpen && (
        <button
          onClick={() => setIsCartOpen(true)}
          className="fixed bottom-6 left-6 z-30 flex items-center space-x-2.5 bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 text-white font-sans text-xs font-semibold px-5 py-3.5 rounded-full shadow-lg shadow-emerald-500/20 hover:scale-105 transition-all duration-300 cursor-pointer"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Ver mi pedido ({cart.reduce((acc, i) => acc + i.quantity, 0)})</span>
        </button>
      )}

    </div>
  );
}
