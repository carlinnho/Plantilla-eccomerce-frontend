import { useEffect, useState } from "react";

const Footer = () => {
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="py-20 bg-white text-black border-t border-gray-100 font-sans">
      <div className="container mx-auto px-8 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-20">
            {/* --- COLUMNA IZQUIERDA: CONTACTO --- */}
            <div>

              <h3 className="text-4xl md:text-5xl font-light text-black mb-12 leading-tight">
                Elegancia minimalista para <br />
                <span className="font-medium">tu vida en movimiento.</span>
              </h3>

              <div className="space-y-10">
                {/* Email */}
                <div>
                  <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-gray-400 mb-2">
                    EMAIL
                  </h4>
                  <a
                    href="mailto:contacto@tunegocio.com"
                    className="text-xl md:text-2xl hover:text-gray-500 transition-colors duration-300"
                  >
                    contacto@tunegocio.com
                  </a>
                </div>

                {/* Teléfono / WhatsApp */}
                <div>
                  <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-gray-400 mb-2">
                    WHATSAPP PEDIDOS
                  </h4>
                  <a
                    href="https://wa.me/51946409031"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xl md:text-2xl hover:text-green-600 transition-colors duration-300"
                  >
                    +51 946 409 031
                  </a>
                </div>

                {/* Ubicación (Sin dirección exacta por ser virtual) */}
                <div>
                  <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-gray-400 mb-2">
                    UBICACIÓN
                  </h4>
                  <address className="text-xl md:text-2xl not-italic text-black">
                    Lima, Perú
                    <br />
                    <span className="text-base text-gray-500 mt-1 block">
                      Envíos a todo el país
                    </span>
                  </address>
                </div>
              </div>
            </div>

            {/* --- COLUMNA DERECHA: SOCIAL Y MENSAJE --- */}
            <div className="flex flex-col justify-between space-y-12">
              {/* Redes Sociales */}
              <div>
                <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-gray-400 mb-8">
                  SÍGUENOS
                </h4>
                <div className="space-y-4">
                  <a
                    href="https://www.instagram.com/empt_ycorp/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-xl md:text-2xl hover:translate-x-2 transition-transform duration-300"
                  >
                    Instagram
                  </a>
                  <a
                    href="https://wa.me/51946409031"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-xl md:text-2xl hover:translate-x-2 transition-transform duration-300"
                  >
                    WhatsApp
                  </a>
                  <a
                    href="https://www.tiktok.com/@empt_ycorp0"
                    className="block text-xl md:text-2xl hover:translate-x-2 transition-transform duration-300"
                  >
                    TikTok
                  </a>
                </div>
              </div>

              {/* Mensaje de Marca y Copyright */}
              <div className="pt-12 border-t border-gray-200 mt-auto">
                <p className="text-gray-500 text-lg leading-relaxed mb-8">
                  Nos dedicamos a curar una colección exclusiva de neceseres y
                  accesorios. Cada pieza es seleccionada pensando en la
                  funcionalidad moderna y la elegancia atemporal. Stock limitado
                  por temporadas.
                </p>
                <p className="text-xs text-gray-400 uppercase tracking-widest font-bold">
                  © {year} Empty. Todos los derechos reservados.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
