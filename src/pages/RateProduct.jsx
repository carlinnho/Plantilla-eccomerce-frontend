import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Send, CheckCircle, MessageSquare } from 'lucide-react';
import { Link } from 'react-router-dom';

const RateProduct = () => {
  // Estados del formulario
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [name, setName] = useState('');
  const [comment, setComment] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Lógica de validación de palabras (Máximo 50)
  const wordCount = comment.trim().split(/\s+/).filter(Boolean).length;
  const maxWords = 50;

  const handleCommentChange = (e) => {
    const text = e.target.value;
    const words = text.trim().split(/\s+/).filter(Boolean).length;
    
    // Solo actualizamos si no pasamos el límite (o si estamos borrando)
    if (words <= maxWords || text.length < comment.length) {
      setComment(text);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (rating === 0 || name.trim() === '' || comment.trim() === '') return;
    
    // Simular envío
    setTimeout(() => {
      setIsSubmitted(true);
    }, 800);
  };

  // Clases CSS para input flotante (Igual que en Auth)
  const inputStyles = "w-full border-b border-gray-300 py-3 text-sm focus:outline-none focus:border-black transition-colors bg-transparent peer";
  const labelStyles = "absolute left-0 top-3 text-gray-400 text-sm transition-all pointer-events-none peer-focus:-top-4 peer-focus:text-xs peer-focus:text-black peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:text-black";

  return (
    <div className="w-full min-h-screen bg-gray-50 pt-[88px] pb-24"> {/* pt-[88px] para compensar el Header Fixed */}
      
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        
        {/* Cabecera de la Página */}
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs font-bold text-gray-400 uppercase tracking-[0.3em] block mb-3"
          >
            Calificanos
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-light uppercase tracking-widest text-black"
          >
            Tu Opinión Importa
          </motion.h1>
        </div>

        {/* Contenedor Principal (Grid Split) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 shadow-2xl overflow-hidden bg-white">
          
          {/* LADO IZQUIERDO: Imagen y Contexto */}
          <div className="relative bg-black h-64 lg:h-auto min-h-[400px] flex flex-col justify-center items-center text-center p-12 text-white overflow-hidden group">
            {/* Imagen de fondo oscurecida */}
            <div className="absolute inset-0 z-0">
              <img 
                src="/formularioImagen.webp" // Usa una imagen tuya aquí
                alt="Experiencia Empty" 
                className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-black/40" />
            </div>

            {/* Contenido sobre la imagen */}
            <div className="relative z-10 max-w-sm">
              <MessageSquare size={48} strokeWidth={1} className="mx-auto mb-6 text-white/80" />
              <h3 className="text-2xl font-light uppercase tracking-widest mb-4">
                Ayúdanos a Mejorar
              </h3>
              <p className="text-sm text-gray-200 leading-relaxed font-light">
                En <span className="font-bold">Empty Corp</span>, la excelencia se construye con detalles. 
                Tu experiencia nos inspira a seguir perfeccionando cada costura y diseño.
              </p>
            </div>
          </div>

          {/* LADO DERECHO: El Formulario */}
          <div className="p-8 md:p-16 flex flex-col justify-center bg-white relative">
            
            <AnimatePresence mode='wait'>
              {!isSubmitted ? (
                <motion.form 
                  key="form"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  onSubmit={handleSubmit}
                  className="space-y-8"
                >
                  {/* 1. Calificación Estrellas */}
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">
                      Califica tu experiencia
                    </label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          className="focus:outline-none transition-transform active:scale-90"
                          onMouseEnter={() => setHoverRating(star)}
                          onMouseLeave={() => setHoverRating(0)}
                          onClick={() => setRating(star)}
                        >
                          <Star 
                            size={32} 
                            strokeWidth={1}
                            className={`transition-colors duration-200 ${
                              star <= (hoverRating || rating) 
                                ? 'fill-black text-black' 
                                : 'text-gray-300'
                            }`} 
                          />
                        </button>
                      ))}
                    </div>
                    <p className="text-xs text-gray-400 mt-2 h-4">
                      {rating === 5 && "¡Excelente!"}
                      {rating === 4 && "Muy bueno"}
                      {rating === 3 && "Bueno"}
                      {rating === 2 && "Regular"}
                      {rating === 1 && "Malo"}
                    </p>
                  </div>

                  {/* 2. Nombre (CORREGIDO) */}
                  <div className="relative group">
                    <input 
                      type="text" 
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className={inputStyles}
                      placeholder=" "
                    />
                    <label className={labelStyles}>
                      Tu Nombre
                    </label>
                  </div>

                  {/* 3. Comentario */}
                  <div className="relative">
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">
                      Tu Comentario
                    </label>
                    <textarea 
                      rows="4"
                      value={comment}
                      onChange={handleCommentChange}
                      className="w-full bg-gray-50 border border-gray-200 p-4 text-sm focus:outline-none focus:border-black focus:bg-white transition-all resize-none rounded-sm"
                      placeholder="¿Qué te pareció la calidad y el diseño?"
                    />
                    <div className="flex justify-between items-center mt-2">
                      <span className={`text-xs ${wordCount >= maxWords ? 'text-red-500 font-bold' : 'text-gray-400'}`}>
                        {wordCount} / {maxWords} palabras
                      </span>
                    </div>
                  </div>

                  {/* Botón Enviar */}
                  <button 
                    type="submit"
                    disabled={rating === 0 || !name || !comment}
                    className="w-full bg-black text-white py-4 text-xs font-bold uppercase tracking-[0.2em] hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 group"
                  >
                    <span>Enviar Reseña</span>
                    <Send size={14} className="group-hover:translate-x-1 transition-transform" />
                  </button>

                </motion.form>
              ) : (
                // --- Mensaje de Éxito ---
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center text-center h-full py-12"
                >
                  <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle size={40} className="text-green-600" strokeWidth={1.5} />
                  </div>
                  <h2 className="text-2xl font-medium text-black mb-4">¡Gracias por tu opinión!</h2>
                  <p className="text-gray-500 text-sm max-w-xs mb-8">
                    Valoramos mucho tu tiempo. Tu reseña ha sido enviada y será publicada pronto.
                  </p>
                  <Link 
                    to="/catalogo" 
                    className="border-b border-black pb-1 text-xs font-bold uppercase tracking-widest hover:opacity-60 transition-opacity"
                  >
                    Volver al Catálogo
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </div>

        {/* Sección Inferior Extra: FAQ Rápido */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-gray-200 pt-12 text-center md:text-left">
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest mb-2">¿Es anónima?</h4>
            <p className="text-xs text-gray-500 leading-relaxed">Tu email no será publicado, solo mostramos tu nombre y calificación.</p>
          </div>
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest mb-2">¿Cuándo se publica?</h4>
            <p className="text-xs text-gray-500 leading-relaxed">Las reseñas pasan por una moderación rápida para ser publicados en menos de 24 horas</p>
          </div>
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest mb-2">Soporte</h4>
            <p className="text-xs text-gray-500 leading-relaxed">¿Tuviste un problema con el pedido? Contáctanos directamente.</p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default RateProduct;