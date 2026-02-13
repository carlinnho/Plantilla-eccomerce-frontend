import { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const About = () => {
  // 1. Estado para detectar el primer scroll (Trigger de la animación)
  const [hasScrolled, setHasScrolled] = useState(false);

  // 2. Efecto para escuchar cuando el usuario baja el cursor
  useEffect(() => {
    const handleScroll = () => {
      // Si el scroll supera los 20px, activamos la animación
      setHasScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 3. Scroll para la aparición suave del texto
  const { scrollY } = useScroll();
  const contentOpacity = useTransform(scrollY, [100, 400], [0, 1]);
  const contentY = useTransform(scrollY, [100, 400], [50, 0]);

  return (
    // CORRECCIÓN: Eliminado el pt-[88px] para quitar el espacio blanco superior
    <div className="w-full min-h-screen bg-white">
      
      {/* --- SECCIÓN HERO (BANNER CON VIDEO) --- */}
      <div className="h-[70vh] w-full relative flex items-center justify-center overflow-hidden bg-gray-100">
        
        {/* === VIDEO DE FONDO === */}
        <div className="absolute inset-0 z-0">
          <video 
            autoPlay 
            loop 
            muted 
            playsInline
            className="w-full h-full object-cover opacity-60" 
          >
            {/* AQUÍ VA TU VIDEO: 
              Coloca tu archivo de video (ej: video-futbol.mp4) dentro de la carpeta "public" 
              y escribe el nombre exacto aquí abajo.
            */}
            <source src="/bannerSobreNosotros.mp4" type="video/mp4" />
            Tu navegador no soporta la etiqueta de video.
          </video>
        </div>

        {/* === LOGO ANIMADO === */}
        <motion.div
          initial={{ scale: 1, opacity: 1, y: 0 }}
          animate={{
            scale: hasScrolled ? 0.2 : 1, 
            opacity: hasScrolled ? 0 : 1,
            // Al bajar el scroll, el logo sube hacia el header
            y: hasScrolled ? "-35vh" : 0, 
          }}
          transition={{ duration: 0.7, ease: "easeInOut" }} 
          // AQUÍ EDITAS EL ANCHO (ej: max-w-2xl, max-w-3xl, max-w-4xl)
          className="w-full max-w-3xl px-8 flex justify-center items-center relative z-10"
        >
          <img
            src="/logo_negro.webp"
            alt="Empty Corp Logo"
            // AQUÍ EDITAS LA ALTURA MÁXIMA (ej: max-h-[30vh], max-h-[40vh])
            className="w-full h-auto max-h-[40vh] object-contain"
          />
        </motion.div>
      </div>

      {/* --- SECCIÓN DE CONTENIDO (TEXTO BLOCK) --- */}
      <motion.div
        style={{ opacity: contentOpacity, y: contentY }}
        className="bg-white relative z-10 px-6 md:px-12 pb-32 pt-16 max-w-4xl mx-auto text-center" 
      >
        {/* Subtítulo de Marca */}
        <span className="text-sm font-bold text-gray-400 uppercase tracking-[0.3em] block mb-6">
          Since 2002 — Made in Lima
        </span>

        <h2 className="text-2xl md:text-4xl font-light uppercase tracking-widest text-black mb-12 leading-snug">
          Redefiniendo el arte de viajar con elegancia minimalista.
        </h2>

        <div className="prose prose-lg mx-auto text-gray-600 font-light leading-relaxed text-justify md:text-center">
          <p className="mb-8">
            Fundada en el corazón de Lima,{" "}
            <span className="font-medium text-black">Empty</span>{" "}
            nació de una obsesión por la simplicidad funcional. Nos dimos cuenta
            de que los accesorios tradicionales a menudo te obligaban a elegir
            entre una estética elegante y una verdadera utilidad práctica.
          </p>
          <p className="mb-8">
            Nuestra misión es crear piezas que vivan en la intersección del
            diseño minimalista y la practicidad diaria. Cada neceser es el
            resultado de un meticuloso proceso de selección de materiales premium,
            garantizando una calidad excepcional en cada detalle y un ensamblaje
            impecable por artesanos expertos en Perú.
          </p>
          <p>
            Creemos que lo que llevas contigo define tu jornada. Por eso,
            diseñamos pensando en personas que valoran el orden y la elegancia
            sin complicaciones; ya sea para organizar tus esenciales del día a día,
            acompañarte en tus viajes o destacar en tu entorno profesional.
            Empty Corp no es solo una marca; es un compromiso con la excelencia duradera.
          </p>
        </div>

        {/* Firma o Cierre */}
        <div className="mt-24">
          <p className="text-xs uppercase tracking-[0.2em] font-bold text-black border-t border-gray-200 pt-8 inline-block">
            Jesús Mallaupoma — Owner & Designer
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default About;