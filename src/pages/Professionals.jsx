import { motion } from "framer-motion";
import { Play, Quote, CheckCircle, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

// --- MOCK DATA: PROFESIONALES (Esto luego vendrá de tu Backend) ---
const professionalsData = [
  {
    id: 1,
    name: "Mauricio Arrasco",
    role: "Jugador Profesional",
    club: "Club Alianza Lima",
    location: "Lima, Perú",
    mainImage: "/jugador1.webp",
    quote: "La comodidad y el estilo del neceser Black Hex son inigualables. Es exactamente lo que necesito para mis viajes con el equipo, entra todo perfecto y se ve muy profesional.",
    ourStory: "Conocer a Mauricio fue una experiencia genial. Nos citamos en la concentración del equipo antes de su viaje. Estaba buscando un accesorio que resistiera el trajín constante de los aviones y los camerinos sin perder la elegancia. Al ver la calidad del cuero vegano, no dudó en elegir nuestro modelo principal.",
    videoUrl: "/videobanner.mp4", // O el link a YouTube/Vimeo
    btsImages: [
      "/neceser1.webp",
      "/sección_imagen2.webp",
      "/Sección_imagen1.webp"
    ]
  },
  {
    id: 2,
    name: "Alex Valera",
    role: "Jugador Profesional",
    club: "Club Universitario de Deportes",
    location: "Lima, Perú",
    mainImage: "/jugador2.webp",
    quote: "El diseño es increíblemente práctico. Me sorprendió lo espacioso que es por dentro sin verse gigante por fuera. Un producto peruano de primer nivel.",
    ourStory: "Alex nos contactó buscando algo específico para sus implementos de aseo personal. Nos reunimos con él después de un entrenamiento. Es una persona muy detallista; revisó los cierres, las costuras y los compartimentos internos. Verlo usar el neceser Empty en su día a día nos llena de orgullo.",
    videoUrl: null, // Si no hay video, no se muestra la sección
    btsImages: [
      "/banner.webp",
      "/neceser3.webp",
      "/neceser4.webp"
    ]
  }
];

const ProfessionalSection = ({ data, index }) => {
  // Alternar la posición de la imagen principal para diseño tipo revista
  const isEven = index % 2 === 0;

  return (
    <section className="py-24 border-b border-gray-100 last:border-0 relative">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        
        {/* Cabecera del Profesional (Nombre y Club) */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs font-bold text-gray-400 uppercase tracking-[0.3em] mb-3 block">
              {data.role}
            </span>
            <h2 className="text-3xl md:text-5xl font-light uppercase tracking-widest text-black mb-4">
              {data.name}
            </h2>
            <div className="flex items-center justify-center gap-4 text-sm font-medium text-gray-500 uppercase tracking-wider">
              <span className="flex items-center gap-1 text-black">
                <CheckCircle size={14} className="text-green-600" /> Verificado
              </span>
              <span>|</span>
              <span className="flex items-center gap-1">
                <MapPin size={14} /> {data.club}
              </span>
            </div>
          </motion.div>
        </div>

        {/* Contenido Principal (Split Screen) */}
        <div className={`flex flex-col md:flex-row gap-12 lg:gap-24 items-center ${isEven ? '' : 'md:flex-row-reverse'}`}>
          
          {/* Imagen Principal (Gran Formato) */}
          <motion.div 
            initial={{ opacity: 0, x: isEven ? -30 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full md:w-1/2"
          >
            <div className="aspect-[3/4] md:aspect-[4/5] bg-gray-100 w-full overflow-hidden relative">
              <img 
                src={data.mainImage} 
                alt={data.name} 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                onError={(e) => (e.target.src = "/jugador1.webp")}
              />
            </div>
          </motion.div>

          {/* Textos y Testimonios */}
          <motion.div 
            initial={{ opacity: 0, x: isEven ? 30 : -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full md:w-1/2 flex flex-col justify-center"
          >
            {/* El Testimonio del Jugador */}
            <div className="bg-gray-50 p-8 md:p-10 relative mb-12 border border-gray-100">
              <Quote size={40} className="text-gray-200 absolute top-6 right-6" />
              <h3 className="text-xs font-bold text-black uppercase tracking-widest mb-6">Su Experiencia</h3>
              <p className="text-gray-600 text-lg md:text-xl font-light leading-relaxed italic relative z-10">
                "{data.quote}"
              </p>
            </div>

            {/* Nuestra Historia (Behind the scenes text) */}
            <div className="px-4 border-l-2 border-black">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Detrás de Cámaras</h3>
              <p className="text-sm md:text-base text-gray-700 font-light leading-relaxed">
                {data.ourStory}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Galería de Prueba (Proof Gallery) */}
        {/* Galería de Prueba (Proof Gallery) & Video */}
        <div className="mt-20">
          <h3 className="text-center text-xs font-bold text-gray-400 uppercase tracking-[0.2em] mb-10">
            Evidencia Real (Sin Filtros, Sin IA)
          </h3>
          
          {/* ===== VISTA MÓVIL: CARRUSEL (VIDEO PRIMERO + FOTOS) ===== */}
          <div className="flex md:hidden overflow-x-auto snap-x snap-mandatory gap-4 pb-6 scrollbar-hide -mx-4 px-4">
            
            {/* 1. Video (Aparece primero si existe) */}
            {data.videoUrl && (
              <div className="min-w-[85%] snap-center relative aspect-[4/5] bg-black overflow-hidden flex-shrink-0">
                <video
                  className="w-full h-full object-cover opacity-90"
                  muted
                  loop
                  playsInline
                  autoPlay 
                >
                  <source src={data.videoUrl} type="video/mp4" />
                </video>
                {/* Icono flotante para indicar que es video */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30">
                    <Play size={20} className="text-white ml-1" fill="currentColor" />
                  </div>
                </div>
                <div className="absolute bottom-4 left-4">
                  <p className="text-white text-[10px] font-bold uppercase tracking-widest drop-shadow-md">
                    Video Original
                  </p>
                </div>
              </div>
            )}

            {/* 2. Imágenes BTS a continuación */}
            {data.btsImages.map((img, idx) => (
              <div
                key={idx}
                className="min-w-[85%] snap-center relative aspect-[4/5] bg-gray-100 overflow-hidden flex-shrink-0"
              >
                <img 
                  src={img} 
                  alt={`${data.name} Detrás de cámaras ${idx + 1}`} 
                  className="w-full h-full object-cover"
                  onError={(e) => (e.target.src = "/placeholder.webp")}
                />
              </div>
            ))}
          </div>

          {/* ===== VISTA ESCRITORIO: GRID DE FOTOS ===== */}
          <div className="hidden md:grid grid-cols-3 gap-4">
            {data.btsImages.map((img, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="aspect-square bg-gray-100 overflow-hidden group"
              >
                <img 
                  src={img} 
                  alt={`${data.name} Detrás de cámaras ${idx + 1}`} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => (e.target.src = "/placeholder.webp")}
                />
              </motion.div>
            ))}
          </div>
        </div>

        {/* ===== VISTA ESCRITORIO: VIDEO SEPARADO (Solo si existe) ===== */}
        {data.videoUrl && (
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            // ✅ Se oculta en móvil porque ya está dentro del carrusel superior
            className="hidden md:block mt-12 relative aspect-[21/9] bg-black overflow-hidden group cursor-pointer"
          >
            <video
              className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500"
              muted
              loop
              playsInline
              autoPlay 
            >
              <source src={data.videoUrl} type="video/mp4" />
            </video>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
               <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30">
                 <Play size={24} className="text-white ml-1" fill="currentColor" />
               </div>
            </div>
            <div className="absolute bottom-6 left-6">
              <p className="text-white text-xs font-bold uppercase tracking-widest drop-shadow-md">
                Video Original
              </p>
            </div>
          </motion.div>
        )}

      </div>
    </section>
  );
};

const Professionals = () => {
  return (
    <div className="w-full min-h-screen bg-white">
      
      {/* 1. HERO DE LA PÁGINA */}
      <div className="pt-[140px] pb-16 px-6 md:px-12 text-center bg-gray-50 border-b border-gray-100">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto"
        >
          <h1 className="text-3xl md:text-5xl font-light uppercase tracking-widest text-black mb-6">
            Autenticidad <br className="hidden md:block" />
            <span className="font-bold">Comprobada</span>
          </h1>
          <p className="text-gray-600 leading-relaxed font-light text-sm md:text-base">
            En un mundo digital donde la inteligencia artificial crea realidades ficticias, 
            nosotros apostamos por la transparencia absoluta. Conoce a los profesionales reales 
            que confían en <span className="text-black font-medium">Empty Corp</span> para sus 
            rutinas de alto rendimiento. Sin montajes, solo calidad real.
          </p>
        </motion.div>
      </div>

      {/* 2. LISTA DE PROFESIONALES (Generada dinámicamente) */}
      <div className="bg-white">
        {professionalsData.map((prof, index) => (
          <ProfessionalSection key={prof.id} data={prof} index={index} />
        ))}
      </div>

      {/* 3. CALL TO ACTION FINAL */}
      <section className="py-24 px-6 text-center bg-black text-white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl mx-auto"
        >
          <h2 className="text-2xl md:text-4xl font-light uppercase tracking-widest mb-8">
            Únete a la Élite
          </h2>
          <p className="text-gray-400 font-light mb-10 text-sm md:text-base leading-relaxed">
            Experimenta la misma calidad, durabilidad y diseño que exigen los deportistas de primer nivel.
          </p>
          <Link
            to="/catalogo"
            className="inline-block border border-white px-10 py-4 text-xs md:text-sm font-bold uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-colors duration-300"
          >
            Ver Catálogo Completo
          </Link>
        </motion.div>
      </section>

    </div>
  );
};

export default Professionals;