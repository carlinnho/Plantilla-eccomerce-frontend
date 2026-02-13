import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  ChevronDown,
  SlidersHorizontal,
  X,
  Check,
  Loader2 // Icono para carga
} from "lucide-react";

// --- MOCK DATA (Simulación de Base de Datos) ---
// En el futuro, esto vendrá de tu API (ej: GET /api/products)
const MOCK_DB_PRODUCTS = [
  { id: 1, name: "Neceser Black Hex", price: "S/ 189.00", images: ["/neceser1.webp", "/sección_imagen2.webp", "/banner.webp"] },
  { id: 2, name: "Bolso Dandy XL", price: "S/ 249.00", images: ["/neceser2.webp", "/banner.webp", "/Sección_imagen1.webp"] },
  { id: 3, name: "Neceser Classic Gray", price: "S/ 159.00", images: ["/neceser3.webp", "/Sección_imagen1.webp", "/sección_imagen2.webp"] },
  { id: 4, name: "Estuche Minimal Travel", price: "S/ 129.00", images: ["/neceser4.webp", "/banner.webp", "/sección_imagen2.webp"] },
  // ... duplicados para ejemplo visual (simulando más productos en la base de datos)
  { id: 5, name: "Neceser Black Hex V2", price: "S/ 189.00", images: ["/neceser1.webp", "/sección_imagen2.webp", "/banner.webp"] },
  { id: 6, name: "Bolso Dandy XL V2", price: "S/ 249.00", images: ["/neceser2.webp", "/banner.webp", "/Sección_imagen1.webp"] },
  { id: 7, name: "Neceser Classic Gray V2", price: "S/ 159.00", images: ["/neceser3.webp", "/Sección_imagen1.webp", "/sección_imagen2.webp"] },
  { id: 8, name: "Estuche Minimal Travel V2", price: "S/ 129.00", images: ["/neceser4.webp", "/banner.webp", "/sección_imagen2.webp"] },
  { id: 9, name: "Neceser Black Hex V3", price: "S/ 189.00", images: ["/neceser1.webp", "/sección_imagen2.webp", "/banner.webp"] },
  { id: 10, name: "Bolso Dandy XL V3", price: "S/ 249.00", images: ["/neceser2.webp", "/banner.webp", "/Sección_imagen1.webp"] },
  { id: 11, name: "Neceser Classic Gray V3", price: "S/ 159.00", images: ["/neceser3.webp", "/Sección_imagen1.webp", "/sección_imagen2.webp"] },
  { id: 12, name: "Estuche Minimal Travel V3", price: "S/ 129.00", images: ["/neceser4.webp", "/banner.webp", "/sección_imagen2.webp"] },
];

// Opciones de Colección (Esto podría venir también de una tabla 'Categories' en BD)
const collections = [
  "Colección 2026",
  "Colección 2025",
  "Colección Primavera",
  "Colección Verano",
  "Colección Otoño",
];

const sortOptions = [
  { label: "De menor a mayor precio", value: "price_asc" }, // value para el backend
  { label: "De mayor a menor precio", value: "price_desc" },
  { label: "Los más vendidos", value: "bestseller" },
  { label: "Novedades", value: "newest" },
];

const colorOptions = [
  { name: "Negro", class: "bg-black", value: "black" },
  { name: "Gris", class: "bg-gray-500", value: "gray" },
  { name: "Marrón", class: "bg-[#5D4037]", value: "brown" },
  { name: "Azul", class: "bg-blue-900", value: "blue" },
  { name: "Verde", class: "bg-green-800", value: "green" },
];

// --- COMPONENTE: TARJETA DE CATÁLOGO ---
const CatalogCard = ({ product }) => {
  const [currentImage, setCurrentImage] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);

  const nextImage = (e) => {
    e.preventDefault(); // Evitar navegación del Link
    e.stopPropagation();
    setCurrentImage((prev) => (prev + 1) % product.images.length);
  };

  const prevImage = (e) => {
    e.preventDefault(); // Evitar navegación del Link
    e.stopPropagation();
    setCurrentImage((prev) =>
      prev === 0 ? product.images.length - 1 : prev - 1,
    );
  };

  const handleMouseEnter = () => {
    if (product.images.length > 1) setCurrentImage(1);
  };

  const handleMouseLeave = () => {
    setCurrentImage(0);
  };

  const toggleFavorite = (e) => {
    e.preventDefault(); // Evitar navegación del Link
    e.stopPropagation();
    // TODO: Aquí conectarás con la API para guardar favorito en BD del usuario
    // api.post('/favorites', { productId: product.id })
    setIsFavorite(!isFavorite);
  };

  return (
    <div
      className="group relative flex flex-col border-[0.5px] border-gray-200 bg-white"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <button
        onClick={toggleFavorite}
        className="absolute top-4 right-4 z-30 p-2 rounded-full hover:bg-white/50 transition-colors"
      >
        <Heart
          size={20}
          className={`transition-colors duration-300 ${isFavorite ? "fill-black text-black" : "text-gray-600"}`}
          strokeWidth={1.5}
        />
      </button>

      {/* Envolvemos en Link para ir al detalle */}
      <Link to={`/producto/${product.id}`} className="block h-full">
        <div className="relative w-full aspect-[3/4] overflow-hidden bg-gray-50">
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

          {/* Flechas (Solo si hay más de 1 imagen) */}
          {product.images.length > 1 && (
            <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <button
                onClick={prevImage}
                className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/70 hover:bg-white text-gray-800 rounded-full p-1 z-20 shadow-sm"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/70 hover:bg-white text-gray-800 rounded-full p-1 z-20 shadow-sm"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          )}

          <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity z-10">
            {product.images.map((_, idx) => (
              <div
                key={idx}
                className={`h-1 w-1 rounded-full ${idx === currentImage ? "bg-black" : "bg-gray-300"}`}
              />
            ))}
          </div>
        </div>

        <div className="p-4 text-left">
          <h3 className="text-sm font-medium uppercase tracking-wider text-black truncate">
            {product.name}
          </h3>
          <p className="text-sm text-gray-500 mt-1 font-light">{product.price}</p>
        </div>
      </Link>
    </div>
  );
};

// --- PÁGINA PRINCIPAL DEL CATÁLOGO ---
const Catalog = () => {
  // ESTADOS PRINCIPALES (DATA)
  // Inicializamos con los 12 productos simulados
  const [products, setProducts] = useState(MOCK_DB_PRODUCTS); 
  const [isLoading, setIsLoading] = useState(false);
  
  // ESTADOS DE FILTROS Y UI
  const [activeCollection, setActiveCollection] = useState("Colección 2026");
  const [isCollectionOpen, setIsCollectionOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  
  const [selectedSort, setSelectedSort] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [page, setPage] = useState(1); // Para paginación

  // --- EFECTO: CARGA DE PRODUCTOS (Simulación Backend) ---
  useEffect(() => {
    // 1. Activar carga visual
    setIsLoading(true);

    // 2. Simular llamada a API
    console.log(`[API CALL] Fetching products: Collection=${activeCollection}, Sort=${selectedSort}, Color=${selectedColor}, Page=${page}`);

    // Simulación de retardo de red (800ms) para que se vea el efecto de carga
    const timer = setTimeout(() => {
      // Aquí actualizarías setProducts(response.data) en una app real
      // Por ahora, solo quitamos el loading para mostrar los datos que ya tenemos
      setIsLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, [activeCollection, selectedSort, selectedColor, page]); // Se ejecuta cuando cambia cualquier filtro

  // Función para Cargar Más (Paginación)
  const handleLoadMore = () => {
    // En una app real: setPage(prev => prev + 1);
    console.log("Cargando página siguiente...");
    setIsLoading(true);
    
    setTimeout(() => {
      // Simulamos que llegan más productos (duplicando los mock con IDs nuevos)
      const moreProducts = MOCK_DB_PRODUCTS.slice(0, 4).map(p => ({...p, id: Math.random()})); 
      setProducts(prev => [...prev, ...moreProducts]);
      setIsLoading(false);
    }, 800);
  };

  return (
    <div className="w-full bg-white">
      {/* 1. BANNER */}
      <div className="relative w-full h-auto md:h-[85vh] overflow-hidden bg-[#A5927E]">
        <img
          src="/banner_catalogo.webp"
          alt="Colección Empty Corp"
          className="w-full h-full object-contain md:object-cover"
        />
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute bottom-8 left-6 md:bottom-20 md:left-16 z-10 text-white">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-3xl md:text-6xl lg:text-7xl font-light uppercase tracking-widest mb-4"
          >
            {activeCollection}
          </motion.h1>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden md:block text-sm md:text-lg font-light tracking-[0.3em] opacity-90"
          >
            El arte de viajar con elegancia
          </motion.h3>
        </div>
      </div>

      {/* 2. BARRA DE HERRAMIENTAS STICKY */}
      {/* top-[84px] ajustado a la altura de tu Header actual */}
      <div className="sticky top-[84px] z-40 bg-white border-b border-gray-200 px-4 md:px-12 py-4 flex justify-between items-center transition-all shadow-sm">
        {/* Selector Izquierda */}
        <div className="relative">
          <button
            onClick={() => setIsCollectionOpen(!isCollectionOpen)}
            className="flex items-center gap-2 text-sm md:text-base font-medium uppercase tracking-widest hover:text-gray-600 transition-colors"
          >
            {activeCollection}
            <ChevronDown
              size={16}
              className={`transition-transform duration-300 ${isCollectionOpen ? "rotate-180" : ""}`}
            />
          </button>
          <AnimatePresence>
            {isCollectionOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute top-full left-0 mt-4 w-64 bg-white border border-gray-100 shadow-xl p-2 z-50"
              >
                {collections.map((item) => (
                  <button
                    key={item}
                    onClick={() => {
                      setActiveCollection(item);
                      setPage(1); // Reset a pág 1
                      setIsCollectionOpen(false);
                    }}
                    className={`w-full text-left px-4 py-3 text-sm uppercase tracking-wide hover:bg-gray-50 transition-colors ${activeCollection === item ? "font-bold" : "font-light"}`}
                  >
                    {item}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        
        {/* Botón Filtros Derecha */}
        <button
          onClick={() => setIsFilterOpen(true)}
          className="flex items-center gap-2 border border-gray-300 rounded-full px-4 py-2 hover:bg-black hover:text-white transition-all text-xs md:text-sm uppercase tracking-wider font-medium"
        >
          Filtros <SlidersHorizontal size={14} />
        </button>
      </div>

      {/* 3. GRID DE PRODUCTOS */}
      <div className="min-h-[50vh]">
        {/* Si está cargando LA PÁGINA 1 (cambio de colección), mostramos spinner grande */}
        {isLoading && page === 1 ? (
           <div className="w-full h-96 flex justify-center items-center">
             <Loader2 className="animate-spin text-gray-400" size={40} />
           </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 w-full gap-0 border-t border-gray-200">
            {products.map((product) => (
              <CatalogCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>

      {/* 4. BOTÓN "CARGAR MÁS" */}
      <div className="w-full bg-white py-16 text-center border-t border-gray-200">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <button 
            onClick={handleLoadMore}
            disabled={isLoading} // Deshabilitar mientras carga
            className="border border-black px-10 py-3 text-xs md:text-sm tracking-[0.2em] uppercase hover:bg-black hover:text-white transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 mx-auto"
          >
            {isLoading ? (
              <>
                <Loader2 className="animate-spin" size={16} /> Cargando...
              </>
            ) : (
              "Cargar Más"
            )}
          </button>
        </motion.div>
      </div>

      {/* 5. SECCIÓN TEXTUAL SEO/BRANDING */}
      <section className="py-24 px-8 md:px-12 bg-gray-50 text-center border-t border-gray-200">
        <h2 className="text-2xl md:text-3xl font-bold mb-3 uppercase tracking-[0.2em] text-black">
          Empty Corporation
        </h2>
        <p className="text-xs font-bold text-gray-400 uppercase tracking-[0.3em] mb-8">
          Est. 2002 — Made in Lima
        </p>
        <p className="max-w-3xl mx-auto text-gray-600 leading-relaxed font-light text-sm md:text-base">
          Dedicados al diseño de neceseres premium que combinan{" "}
          <span className="text-black font-medium">
            estilo, funcionalidad y durabilidad
          </span>
          . Cada pieza ofrece el equilibrio perfecto entre elegancia minimalista
          y practicidad moderna, pensada para acompañarte en tus viajes y
          rutinas urbanas.
        </p>
      </section>

      {/* 6. DRAWER DE FILTROS */}
      <AnimatePresence>
        {isFilterOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsFilterOpen(false)}
              className="fixed inset-0 bg-black/40 z-[60] backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.4, ease: "easeOut" }}
              className="fixed top-0 right-0 w-full sm:w-[450px] h-full bg-white z-[70] flex flex-col shadow-2xl"
            >
              <div className="p-8 border-b border-gray-100 flex justify-between items-center">
                <h2 className="text-lg font-bold uppercase tracking-widest">
                  Filtros
                </h2>
                <button
                  onClick={() => setIsFilterOpen(false)}
                  className="hover:opacity-50 transition-opacity"
                >
                  <X size={24} strokeWidth={1} />
                </button>
              </div>
              
              <div className="flex-1 overflow-y-auto p-8">
                {/* Ordenar Por */}
                <div className="mb-10">
                  <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-6">
                    Ordenar Por
                  </h3>
                  <div className="flex flex-col gap-4">
                    {sortOptions.map((option) => (
                      <label
                        key={option.value}
                        className="flex items-center gap-3 cursor-pointer group"
                      >
                        <div
                          className={`w-5 h-5 rounded-full border border-gray-300 flex items-center justify-center ${selectedSort === option.value ? "border-black" : ""}`}
                        >
                          {selectedSort === option.value && (
                            <div className="w-2.5 h-2.5 bg-black rounded-full" />
                          )}
                        </div>
                        <input
                          type="radio"
                          name="sort"
                          className="hidden"
                          onChange={() => setSelectedSort(option.value)}
                        />
                        <span className="text-sm uppercase tracking-wide group-hover:text-gray-600 transition-colors">
                          {option.label}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
                
                {/* Colores */}
                <div className="mb-10">
                  <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-6">
                    Colores
                  </h3>
                  <div className="flex flex-wrap gap-4">
                    {colorOptions.map((color) => (
                      <button
                        key={color.name}
                        onClick={() => setSelectedColor(color.value)}
                        className={`w-10 h-10 rounded-full ${color.class} relative flex items-center justify-center transition-transform hover:scale-110 shadow-sm`}
                        title={color.name}
                      >
                        {selectedColor === color.value && (
                          <Check size={16} className="text-white" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              
              {/* Botón Aplicar Filtros */}
              <div className="p-8 border-t border-gray-100 bg-white">
                <button
                  onClick={() => setIsFilterOpen(false)}
                  className="w-full bg-black text-white py-4 text-xs font-bold uppercase tracking-[0.2em] hover:bg-gray-800 transition-colors"
                >
                  Mostrar Productos
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Catalog;