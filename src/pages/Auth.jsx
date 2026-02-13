import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';

const Auth = () => {
  const location = useLocation();
  // Verificamos si en la URL dice ?mode=register
  const isRegisteringInitial = new URLSearchParams(location.search).get('mode') === 'register';
  
  // Estado que controla si estamos viendo Login o Registro
  const [isLogin, setIsLogin] = useState(!isRegisteringInitial);

  // Efecto para actualizar el estado si la URL cambia estando en la misma página
  useEffect(() => {
    const isReg = new URLSearchParams(location.search).get('mode') === 'register';
    setIsLogin(!isReg);
  }, [location]);

  const toggleMode = () => {
    setIsLogin(!isLogin);
  };

  // Clases CSS reutilizables para los inputs flotantes corregidos
  const inputStyles = "w-full border-b border-gray-300 py-3 text-sm focus:outline-none focus:border-black transition-colors bg-transparent peer";
  const labelStyles = "absolute left-0 top-3 text-gray-400 text-sm transition-all pointer-events-none peer-focus:-top-4 peer-focus:text-xs peer-focus:text-black peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:text-black";

  return (
    <div className="w-full min-h-screen bg-gray-50 pt-[120px] pb-24 flex items-center justify-center">
      <div className="max-w-5xl w-full mx-auto px-6 md:px-12">
        
        {/* CONTENEDOR PRINCIPAL DE LA CARD */}
        <div className={`flex flex-col shadow-2xl overflow-hidden bg-white min-h-[550px] transition-all duration-700 ease-in-out lg:flex-row ${!isLogin ? 'lg:flex-row-reverse' : ''}`}>
          
          {/* --- PANEL DE IMAGEN (Mitad) --- */}
          <div className="relative w-full lg:w-1/2 bg-black h-64 lg:h-auto overflow-hidden group">
            <AnimatePresence mode="wait">
              <motion.div
                key={isLogin ? "login-img" : "register-img"}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0"
              >
                <img 
                  // Usamos fotos diferentes para login y registro para darle dinamismo
                  src={isLogin ? "/formularioImagen.webp" : "/neceser2.webp"} 
                  alt="Empty Corp Experience" 
                  className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-black/40" />
                
                {/* Texto sobre la imagen */}
                <div className="absolute inset-0 flex flex-col justify-center items-center text-center p-12 text-white z-10">
                  <h3 className="text-2xl font-light uppercase tracking-widest mb-4">
                    {isLogin ? "Bienvenido de nuevo" : "Únete a Empty Corp"}
                  </h3>
                  <p className="text-sm text-gray-200 leading-relaxed font-light max-w-xs">
                    {isLogin 
                      ? "Inicia sesión para acceder a tus favoritos, historial de pedidos y beneficios exclusivos."
                      : "Crea una cuenta para disfrutar de una experiencia de compra más rápida y gestionar tu wishlist."}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* --- PANEL DEL FORMULARIO (Mitad) --- */}
          <div className="w-full lg:w-1/2 p-8 md:p-16 flex flex-col justify-center bg-white relative">
            <AnimatePresence mode="wait">
              
              {isLogin ? (
                // --- FORMULARIO DE LOGIN ---
                <motion.div
                  key="login-form"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.4 }}
                  className="w-full max-w-sm mx-auto"
                >
                  <h2 className="text-2xl font-light uppercase tracking-widest text-black mb-8 text-center">
                    Iniciar Sesión
                  </h2>
                  <form className="space-y-8">
                    <div className="relative group">
                      <input type="email" required className={inputStyles} placeholder=" " />
                      <label className={labelStyles}>Correo Electrónico</label>
                    </div>
                    <div className="relative group">
                      <input type="password" required className={inputStyles} placeholder=" " />
                      <label className={labelStyles}>Contraseña</label>
                    </div>
                    <div className="text-right mt-2">
                      <a href="#" className="text-[10px] text-gray-500 uppercase tracking-widest hover:text-black underline underline-offset-4">¿Olvidaste tu contraseña?</a>
                    </div>
                    <button type="submit" className="w-full bg-black text-white py-4 text-xs font-bold uppercase tracking-[0.2em] hover:bg-gray-800 transition-colors mt-6">
                      Ingresar
                    </button>
                  </form>
                  <div className="mt-8 text-center">
                    <p className="text-xs text-gray-500">¿No tienes cuenta?</p>
                    <button onClick={toggleMode} className="text-xs font-bold uppercase tracking-widest text-black underline underline-offset-4 mt-2 hover:opacity-70 transition-opacity">
                      Regístrate aquí
                    </button>
                  </div>
                </motion.div>

              ) : (
                // --- FORMULARIO DE REGISTRO ---
                <motion.div
                  key="register-form"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4 }}
                  className="w-full max-w-sm mx-auto"
                >
                  <h2 className="text-2xl font-light uppercase tracking-widest text-black mb-8 text-center">
                    Crear Cuenta
                  </h2>
                  <form className="space-y-8">
                    <div className="relative group">
                      <input type="text" required className={inputStyles} placeholder=" " />
                      <label className={labelStyles}>Nombre Completo</label>
                    </div>
                    <div className="relative group">
                      <input type="email" required className={inputStyles} placeholder=" " />
                      <label className={labelStyles}>Correo Electrónico</label>
                    </div>
                    <div className="relative group">
                      <input type="password" required className={inputStyles} placeholder=" " />
                      <label className={labelStyles}>Contraseña</label>
                    </div>
                    <button type="submit" className="w-full bg-black text-white py-4 text-xs font-bold uppercase tracking-[0.2em] hover:bg-gray-800 transition-colors mt-8">
                      Registrarse
                    </button>
                  </form>
                  <div className="mt-8 text-center">
                    <p className="text-xs text-gray-500">¿Ya tienes una cuenta?</p>
                    <button onClick={toggleMode} className="text-xs font-bold uppercase tracking-widest text-black underline underline-offset-4 mt-2 hover:opacity-70 transition-opacity">
                      Inicia sesión aquí
                    </button>
                  </div>
                </motion.div>
              )}

            </AnimatePresence>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Auth;