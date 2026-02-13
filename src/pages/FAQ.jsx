import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Instagram, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";

// --- DATOS DE LAS PREGUNTAS FRECUENTES ---
const faqs = [
  {
    category: "Proceso de Compra",
    question: "¿Cómo realizo una compra en Empty Corp?",
    answer:
      "Para brindarte una atención exclusiva y personalizada, todo nuestro proceso de compra se realiza a través de nuestro canal de WhatsApp. Al hacer clic en 'Comprar con un Asesor' en cualquiera de nuestros productos, serás redirigido a nuestro chat oficial donde te guiaremos paso a paso para concretar tu pedido, confirmar stock y coordinar el envío.",
  },
  {
    category: "Envíos y Entregas",
    question: "¿Cuánto tarda el envío y qué agencia utilizan?",
    answer:
      "Para envíos a provincias de todo el Perú, trabajamos con la agencia Shalom con un tiempo de entrega estimado de 2 a 3 días hábiles tras la confirmación de tu pago. Para entregas dentro de los distritos de Lima Metropolitana, el plazo es de 1 a 2 días hábiles. Siempre te proporcionaremos tu información de seguimiento, pero si necesitas más detalles o consultar coberturas específicas, consúltanos directamente a través de nuestro WhatsApp.",
  },
  {
    category: "Cambios y Devoluciones",
    question: "¿Cuál es el proceso de reclamos o devoluciones?",
    answer:
      "En Empty Corp garantizamos la calidad de cada pieza. Si tu producto presenta alguna falla de fábrica o no es lo que esperabas, tienes un plazo de 7 días calendario desde la recepción para solicitar un cambio o devolución. El artículo debe estar sin uso, en perfectas condiciones y con sus etiquetas y empaque original. Para iniciar el proceso, contáctanos a nuestro WhatsApp oficial enviando tu número de pedido y fotografías del producto.",
  },
  {
    category: "Pagos",
    question: "¿Qué métodos de pago aceptan?",
    answer:
      "Aceptamos múltiples formas de pago para tu comodidad: transferencias bancarias directas, pagos mediante billeteras digitales (Yape y Plin) y pagos con tarjeta de crédito o débito a través de un enlace de pago seguro que nuestro asesor te generará durante la compra por WhatsApp.",
  },
];

// --- COMPONENTE ACORDEÓN PARA FAQ ---
const FAQAccordion = ({ faq, isOpen, onToggle }) => {
  return (
    <div className="border-b border-gray-200">
      <button
        onClick={onToggle}
        className="w-full py-6 flex justify-between items-center text-left group"
      >
        <span className="text-sm md:text-base font-medium tracking-wide text-black group-hover:text-gray-500 transition-colors pr-8">
          {faq.question}
        </span>
        <ChevronDown
          size={20}
          className={`text-gray-400 transition-transform duration-300 flex-shrink-0 ${isOpen ? "rotate-180 text-black" : ""}`}
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="pb-8 text-sm md:text-base text-gray-500 font-light leading-relaxed">
              {faq.answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// --- ICONO PERSONALIZADO TIKTOK ---
// Lucide no tiene un icono oficial de TikTok, así que usamos un SVG limpio
const TikTokIcon = ({ size = 24, className = "" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

// --- PÁGINA PRINCIPAL: FAQ ---
const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0); // El primero abierto por defecto

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const whatsappNumber = "+51946409031"; // Tu número de WhatsApp oficial
  const whatsappLink = `https://wa.me/${whatsappNumber.replace("+", "")}?text=Hola,%20tengo%20una%20consulta%20sobre%20Empty%20Corp.`;

  return (
    <div className="w-full min-h-screen bg-white pt-[120px] pb-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 flex flex-col md:flex-row gap-16 md:gap-24">
        {/* LADO IZQUIERDO: TÍTULO Y CONTACTO */}
        <div className="w-full md:w-1/3 flex flex-col">
          <h1 className="text-3xl md:text-5xl font-light uppercase tracking-widest text-black mb-6">
            Preguntas Frecuentes
          </h1>
          <p className="text-sm text-gray-500 font-light leading-relaxed mb-12">
            Encuentra respuestas rápidas sobre nuestro proceso de compra, envíos
            y políticas de devolución. Si necesitas asistencia adicional,
            nuestro equipo está listo para ayudarte.
          </p>

          {/* Bloque de Contacto Directo */}
          <div className="bg-gray-50 p-8 border border-gray-100 mb-12">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">
              Atención al Cliente
            </h3>
            <p className="text-sm font-medium text-black mb-1">
              WhatsApp Oficial
            </p>
            <p className="text-sm text-gray-500 mb-6 font-light">
              {whatsappNumber}
            </p>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block border border-black text-black px-6 py-3 text-xs font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-colors"
            >
              Iniciar Chat
            </a>
          </div>

          {/* Redes Sociales */}
          <div>
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-6">
              Síguenos
            </h3>
            <div className="flex gap-6">
              <a
                href="https://www.instagram.com/empt_ycorp/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-black hover:text-gray-400 transition-colors"
              >
                <Instagram size={24} strokeWidth={1.5} />
              </a>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-black hover:text-gray-400 transition-colors"
              >
                <MessageCircle size={24} strokeWidth={1.5} />
              </a>
              <a
                href="https://www.tiktok.com/@empt_ycorp0"
                target="_blank"
                rel="noopener noreferrer"
                className="text-black hover:text-gray-400 transition-colors"
              >
                <TikTokIcon size={24} />
              </a>
            </div>
          </div>
        </div>

        {/* LADO DERECHO: ACORDEONES */}
        <div className="w-full md:w-2/3">
          {/* Opcional: Separador visual en móvil */}
          <div className="md:hidden w-full h-px bg-black mb-12"></div>

          <div className="flex flex-col border-t border-gray-200">
            {faqs.map((faq, index) => (
              <FAQAccordion
                key={index}
                faq={faq}
                isOpen={openIndex === index}
                onToggle={() => toggleAccordion(index)}
              />
            ))}
          </div>

          <div className="mt-16 text-center md:text-left">
            <p className="text-xs text-gray-400 uppercase tracking-widest">
              ¿No encontraste lo que buscabas? <br className="md:hidden" />
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-black font-bold underline ml-1 hover:text-gray-600 transition-colors"
              >
                Escríbenos
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
