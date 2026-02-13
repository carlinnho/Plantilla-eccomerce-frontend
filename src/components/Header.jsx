import { useState, useEffect } from "react";
import { Menu, Search, Heart, User, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "react-router-dom";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // NUEVO: Estado para el dropdown de usuario
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  const location = useLocation();
  const isHome = location.pathname === "/";

  const menuItems = [
    { name: "Colección 2026", path: "/catalogo" },
    { name: "Próximos Ingresos", path: "/catalogo" },
    { name: "Mis Favoritos", path: "/mis-favoritos" },
    { name: "Preguntas Frecuentes", path: "/preguntas-frecuentes" },
    { name: "Calificanos", path: "/calificar" },
    { name: "Sobre Nosotros", path: "/sobre-nosotros" },
  ];

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const headerClass = isHome
    ? `fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-in-out font-sans ${
        isScrolled
          ? "bg-white text-black py-8 shadow-md"
          : "bg-transparent text-white py-8"
      }`
    : "sticky top-0 left-0 w-full z-50 bg-white text-black py-8 shadow-sm font-sans";

  return (
    <>
      <header className={headerClass}>
        <div className="flex justify-between items-center px-8 md:px-12 relative">
          {/* IZQUIERDA */}
          <div className="flex items-center gap-6">
            <button
              onClick={() => setIsMenuOpen(true)}
              className="flex items-center gap-2 hover:opacity-60 transition-opacity"
            >
              <Menu size={20} strokeWidth={1.5} />
              <span className="hidden md:block text-xs tracking-widest uppercase">
                Menú
              </span>
            </button>
            <button className="flex items-center gap-2 hover:opacity-60 transition-opacity">
              <Search size={20} strokeWidth={1.5} />
              <span className="hidden md:block text-xs tracking-widest uppercase">
                Buscar
              </span>
            </button>
          </div>

          {/* CENTRO: LOGO */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-64 flex justify-center items-center h-full">
            <Link to="/">
              {isHome ? (
                <>
                  <img
                    src="/logo_blanco.webp"
                    alt="Logo"
                    className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transition-opacity duration-500 h-12 object-contain ${isScrolled ? "opacity-0" : "opacity-100"}`}
                  />
                  <img
                    src="/logo_negro.webp"
                    alt="Logo"
                    className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transition-opacity duration-500 h-12 object-contain ${isScrolled ? "opacity-100" : "opacity-0"}`}
                  />
                </>
              ) : (
                <img
                  src="/logo_negro.webp"
                  alt="Logo"
                  className="h-12 object-contain"
                />
              )}
            </Link>
          </div>

          {/* DERECHA */}
          <div className="flex items-center gap-6 relative">
            <a
              href="https://wa.me/51946409031"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:block text-xs tracking-widest uppercase hover:underline font-medium"
            >
              Llámanos
            </a>

            <Link to="/mis-favoritos">
              <Heart
                size={20}
                strokeWidth={1.5}
                className="cursor-pointer hover:opacity-60 transition-opacity"
              />
            </Link>

            {/* NUEVO: Dropdown de Usuario */}
            <div
              className="relative"
              onMouseEnter={() => setIsUserMenuOpen(true)}
              onMouseLeave={() => setIsUserMenuOpen(false)}
            >
              <User
                size={20}
                strokeWidth={1.5}
                className="cursor-pointer hover:opacity-60 transition-opacity"
              />

              <AnimatePresence>
                {isUserMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 top-full mt-4 w-48 bg-white border border-gray-100 shadow-xl py-2 z-50 text-black"
                  >
                    <Link
                      to="/auth"
                      className="block px-6 py-3 text-xs uppercase tracking-widest hover:bg-gray-50 transition-colors"
                    >
                      Iniciar Sesión
                    </Link>
                    <Link
                      to="/auth?mode=register"
                      className="block px-6 py-3 text-xs uppercase tracking-widest hover:bg-gray-50 transition-colors"
                    >
                      Registrarse
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </header>

      {/* --- MENÚ LATERAL (DRAWER) --- (Igual que antes) */}
      <AnimatePresence>
        {isMenuOpen && (
          // ... (Tu código actual del Drawer no cambia)
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 bg-black/40 z-[60] backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.4, ease: "easeOut" }}
              className="fixed top-0 left-0 w-full sm:w-[450px] h-full bg-white z-[70] p-10 text-black flex flex-col shadow-2xl"
            >
              <button
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center gap-3 mb-12 text-xs font-bold tracking-widest hover:opacity-60"
              >
                <X size={24} strokeWidth={1} /> CERRAR
              </button>
              <nav className="flex flex-col gap-5 text-xl text-gray-800">
                {menuItems.map((item) => (
                  <Link
                    key={item.name}
                    to={item.path}
                    onClick={() => setIsMenuOpen(false)}
                    className="hover:translate-x-2 transition-transform duration-300"
                  >
                    {item.name}
                  </Link>
                ))}
              </nav>
              <div className="mt-auto pt-8 border-t border-gray-100">
                <p className="text-xs text-gray-400 mb-2 uppercase tracking-wide">
                  Servicio al Cliente
                </p>
                <a
                  href="https://wa.me/51946409031"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-bold hover:text-green-700 transition-colors"
                >
                  +51 946 409 031
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
