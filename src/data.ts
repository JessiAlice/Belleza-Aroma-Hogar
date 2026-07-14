import { Product, Brand, Testimonial } from "./types";

export const CATEGORIES = [
  { id: "all", name: "Todos" },
  { id: "Belleza", name: "Belleza" },
  { id: "Perfumería", name: "Perfumería" },
  { id: "Cuidado Personal", name: "Cuidado Personal" },
  { id: "Moda Íntima (Leonisa)", name: "Moda Íntima" },
  { id: "Hogar", name: "Hogar" },
  { id: "Organización", name: "Organización" },
  { id: "Limpieza", name: "Limpieza" },
  { id: "Novedades", name: "Novedades" }
];

export const BRANDS: Brand[] = [
  {
    id: "yanbal",
    name: "Yanbal",
    description: "Cosméticos, fragancias y joyería fina inspirada en la belleza latina.",
    logo: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&q=80&w=200",
    category: "Belleza y Perfumería"
  },
  {
    id: "cyzone",
    name: "Cy Zone",
    description: "Estilo joven, maquillaje en tendencia y aromas frescos para tu día a día.",
    logo: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&q=80&w=200",
    category: "Belleza juvenil"
  },
  {
    id: "lbel",
    name: "L'Bel",
    description: "Alta tecnología francesa para el cuidado de la piel y maquillaje profesional.",
    logo: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=200",
    category: "Cuidado de la piel"
  },
  {
    id: "esika",
    name: "Ésika",
    description: "Fragancias ganadoras y maquillaje de alta pigmentación para empoderar tu belleza.",
    logo: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&q=80&w=200",
    category: "Maquillaje y Perfumes"
  },
  {
    id: "avon",
    name: "Avon",
    description: "Una de las marcas más queridas del mundo, con tradición en belleza y cuidado familiar.",
    logo: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&q=80&w=200",
    category: "Belleza y Cuidado"
  },
  {
    id: "leonisa",
    name: "Leonisa",
    description: "Prendas íntimas con excelente ajuste, fajas modeladoras y lencería premium.",
    logo: "https://images.unsplash.com/photo-1594385208974-2e75f9d3aba2?auto=format&fit=crop&q=80&w=200",
    category: "Moda Íntima"
  },
  {
    id: "betterware",
    name: "Betterware",
    description: "Soluciones inteligentes para la organización, orden y funcionalidad en el hogar.",
    logo: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&q=80&w=200",
    category: "Hogar y Organización"
  },
  {
    id: "productosboom",
    name: "Productos Boom",
    description: "Línea de productos de limpieza altamente efectivos y amigables con el medio ambiente.",
    logo: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&q=80&w=200",
    category: "Limpieza y Desinfección"
  }
];

export const PRODUCTS: Product[] = [
  // Belleza
  {
    id: "b1",
    name: "Labial Mate Intenso L'Bel",
    description: "Color de larga duración con textura ultra cremosa y ácido hialurónico para labios hidratados.",
    price: 280,
    category: "Belleza",
    brand: "L'Bel",
    image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&q=80&w=600",
    rating: 4.8,
    featured: true,
    inStock: true
  },
  {
    id: "b2",
    name: "Paleta de Sombras Golden Yanbal",
    description: "Doce tonos altamente pigmentados entre mates y satinados ideales para looks de día y de noche.",
    price: 490,
    category: "Belleza",
    brand: "Yanbal",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&q=80&w=600",
    rating: 4.9,
    featured: true,
    inStock: true
  },
  {
    id: "b3",
    name: "Base Serum Hidratante Ésika",
    description: "Base ligera con acabado natural y efecto rejuvenecedor, unifica el tono de piel al instante.",
    price: 350,
    category: "Belleza",
    brand: "Ésika",
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=600",
    rating: 4.7,
    featured: false,
    inStock: true
  },
  // Perfumería
  {
    id: "p1",
    name: "Perfume Mithyka L'Bel",
    description: "Fragancia de alta concentración con notas florales de jazmín de Grasse y sándalo indio.",
    price: 750,
    category: "Perfumería",
    brand: "L'Bel",
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=600",
    rating: 4.9,
    featured: true,
    inStock: true
  },
  {
    id: "p2",
    name: "Perfume Sweet Black Cyzone",
    description: "Aroma dulce y audaz con notas de pera y sensual cacao, ideal para cautivar en tus noches.",
    price: 320,
    category: "Perfumería",
    brand: "Cy Zone",
    image: "https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&q=80&w=600",
    rating: 4.6,
    featured: false,
    inStock: true
  },
  {
    id: "p3",
    name: "Loción Bio-Hydra Yanbal",
    description: "Una brisa aromática sumamente fresca, perfecta para salir de la ducha y sentir vitalidad.",
    price: 420,
    category: "Perfumería",
    brand: "Yanbal",
    image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=600",
    rating: 4.7,
    featured: false,
    inStock: true
  },
  // Cuidado Personal
  {
    id: "c1",
    name: "Serum Renovador Ácido Hialurónico",
    description: "Hidratación profunda que rellena líneas de expresión. Clínicamente comprobado.",
    price: 580,
    category: "Cuidado Personal",
    brand: "L'Bel",
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=600",
    rating: 4.9,
    featured: true,
    inStock: true
  },
  {
    id: "c2",
    name: "Crema Facial Nutritiva Avon Care",
    description: "Crema de noche ultra hidratante con colágeno y elastina. Textura ligera de rápida absorción.",
    price: 220,
    category: "Cuidado Personal",
    brand: "Avon",
    image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&q=80&w=600",
    rating: 4.5,
    featured: false,
    inStock: true
  },
  {
    id: "c3",
    name: "Exfoliante Corporal de Coco Ésika",
    description: "Remueve suavemente células muertas dejando un aroma tropical delicioso en tu piel.",
    price: 180,
    category: "Cuidado Personal",
    brand: "Ésika",
    image: "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?auto=format&fit=crop&q=80&w=600",
    rating: 4.6,
    featured: false,
    inStock: true
  },
  // Moda Íntima
  {
    id: "m1",
    name: "Bralette Encaje Encantador Leonisa",
    description: "Diseño elegante sin aros, ideal para usar con prendas descubiertas o lucir cómoda.",
    price: 450,
    category: "Moda Íntima (Leonisa)",
    brand: "Leonisa",
    image: "https://images.unsplash.com/photo-1594385208974-2e75f9d3aba2?auto=format&fit=crop&q=80&w=600",
    rating: 4.8,
    featured: true,
    inStock: true
  },
  {
    id: "m2",
    name: "Body Reductor Silueta Leonisa",
    description: "Moldeador de alta compresión con encaje ultra suave que define tu figura de forma invisible.",
    price: 890,
    category: "Moda Íntima (Leonisa)",
    brand: "Leonisa",
    image: "https://images.unsplash.com/photo-1582533561751-ef6f6ab93a2e?auto=format&fit=crop&q=80&w=600",
    rating: 4.7,
    featured: false,
    inStock: true
  },
  // Hogar
  {
    id: "h1",
    name: "Vela Aromática Lavanda & Vainilla",
    description: "Vela artesanal de soya que inunda tus habitaciones de calma, ideal para meditación.",
    price: 250,
    category: "Hogar",
    brand: "Betterware",
    image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&q=80&w=600",
    rating: 4.9,
    featured: true,
    inStock: true
  },
  {
    id: "h2",
    name: "Difusor Ultrasónico Elegance",
    description: "Difusor con luz LED multicolor y temporizador que humedece y perfuma tus espacios silenciosamente.",
    price: 650,
    category: "Hogar",
    brand: "Betterware",
    image: "https://images.unsplash.com/photo-1608248597481-496100c8c836?auto=format&fit=crop&q=80&w=600",
    rating: 4.8,
    featured: true,
    inStock: true
  },
  // Organización
  {
    id: "o1",
    name: "Cestas de Mimbre Organizadoras x2",
    description: "Set de dos cestas decorativas tejidas a mano, excelentes para organizar mantas o cosméticos.",
    price: 290,
    category: "Organización",
    brand: "Betterware",
    image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&q=80&w=600",
    rating: 4.6,
    featured: false,
    inStock: true
  },
  {
    id: "o2",
    name: "Organizador de Cosméticos Acrílico",
    description: "Estructura transparente de tres niveles giratoria, excelente para ahorrar espacio en tu tocador.",
    price: 340,
    category: "Organización",
    brand: "Betterware",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&q=80&w=600",
    rating: 4.7,
    featured: false,
    inStock: true
  },
  // Limpieza
  {
    id: "l1",
    name: "Lavavajillas Concentrado Ecológico",
    description: "Fórmula biodegradable sumamente potente contra la grasa pero amigable y suave con tus manos.",
    price: 120,
    category: "Limpieza",
    brand: "Productos Boom",
    image: "https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&q=80&w=600",
    rating: 4.5,
    featured: false,
    inStock: true
  },
  {
    id: "l2",
    name: "Limpiador Multiusos Brillo Intenso",
    description: "Limpiador para todo tipo de superficies que repele el polvo y deja un agradable aroma cítrico.",
    price: 95,
    category: "Limpieza",
    brand: "Productos Boom",
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&q=80&w=600",
    rating: 4.4,
    featured: false,
    inStock: true
  },
  // Novedades
  {
    id: "n1",
    name: "Espejo LED Táctil Recargable",
    description: "Espejo portátil con anillo de luz LED graduable, ideal para maquillaje de precisión.",
    price: 390,
    category: "Novedades",
    brand: "Betterware",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=600",
    rating: 4.8,
    featured: true,
    inStock: true
  },
  {
    id: "n2",
    name: "Humidificador de Niebla Aromática",
    description: "Humidificador compacto con cargador USB y diseño minimalista que purifica el aire de tu cuarto.",
    price: 420,
    category: "Novedades",
    brand: "Betterware",
    image: "https://images.unsplash.com/photo-1519183071298-a2962feb14f4?auto=format&fit=crop&q=80&w=600",
    rating: 4.7,
    featured: false,
    inStock: true
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "María Camila Restrepo",
    role: "Cliente Fiel",
    content: "¡Me fascina esta tienda! La calidad de los productos de Leonisa y L'Bel es insuperable. La entrega fue rapidísima y la atención por WhatsApp es súper cálida y cercana.",
    rating: 5,
    date: "12 Jun 2026"
  },
  {
    id: "t2",
    name: "Lucía Fernández",
    role: "Decoradora de Interiores",
    content: "Compré el difusor Betterware y las velas aromáticas para mi sala de estar. No solo huelen divino, sino que el diseño aporta un toque de lujo sutil a mis espacios. 100% recomendado.",
    rating: 5,
    date: "04 Jul 2026"
  },
  {
    id: "t3",
    name: "Valeria Gómez",
    role: "Amante del Maquillaje",
    content: "La paleta de Yanbal y la base de Ésika que adquirí aquí son totalmente originales. Me encanta saber que compro con seguridad y que me asesoran de forma personalizada.",
    rating: 5,
    date: "10 Jul 2026"
  }
];

export const BENEFITS = [
  {
    title: "Productos originales",
    description: "Garantía total de autenticidad en cosmética, moda y hogar.",
    icon: "Shield"
  },
  {
    title: "Marcas reconocidas",
    description: "Las marcas líderes del mercado que ya conoces y en las que confías.",
    icon: "Award"
  },
  {
    title: "Atención personalizada",
    description: "Asesoría atenta e inmediata para ayudarte a elegir lo ideal para ti.",
    icon: "Heart"
  },
  {
    title: "Promociones frecuentes",
    description: "Descuentos exclusivos y novedades increíbles todas las semanas.",
    icon: "Sparkles"
  },
  {
    title: "Compra segura",
    description: "Transacciones seguras y pago contra entrega disponible.",
    icon: "CheckCircle"
  },
  {
    title: "Entrega rápida",
    description: "Envíos veloces hasta la puerta de tu hogar o lugar de trabajo.",
    icon: "Truck"
  }
];
