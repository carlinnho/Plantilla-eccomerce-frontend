import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Heart, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';

// --- DATOS MOCK DEL PRODUCTO PRINCIPAL ---
const product = {
  id: "M81423",
  name: "Neceser Black Hex",
  price: "S/ 189.00",
  stock: "Stock: 5",
  description: "El neceser Black Hex de la colección Monogram Empreinte luce un elegante color negro mate con textura hexagonal. Confeccionado en cuero vegano de alta resistencia, adorna piezas metálicas plateadas. Su interior espacioso lo convierte en el compañero ideal.",
  colors: [
    { name: "Black Hex", class: "bg-black" },
    { name: "Classic Gray", class: "bg-gray-500" },
    { name: "Navy Blue", class: "bg-blue-900" },
  ],
  images: [
    "/neceser1.webp",
    "/neceser2.webp",
    "/neceser3.webp",
    "/neceser4.webp"
  ],
  details: {
    material: "Cuero Vegano Premium (Alta resistencia al agua y rasguños)",
    origin: "Fabricado 100% Peruano (Hecho a mano en Lima)"
  }
};

// --- DATOS MOCK PARA RELACIONADOS ---
const RELATED_PRODUCTS = [
  { id: 101, name: "Bolso Dandy XL", price: "S/ 249.00", images: ["/neceser2.webp", "/banner.webp"] },
  { id: 102, name: "Neceser Classic Gray", price: "S/ 159.00", images: ["/neceser3.webp", "/Sección_imagen1.webp"] },
  { id: 103, name: "Estuche Minimal", price: "S/ 129.00", images: ["/neceser4.webp", "/banner.webp"] },
  { id: 104, name: "Kit de Viaje", price: "S/ 289.00", images: ["/Sección_imagen1.webp", "/sección_imagen2.webp"] },
  { id: 105, name: "Cartera Slim", price: "S/ 89.00", images: ["/neceser1.webp", "/neceser3.webp"] },
  { id: 106, name: "Mochila Urban", price: "S/ 349.00", images: ["/neceser2.webp", "/neceser4.webp"] },
];

// --- COMPONENTE: TARJETA RELACIONADA ---
const RelatedCard = ({ product }) => {
  const [currentImage, setCurrentImage] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);

  const nextImage = (e) => {
    e.preventDefault(); e.stopPropagation();
    setCurrentImage((prev) => (prev + 1) % product.images.length);
  };
  const prevImage = (e) => {
    e.preventDefault(); e.stopPropagation();
    setCurrentImage((prev) => (prev === 0 ? product.images.length - 1 : prev - 1));
  };

  return (
    <div 
      className="group relative flex flex-col border-[0.5px] border-gray-200 bg-white h-full"
      onMouseEnter={() => product.images.length > 1 && setCurrentImage(1)}
      onMouseLeave={() => setCurrentImage(0)}
    >
      <button 
        onClick={(e) => { e.preventDefault(); setIsFavorite(!isFavorite); }}
        className="absolute top-3 right-3 z-30 p-1.5 rounded-full hover:bg-white/50 transition-colors"
      >
        <Heart size={18} className={`transition-colors ${isFavorite ? 'fill-black text-black' : 'text-gray-600'}`} strokeWidth={1.5} />
      </button>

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
              transition={{ duration: 0.3 }}
              className="w-full h-full object-cover absolute inset-0"
            />
          </AnimatePresence>
          
          {product.images.length > 1 && (
            <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <button onClick={prevImage} className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 rounded-full p-1 shadow-sm"><ChevronLeft size={16}/></button>
              <button onClick={nextImage} className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 rounded-full p-1 shadow-sm"><ChevronRight size={16}/></button>
            </div>
          )}
        </div>
        <div className="p-4 text-left">
          <h3 className="text-xs font-medium uppercase tracking-wider text-black truncate">{product.name}</h3>
          <p className="text-xs text-gray-500 mt-1 font-light">{product.price}</p>
        </div>
      </Link>
    </div>
  );
};

// --- COMPONENTE ACORDEÓN ---
const Accordion = ({ title, children }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-t border-gray-200">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        // Redujimos el padding vertical a py-3 para hacerlo más compacto
        className="w-full py-3 flex justify-between items-center text-left group"
      >
        <span className="text-xs md:text-sm font-medium uppercase tracking-widest group-hover:text-gray-600 transition-colors">{title}</span>
        <ChevronDown size={16} className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}/>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            {/* Contenido con padding reducido para no estirar tanto la página */}
            <div className="pb-4 text-xs md:text-sm text-gray-600 font-light leading-relaxed">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// --- COMPONENTE CARRUSEL ---
const ProductCarousel = () => {
  return (
    <div className="overflow-x-auto custom-scrollbar pb-8 flex gap-0 snap-x snap-mandatory">
      {RELATED_PRODUCTS.map((item) => (
        <div key={item.id} className="min-w-[50%] md:min-w-[25%] snap-start">
          <RelatedCard product={item} />
        </div>
      ))}
    </div>
  );
};

// --- PÁGINA DE DETALLE DE PRODUCTO (PRINCIPAL) ---
const ProductDetail = () => {
  const [selectedColor, setSelectedColor] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);
  const whatsappLink = `https://wa.me/51946409031?text=Hola,%20estoy%20interesado%20en%20el%20producto%20${product.name}%20(Código:%20${product.id})`;

  return (
    <div className="w-full min-h-screen bg-white flex flex-col">
      
      {/* 1. SECCIÓN PRINCIPAL: SPLIT SCREEN */}
      <div className="flex flex-col md:flex-row border-b border-gray-100">
        
        {/* IZQUIERDA: IMÁGENES */}
        <div className="w-full md:w-1/2 flex flex-col gap-1 bg-gray-50">
          {product.images.map((img, idx) => (
            <div key={idx} className="w-full relative">
              <img src={img} alt={`${product.name} vista ${idx + 1}`} className="w-full h-auto object-cover"/>
            </div>
          ))}
        </div>

        {/* DERECHA: INFO (Sticky) */}
        {/* MEJORA: Reduje el padding vertical (py-8) para ganar espacio en pantallas de laptop */}
        <div className="w-full md:w-1/2 md:h-[calc(100vh-88px)] md:sticky md:top-[88px] bg-white overflow-y-auto custom-scrollbar">
          <div className="px-6 py-8 md:px-12 md:py-10 max-w-lg mx-auto flex flex-col h-full">
            
            <div className="flex justify-between items-start mb-2">
              <span className="text-xs text-gray-400 uppercase tracking-widest">{product.id}</span>
              <button onClick={() => setIsFavorite(!isFavorite)}>
                <Heart size={22} className={`transition-colors ${isFavorite ? 'fill-black text-black' : 'text-gray-400 hover:text-black'}`} />
              </button>
            </div>

            <h1 className="text-2xl md:text-3xl font-light uppercase tracking-wide text-black mb-2">{product.name}</h1>
            <div className="flex items-center justify-between mb-6">
                <p className="text-lg font-medium text-black">{product.price}</p>
                {/* Stock alineado y en verde sutil */}
                <p className="text-xs font-bold text-green-700 bg-green-50 px-2 py-1 uppercase tracking-wide">{product.stock}</p>
            </div>

            {/* Selector de Colores Compacto */}
            <div className="mb-6">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3 block">Colores: {product.colors[selectedColor].name}</span>
              <div className="flex gap-3">
                {product.colors.map((color, idx) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(idx)}
                    className={`w-6 h-6 md:w-8 md:h-8 rounded-full border border-gray-200 shadow-sm transition-transform hover:scale-110 flex items-center justify-center ${selectedColor === idx ? 'ring-1 ring-offset-2 ring-black' : ''}`}
                    title={color.name}
                  >
                    <div className={`w-full h-full rounded-full ${color.class}`} />
                  </button>
                ))}
              </div>
            </div>

            {/* Botón de Acción Compacto */}
            <div className="mb-6">
              <a 
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-black text-white py-3 md:py-4 text-xs md:text-sm font-bold uppercase tracking-[0.2em] hover:bg-gray-800 transition-colors flex justify-center items-center gap-2"
              >
                Comprar con un Asesor
              </a>
              <p className="text-[10px] text-center text-gray-400 mt-2 leading-relaxed">
                Contáctanos vía WhatsApp para más información.
              </p>
            </div>

            {/* Descripción */}
            <div className="mb-8">
              <p className="text-sm text-gray-600 font-light leading-relaxed">{product.description}</p>
              <button className="text-xs font-bold underline mt-1 uppercase tracking-wide hover:text-gray-500">Leer más</button>
            </div>

            {/* Acordeones - Se mantienen al final pero ahora hay más espacio arriba */}
            <div className="mt-auto border-b border-gray-200">
              <Accordion title="Material">{product.details.material}</Accordion>
              <Accordion title="Lugar de Fabricación">{product.details.origin}</Accordion>
              <Accordion title="Envíos y Devoluciones">Envíos gratuitos a todo el Perú en pedidos superiores a S/ 300. Aceptamos cambios dentro de los primeros 7 días.</Accordion>
            </div>
          </div>
        </div>
      </div>

      {/* 2. SECCIÓN: TAMBIÉN TE PUEDE INTERESAR (Carrusel) */}
      <section className="py-24 px-4 md:px-12 border-t border-gray-100">
        <div className="max-w-[1600px] mx-auto">
          <h2 className="text-xl md:text-2xl font-light uppercase tracking-widest mb-12 text-center">
            Esto también te puede interesar
          </h2>
          <ProductCarousel />
        </div>
      </section>

    </div>
  );
};

export default ProductDetail;