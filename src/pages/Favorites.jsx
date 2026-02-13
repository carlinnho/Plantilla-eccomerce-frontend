import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Heart, ChevronRight, ChevronLeft, Trash2 } from 'lucide-react';

// --- MOCK DATA: FAVORITOS ---
const initialFavorites = [
  { 
    id: "M81423", 
    name: "Neceser Black Hex", 
    price: "S/ 189.00", 
    stock: "Stock: 5", 
    image: "/neceser1.webp" 
  },
  { 
    id: "N92011", 
    name: "Bolso Dandy XL", 
    price: "S/ 249.00", 
    stock: "Stock: 2", 
    image: "/neceser2.webp" 
  },
  { 
    id: "C44329", 
    name: "Estuche Minimal Travel", 
    price: "S/ 129.00", 
    stock: "Stock: 12", 
    image: "/neceser4.webp" 
  }
];

// --- MOCK DATA: RELACIONADOS ---
const RELATED_PRODUCTS = [
  { id: 101, name: "Neceser Classic Gray", price: "S/ 159.00", images: ["/neceser3.webp", "/Sección_imagen1.webp"] },
  { id: 102, name: "Cartera Slim", price: "S/ 89.00", images: ["/neceser1.webp", "/neceser3.webp"] },
  { id: 103, name: "Kit de Viaje", price: "S/ 289.00", images: ["/Sección_imagen1.webp", "/sección_imagen2.webp"] },
  { id: 104, name: "Mochila Urban", price: "S/ 349.00", images: ["/neceser2.webp", "/neceser4.webp"] },
];

// --- COMPONENTE: TARJETA HORIZONTAL (Favorito) ---
const FavoriteCard = ({ product, onDeleteClick }) => {
  return (
    <motion.div 
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="flex flex-row border border-gray-200 bg-white group hover:shadow-md transition-shadow duration-300"
    >
      {/* IMAGEN (1/3) - CORREGIDO: Vuelve a usar object-cover y sin padding para rellenar todo */}
      <Link to={`/producto/${product.id}`} className="w-1/3 aspect-square sm:aspect-[4/3] md:aspect-square relative overflow-hidden bg-[#F2F2F2] flex-shrink-0">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
      </Link>

      {/* CONTENIDO (2/3) */}
      <div className="w-2/3 p-6 md:p-8 flex flex-col justify-between relative">
        
        {/* Controles Top Right (Corazón Negro y Basura) */}
        <div className="absolute top-6 right-6 flex items-center gap-4 z-10">
          <Heart size={20} className="fill-black text-black" strokeWidth={1.5} />
          <button 
            onClick={() => onDeleteClick(product.id)}
            className="text-black hover:text-red-500 hover:scale-110 transition-all"
            title="Eliminar de favoritos"
          >
            <Trash2 size={20} strokeWidth={1.5} />
          </button>
        </div>

        <div>
          <span className="text-xs text-gray-400 uppercase tracking-widest block mb-2">
            {product.id}
          </span>
          
          <Link to={`/producto/${product.id}`}>
            <h3 className="text-lg md:text-2xl font-light uppercase tracking-wide text-black mb-3 hover:opacity-70 transition-opacity">
              {product.name}
            </h3>
          </Link>
          
          <p className="text-base md:text-xl font-bold text-black mb-4">
            {product.price}
          </p>
          
          <span className="inline-block text-xs font-bold text-[#198754] bg-[#E8F5E9] px-3 py-1 uppercase tracking-widest w-max mb-6">
            {product.stock}
          </span>
        </div>

        {/* Link de Detalles (Bottom) */}
        <div className="mt-auto">
          <Link 
            to={`/producto/${product.id}`}
            className="text-xs font-bold uppercase tracking-widest underline underline-offset-4 hover:text-gray-500 transition-colors inline-block"
          >
            Ver Detalles
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

// --- COMPONENTE: TARJETA RELACIONADA ---
const RelatedCard = ({ product }) => {
  const [currentImage, setCurrentImage] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);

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
              <button onClick={(e) => { e.preventDefault(); e.stopPropagation(); setCurrentImage((prev) => (prev === 0 ? product.images.length - 1 : prev - 1)); }} className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 rounded-full p-1 shadow-sm"><ChevronLeft size={16}/></button>
              <button onClick={(e) => { e.preventDefault(); e.stopPropagation(); setCurrentImage((prev) => (prev + 1) % product.images.length); }} className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 rounded-full p-1 shadow-sm"><ChevronRight size={16}/></button>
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

// --- PÁGINA PRINCIPAL: MIS FAVORITOS ---
const Favorites = () => {
  const [favorites, setFavorites] = useState(initialFavorites);
  
  // ESTADOS PARA EL POPUP DE ELIMINACIÓN
  const [itemToDelete, setItemToDelete] = useState(null);

  // Funciones del Popup
  const confirmDelete = () => {
    setFavorites(favorites.filter(item => item.id !== itemToDelete));
    setItemToDelete(null); 
  };

  const cancelDelete = () => {
    setItemToDelete(null); 
  };

  return (
    <div className="w-full min-h-screen bg-white pt-[120px] pb-20 relative">
      
      {/* --- MODAL / POPUP DE CONFIRMACIÓN --- */}
      <AnimatePresence>
        {itemToDelete && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
              onClick={cancelDelete}
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white p-8 md:p-12 shadow-2xl relative z-10 max-w-md w-full text-center border border-gray-100"
            >
              <h3 className="text-lg md:text-xl font-light uppercase tracking-widest mb-8 text-black">
                ¿Deseas eliminar el producto?
              </h3>
              <div className="flex gap-4 justify-center">
                <button 
                  onClick={confirmDelete} 
                  className="bg-black text-white px-8 py-3 text-xs font-bold uppercase tracking-widest hover:bg-gray-800 transition-colors flex-1"
                >
                  Sí
                </button>
                <button 
                  onClick={cancelDelete} 
                  className="bg-white text-black border border-black px-8 py-3 text-xs font-bold uppercase tracking-widest hover:bg-gray-50 transition-colors flex-1"
                >
                  No
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* CONTENEDOR PRINCIPAL */}
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        
        {/* Migas de pan */}
        <nav className="flex items-center gap-2 text-[10px] md:text-xs font-bold uppercase tracking-widest text-gray-400 mb-8">
          <Link to="/" className="hover:text-black transition-colors">Inicio</Link>
          <ChevronRight size={12} />
          <span className="text-black">Mis Favoritos</span>
        </nav>

        {/* Título alineado a la izquierda */}
        <h1 className="text-3xl md:text-5xl font-light uppercase tracking-widest text-black mb-12">
          Mis Favoritos
        </h1>

        {/* LISTA DE FAVORITOS */}
        <div className="flex flex-col gap-6">
          <AnimatePresence>
            {favorites.length > 0 ? (
              favorites.map((product) => (
                <FavoriteCard 
                  key={product.id} 
                  product={product} 
                  onDeleteClick={(id) => setItemToDelete(id)} 
                />
              ))
            ) : (
              <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                className="text-center py-32 bg-gray-50 border border-gray-200"
              >
                <Heart size={48} className="mx-auto text-gray-300 mb-6" strokeWidth={1} />
                <h3 className="text-xl font-light text-black uppercase tracking-widest mb-4">Tu lista está vacía</h3>
                <p className="text-sm text-gray-500 mb-8">Aún no has guardado ningún artículo.</p>
                <Link 
                  to="/catalogo"
                  className="inline-block bg-black text-white px-10 py-4 text-xs font-bold uppercase tracking-widest hover:bg-gray-800 transition-colors"
                >
                  Explorar Colección
                </Link>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>

      {/* CARRUSEL INFERIOR */}
      <section className="mt-32 pt-20 border-t border-gray-200 bg-white px-4 md:px-12">
        <div className="max-w-[1600px] mx-auto text-center">
          <h2 className="text-lg md:text-2xl font-light uppercase tracking-widest mb-12">
            Añade estos también a tus favoritos
          </h2>
          
          <div className="overflow-x-auto custom-scrollbar pb-8 flex gap-0 snap-x snap-mandatory text-left">
            {RELATED_PRODUCTS.map((item) => (
              <div key={item.id} className="min-w-[50%] md:min-w-[25%] snap-start">
                <RelatedCard product={item} />
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default Favorites;