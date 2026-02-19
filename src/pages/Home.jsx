import { useState } from "react";
import Hero from "../components/Hero";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom"; // <--- IMPORTANTE: Importamos Link
// --- SOLUCIÓN: UNA SOLA LÍNEA DE IMPORTACIÓN PARA TODOS LOS ICONOS ---
import {
  ChevronLeft,
  ChevronRight,
  Truck,
  ShieldCheck,
  CreditCard,
  Star,
  Quote,
  CheckCircle,
} from "lucide-react";

// --- DATOS DE EJEMPLO (PRODUCTOS) ---
const products = [
  {
    id: 1,
    name: "Neceser Black Hex",
    price: "S/ 189.00",
    images: ["/Sección_imagen1.webp", "/sección_imagen2.webp", "/banner.webp"],
  },
  {
    id: 2,
    name: "Bolso Dandy XL",
    price: "S/ 249.00",
    images: ["/sección_imagen2.webp", "/banner.webp", "/Sección_imagen1.webp"],
  },
  {
    id: 3,
    name: "Neceser Classic Gray",
    price: "S/ 159.00",
    images: ["/banner.webp", "/Sección_imagen1.webp", "/sección_imagen2.webp"],
  },
  {
    id: 4,
    name: "Estuche Minimal Travel",
    price: "S/ 129.00",
    images: ["/Sección_imagen1.webp", "/banner.webp", "/sección_imagen2.webp"],
  },
];

// --- DATOS DE RESEÑAS ---
const reviews = [
  {
    id: 1,
    name: "Carlos M.",
    role: "Cliente Verificado",
    text: "La calidad del cuero es impresionante. Lo uso para mis viajes de negocios y entra todo perfectamente. Superó mis expectativas.",
    rating: 5,
  },
  {
    id: 2,
    name: "Andrea R.",
    role: "Cliente Verificado",
    text: "Compré el modelo Black Hex para mi esposo y le encantó. El acabado mate y los cierres se sienten muy premium.",
    rating: 5,
  },
  {
    id: 3,
    name: "Luis P.",
    role: "Cliente Verificado",
    text: "El envío a Arequipa fue rapidísimo. El neceser tiene el tamaño ideal para llevar en la maleta de mano sin ocupar mucho espacio.",
    rating: 5,
  },
  {
    id: 4,
    name: "Sofía T.",
    role: "Cliente Verificado",
    text: "Me encanta el diseño minimalista. Es difícil encontrar accesorios de hombre que sean funcionales y a la vez se vean tan elegantes.",
    rating: 5,
  },
  {
    id: 5,
    name: "Jorge L.",
    role: "Cliente Verificado",
    text: "Excelente atención al cliente. Tuve una duda con el tamaño y me ayudaron al instante. El producto es tal cual las fotos.",
    rating: 5,
  },
  {
    id: 6,
    name: "Miguel A.",
    role: "Cliente Verificado",
    text: "Vale cada sol. Se nota la durabilidad en las costuras. Definitivamente volveré a comprar para regalar en Navidad.",
    rating: 5,
  },
];

// --- COMPONENTE PRODUCT CARD MEJORADO ---
const ProductCard = ({ product }) => {
  const [currentImage, setCurrentImage] = useState(0);

  const nextImage = (e) => {
    e.stopPropagation();
    setCurrentImage((prev) => (prev + 1) % product.images.length);
  };

  const prevImage = (e) => {
    e.stopPropagation();
    setCurrentImage((prev) =>
      prev === 0 ? product.images.length - 1 : prev - 1,
    );
  };

  const handleMouseEnter = () => {
    if (product.images.length > 1) {
      setCurrentImage(1);
    }
  };

  const handleMouseLeave = () => {
    setCurrentImage(0);
  };

  return (
    <div
      className="group flex flex-col cursor-pointer"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="relative w-full aspect-[3/4] overflow-hidden bg-gray-100 mb-4">
        <AnimatePresence>
          <motion.img
            key={currentImage}
            src={product.images[currentImage]}
            alt={product.name}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="w-full h-full object-cover absolute inset-0"
          />
        </AnimatePresence>

        <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button
            onClick={prevImage}
            className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/70 hover:bg-white text-gray-600 rounded-full p-1 z-20 shadow-sm"
          >
            <ChevronLeft size={16} />
          </button>

          <button
            onClick={nextImage}
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/70 hover:bg-white text-gray-600 rounded-full p-1 z-20 shadow-sm"
          >
            <ChevronRight size={16} />
          </button>
        </div>

        <div className="absolute bottom-2 left-0 right-0 flex justify-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity z-10">
          {product.images.map((_, idx) => (
            <div
              key={idx}
              className={`h-1 w-1 rounded-full ${idx === currentImage ? "bg-black" : "bg-gray-300"}`}
            />
          ))}
        </div>
      </div>

      <h3 className="text-sm font-medium uppercase tracking-wide text-black">
        {product.name}
      </h3>
      <p className="text-sm text-gray-500 mt-1">{product.price}</p>
    </div>
  );
};

// --- COMPONENTE REVIEW CAROUSEL ---
const ReviewCarousel = ({ reviews }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextReview = () => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
  };

  const prevReview = () => {
    setCurrentIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  return (
    <div className="relative">
      <div className="absolute top-1/2 -translate-y-1/2 left-0 z-10 -ml-4 md:-ml-8">
        <button
          onClick={prevReview}
          className="bg-white border border-gray-200 p-3 rounded-full hover:bg-black hover:text-white transition-colors shadow-sm"
        >
          <ChevronLeft size={20} />
        </button>
      </div>
      <div className="absolute top-1/2 -translate-y-1/2 right-0 z-10 -mr-4 md:-mr-8">
        <button
          onClick={nextReview}
          className="bg-white border border-gray-200 p-3 rounded-full hover:bg-black hover:text-white transition-colors shadow-sm"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      {/* Grid: 1 columna en móvil, 3 en PC */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* En móvil solo mostramos 1, en PC mostramos 3 */}
        {[0, 1, 2].map((offset) => {
          const reviewIndex = (currentIndex + offset) % reviews.length;
          const review = reviews[reviewIndex];

          // Truco CSS: Ocultamos los items 2 y 3 en móviles usando 'hidden md:flex'
          // Solo el primer item (offset 0) se muestra siempre
          const visibilityClass = offset === 0 ? "flex" : "hidden md:flex";

          return (
            <motion.div
              key={`${currentIndex}-${offset}`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4, delay: offset * 0.1 }}
              className={`bg-gray-50 p-8 md:p-10 relative flex-col h-full border border-gray-100 ${visibilityClass}`}
            >
              <Quote
                size={40}
                className="text-gray-200 absolute top-6 right-6"
              />

              <div className="flex text-yellow-500 mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={14} fill="currentColor" />
                ))}
              </div>

              <p className="text-gray-700 text-base leading-relaxed mb-8 flex-grow italic">
                "{review.text}"
              </p>

              <div className="mt-auto border-t border-gray-200 pt-4">
                <h4 className="font-bold text-sm uppercase tracking-wider text-black">
                  {review.name}
                </h4>
                <div className="flex items-center gap-1 mt-1 text-green-700">
                  <CheckCircle size={12} />
                  <span className="text-[10px] uppercase font-bold tracking-widest">
                    {review.role}
                  </span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

// --- COMPONENTE HOME PRINCIPAL ---
const Home = () => {
  return (
    <>
      <Hero />

      {/* Sección 1: Presentación */}
      <section className="py-20 px-8 md:px-12 bg-white text-center">
        <h2 className="text-3xl md:text-4xl font-medium mb-6 uppercase tracking-wide">
          Estilo, Funcionalidad y Durabilidad
        </h2>
        <p className="max-w-3xl mx-auto text-gray-600 leading-relaxed font-light text-lg">
          Diseñamos neceseres premium pensados para acompañarte en tu día a día.
          Ya sea en tus viajes, entrenamientos o rutinas urbanas,{" "}
          <span className="text-black font-bold">Empty Corp</span> ofrece el
          equilibrio perfecto entre elegancia minimalista y practicidad moderna.
        </p>
      </section>

      {/* Sección 2: Temporadas */}
      <section className="px-4 md:px-12 pb-24 bg-white">
        <div className="grid grid-cols-2 gap-3 md:gap-7 max-w-[1350px] mx-auto">
          {/* CARD INVIERNO */}
          <div className="group cursor-pointer">
            <div className="w-full aspect-[3/4] overflow-hidden bg-gray-100 relative">
              <img
                src="/Sección_imagen1.webp"
                alt="Temporada Invierno"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />
            </div>
            <h3 className="mt-4 text-center text-xs md:text-base tracking-[0.2em] uppercase font-medium text-black">
              Temporada Invierno
            </h3>
          </div>

          {/* CARD VERANO */}
          <div className="group cursor-pointer">
            <div className="w-full aspect-[3/4] overflow-hidden bg-gray-100 relative">
              <img
                src="/sección_imagen2.webp"
                alt="Temporada Verano"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />
            </div>
            <h3 className="mt-4 text-center text-xs md:text-base tracking-[0.2em] uppercase font-medium text-black">
              Temporada Verano
            </h3>
          </div>
        </div>
      </section>

      {/* Sección 3: Banner Intermedio */}
      <section className="relative w-full h-[75vh] md:h-screen overflow-hidden bg-black">
        <div className="absolute inset-0">
          <img
            src="/banner2.webp"
            alt="Detalle Empty Corp"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/20" />
        </div>

        <div className="relative z-10 h-full flex flex-col justify-center items-center text-center text-white px-6">
          <h2 className="text-4xl md:text-6xl lg:text-7xl mb-10 max-w-4xl leading-tight">
            #Colección2026
          </h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <Link
              to="/catalogo"
              className="border border-white px-8 py-3 md:px-10 md:py-4 text-xs md:text-sm tracking-[0.2em] uppercase hover:bg-white hover:text-black transition-all duration-300 backdrop-blur-sm bg-white/5"
            >
              Ver Detalles
            </Link>
          </motion.div>
        </div>
      </section>

      {/* --- SECCIÓN 4: CARRUSEL DE PRODUCTOS --- */}
      {/* --- SECCIÓN 4: CARRUSEL DE PRODUCTOS (DISEÑO ORIGINAL RESTAURADO) --- */}
      <section className="py-24 px-4 md:px-12 bg-white text-center">
        <h2 className="text-2xl md:text-3xl font-light mb-12 uppercase tracking-[0.15em]">
          Primavera-Verano 2026
        </h2>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10 max-w-[1400px] mx-auto mb-16">
          {/* Usamos el array 'products' estático original para mantener el diseño perfecto */}
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <Link
            to="/catalogo"
            state={{ categoryName: "Colección 2026" }}
            className="border border-black px-10 py-3 text-xs md:text-sm tracking-[0.2em] uppercase hover:bg-black hover:text-white transition-all duration-300"
          >
            Descubrir más
          </Link>
        </motion.div>
      </section>

      {/* --- SECCIÓN 5: ELEGIDO POR PROFESIONALES (Futbolistas) --- */}
      <section className="py-24 bg-gray-50 px-4 md:px-12">
        <div className="text-center mb-16">
          <span className="text-xs text-gray-500 tracking-[0.3em] uppercase block mb-3">
            Performance & Estilo
          </span>
          <h2 className="text-2xl md:text-4xl font-light uppercase tracking-wide">
            Elegido por Profesionales
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-[1400px] mx-auto">
          {/* FOTO 1 */}
          <motion.div
            whileHover={{ y: -10 }}
            transition={{ duration: 0.4 }}
            className="relative group overflow-hidden aspect-[3/4] bg-gray-200"
          >
            <img
              src="/jugador1.webp"
              alt="Futbolista usando Empty Corp"
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
            />
            <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 to-transparent p-6 text-white translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
              <p className="text-xs tracking-widest uppercase mb-1 opacity-80">
                Club Alianza Lima
              </p>
              <h3 className="text-lg font-bold">Mauricio Arrasco</h3>
            </div>
          </motion.div>

          {/* FOTO 2 */}
          <motion.div
            whileHover={{ y: -10 }}
            transition={{ duration: 0.4 }}
            className="relative group overflow-hidden aspect-[3/4] bg-gray-200"
          >
            <img
              src="/jugador2.webp"
              alt="Futbolista usando Empty Corp"
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
            />
            <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 to-transparent p-6 text-white translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
              <p className="text-xs tracking-widest uppercase mb-1 opacity-80">
                Club Universitario
              </p>
              <h3 className="text-lg font-bold">Alex Valera</h3>
            </div>
          </motion.div>

          {/* FOTO 3 */}
          <motion.div
            whileHover={{ y: -10 }}
            transition={{ duration: 0.4 }}
            className="relative group overflow-hidden aspect-[3/4] bg-gray-200"
          >
            <img
              src="/jugador3.webp"
              alt="Futbolista usando Empty Corp"
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
            />
            <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 to-transparent p-6 text-white translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
              <p className="text-xs tracking-widest uppercase mb-1 opacity-80">
                Club Atlético Central Córdoba
              </p>
              <h3 className="text-lg font-bold">Ezequiel Naya</h3>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- SECCIÓN 6: ICONOS DE CONFIANZA --- */}
      <section className="py-20 border-t border-gray-100 bg-white">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 text-center divide-y md:divide-y-0 md:divide-x divide-gray-100">
          <div className="flex flex-col items-center py-8 md:py-0 px-4">
            <Truck size={40} strokeWidth={1} className="text-black mb-6" />
            <h3 className="text-lg font-medium uppercase tracking-widest mb-3 text-black">
              Envíos a todo el Perú
            </h3>
            <p className="text-base text-gray-600 max-w-xs leading-relaxed">
              Llegamos a Lima y provincias con total seguridad y rapidez.
            </p>
          </div>

          <div className="flex flex-col items-center py-8 md:py-0 px-4">
            <ShieldCheck
              size={40}
              strokeWidth={1}
              className="text-black mb-6"
            />
            <h3 className="text-lg font-medium uppercase tracking-widest mb-3 text-black">
              Garantía de Calidad
            </h3>
            <p className="text-base text-gray-600 max-w-xs leading-relaxed">
              Materiales premium seleccionados para durar años.
            </p>
          </div>

          <div className="flex flex-col items-center py-8 md:py-0 px-4">
            <CreditCard size={40} strokeWidth={1} className="text-black mb-6" />
            <h3 className="text-lg font-medium uppercase tracking-widest mb-3 text-black">
              Compra Segura
            </h3>
            <p className="text-base text-gray-600 max-w-xs leading-relaxed">
              Procesamos tus pagos con los estándares más altos de seguridad.
            </p>
          </div>
        </div>
      </section>

      {/* --- SECCIÓN 7: VIDEO ATMÓSFERA (Loop Silencioso) --- */}
      <section className="relative w-full h-[40vh] md:h-[80vh] bg-black overflow-hidden">
        <video
          className="w-full h-full object-cover object-center"
          autoPlay
          loop
          muted
          playsInline // CRUCIAL: Permite que el video se reproduzca solo en iPhone/Android sin pantalla completa
        >
          {/* Asegúrate de que tu video esté en la carpeta public */}
          <source src="/videobanner.mp4" type="video/mp4" />
          Tu navegador no soporta videos HTML5.
        </video>

        {/* Overlay Oscuro (Muy sutil para unificar tonos) */}
        <div className="absolute inset-0 bg-black/10" />

        {/* Texto Central Minimalista (Opcional - Idea 5) */}
        <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-white text-xs md:text-sm tracking-[0.5em] uppercase font-light mix-blend-overlay"
          >
            The Art of Movement
          </motion.h2>
        </div>
      </section>

      {/* --- SECCIÓN 8: CARRUSEL DE RESEÑAS --- */}
      <section className="py-24 bg-white px-4 md:px-12 overflow-hidden">
        <div className="max-w-[1400px] mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-2xl md:text-3xl font-light uppercase tracking-widest mb-4">
              Experiencias Empty
            </h2>
            <div className="flex justify-center items-center gap-2">
              <div className="flex text-yellow-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              <span className="text-sm text-gray-500 font-medium">
                4.9/5 Promedio de valoraciones
              </span>
            </div>
          </div>
          <ReviewCarousel reviews={reviews} />
        </div>
      </section>
    </>
  );
};

export default Home;
