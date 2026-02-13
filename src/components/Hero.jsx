import { motion } from 'framer-motion';

const Hero = () => {
  return (
    // CAMBIO DE LÓGICA:
    // 1. Base (Móvil): h-[75vh] (Recortado)
    // 2. md (Tablet/iPad Air): h-screen (Pantalla Completa)
    // 3. lg (iPad Pro/PC): h-[75vh] (Vuelve a ser Recortado estilo Gucci)
    <section className="relative h-[75vh] md:h-screen lg:h-[91vh] w-full overflow-hidden bg-black">
      
      {/* 1. IMAGEN DE FONDO */}
      <div className="absolute inset-0">
        <img 
          src="/banner.webp" 
          alt="Empty Corp Lifestyle" 
          className="w-full h-full object-cover"
        />
        {/* Overlay oscuro */}
        <div className="absolute inset-0 bg-black/30" />
      </div>

      {/* 2. CONTENIDO TEXTUAL */}
      {/* Ajuste de Padding:
          - Base: pb-16 (Para que el botón no pegue abajo en móvil)
          - md: pb-0 (Centrado perfecto en iPad Air pantalla completa)
          - lg: pb-12 (Un poco de aire abajo en iPad Pro/PC al ser recortado)
      */}
      <div className="relative z-10 h-full flex flex-col justify-center items-center text-center text-white px-4 pb-16 md:pb-0 lg:pb-12">
        
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xs md:text-base tracking-[0.3em] uppercase mb-4 font-medium"
        >
          Estilo · Funcionalidad · Durabilidad
        </motion.span>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-5xl md:text-7xl lg:text-8xl mb-10 tracking-wide font-light"
        >
          EMPTY CORP
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <a 
            href="#catalogo" 
            className="border border-white px-8 py-3 md:px-10 md:py-4 text-xs md:text-sm tracking-[0.2em] uppercase hover:bg-white hover:text-black transition-all duration-300 backdrop-blur-sm bg-white/5"
          >
            Descubrir Colección
          </a>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;