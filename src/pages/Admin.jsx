import { useState } from 'react';
import { 
  LayoutDashboard, ShoppingBag, MessageSquare, ImageIcon, 
  Check, X, Edit, Plus, Trash2, Users, DollarSign, MousePointerClick, Heart // <-- ¡Aquí añadimos Heart!
} from 'lucide-react';

// --- MOCK DATA PARA EL ADMIN ---
const KpiData = {
  users: 124,
  totalComments: 45,
  monthlyRevenue: "S/ 12,450.00",
  avgRating: 4.8
};

const topProducts = [
  { id: "M81423", name: "Neceser Black Hex", favorites: 156, clicks: 342 },
  { id: "N92011", name: "Bolso Dandy XL", favorites: 98, clicks: 210 },
  { id: "C44329", name: "Estuche Minimal", favorites: 74, clicks: 150 },
];

const mockReviews = [
  { id: 1, user: "Carlos Pure", product: "Neceser Black Hex", rating: 5, comment: "Excelente calidad, muy recomendado.", status: "pending", date: "12/02/2026" },
  { id: 2, user: "Ana Gómez", product: "Bolso Dandy XL", rating: 4, comment: "Buen tamaño, pero el envío demoró un día más.", status: "approved", date: "10/02/2026" },
  { id: 3, user: "Luis Pérez", product: "Estuche Minimal", rating: 2, comment: "Vino con un pequeño raspón.", status: "rejected", date: "08/02/2026" },
];

const mockProducts = [
  { id: "M81423", name: "Neceser Black Hex", price: 189, stock: 5, category: "Colección 2026" },
  { id: "N92011", name: "Bolso Dandy XL", price: 249, stock: 2, category: "Primavera" },
];

const mockCategories = ["Colección 2026", "Colección 2025", "Primavera", "Verano", "Otoño"];

const Admin = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  // --- VISTAS DEL PANEL ---

  // 1. DASHBOARD PRINCIPAL
  const renderDashboard = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Dashboard Principal</h2>
      
      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-lg"><Users size={24} /></div>
          <div><p className="text-sm text-gray-500">Usuarios Registrados</p><p className="text-2xl font-bold">{KpiData.users}</p></div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="p-3 bg-green-50 text-green-600 rounded-lg"><DollarSign size={24} /></div>
          <div><p className="text-sm text-gray-500">Ingreso Mensual Aprox.</p><p className="text-2xl font-bold">{KpiData.monthlyRevenue}</p></div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="p-3 bg-purple-50 text-purple-600 rounded-lg"><MessageSquare size={24} /></div>
          <div><p className="text-sm text-gray-500">Comentarios Totales</p><p className="text-2xl font-bold">{KpiData.totalComments}</p></div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="p-3 bg-yellow-50 text-yellow-600 rounded-lg"><MousePointerClick size={24} /></div>
          <div><p className="text-sm text-gray-500">Interacciones Asesor</p><p className="text-2xl font-bold">702</p></div>
        </div>
      </div>

      {/* Tablas de Popularidad */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-800 mb-4">Productos Más Populares (Favoritos)</h3>
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b text-gray-500"><th className="pb-2">Producto</th><th className="pb-2 text-right">Favoritos</th></tr>
            </thead>
            <tbody>
              {topProducts.map(p => (
                <tr key={p.id} className="border-b last:border-0"><td className="py-3">{p.name}</td><td className="py-3 text-right font-bold text-red-500">{p.favorites} <Heart size={14} className="inline ml-1 fill-current"/></td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-800 mb-4">Más Solicitados (Clics en Asesor)</h3>
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b text-gray-500"><th className="pb-2">Producto</th><th className="pb-2 text-right">Consultas WhatsApp</th></tr>
            </thead>
            <tbody>
              {topProducts.sort((a,b) => b.clicks - a.clicks).map(p => (
                <tr key={p.id} className="border-b last:border-0"><td className="py-3">{p.name}</td><td className="py-3 text-right font-bold text-green-600">{p.clicks}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  // 2. GESTIÓN DE RESEÑAS
  const renderReviews = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Moderación de Reseñas</h2>
        <div className="bg-white px-4 py-2 rounded-lg shadow-sm border border-gray-100 flex gap-2 font-bold text-gray-700">
          Promedio Global: <span className="text-yellow-500">{KpiData.avgRating} / 5</span>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr><th className="p-4">Fecha</th><th className="p-4">Usuario</th><th className="p-4">Producto</th><th className="p-4">Calificación</th><th className="p-4 w-1/3">Comentario</th><th className="p-4 text-center">Acciones</th></tr>
          </thead>
          <tbody>
            {mockReviews.map(r => (
              <tr key={r.id} className="border-t">
                <td className="p-4">{r.date}</td>
                <td className="p-4 font-medium">{r.user}</td>
                <td className="p-4 text-gray-500">{r.product}</td>
                <td className="p-4 font-bold text-yellow-500">{r.rating} ★</td>
                <td className="p-4 italic text-gray-600">"{r.comment}"</td>
                <td className="p-4">
                  {r.status === 'pending' ? (
                    <div className="flex justify-center gap-2">
                      <button className="p-2 bg-green-100 text-green-600 hover:bg-green-200 rounded-md" title="Aceptar"><Check size={16} /></button>
                      <button className="p-2 bg-red-100 text-red-600 hover:bg-red-200 rounded-md" title="Rechazar"><X size={16} /></button>
                    </div>
                  ) : (
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${r.status === 'approved' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {r.status === 'approved' ? 'Publicado' : 'Rechazado'}
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  // 3. GESTIÓN DE PRODUCTOS
  const renderProducts = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Inventario de Productos</h2>
        <button className="bg-black text-white px-4 py-2 rounded-md flex items-center gap-2 hover:bg-gray-800">
          <Plus size={16} /> Añadir Producto
        </button>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 mb-8">
        <h3 className="font-bold text-gray-800 mb-4 border-b pb-2">Añadir / Editar Producto</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div><label className="block text-xs font-bold mb-1">Código (SKU)</label><input type="text" className="w-full border rounded p-2 text-sm" placeholder="Ej: M81423" /></div>
          <div><label className="block text-xs font-bold mb-1">Nombre</label><input type="text" className="w-full border rounded p-2 text-sm" placeholder="Título del producto" /></div>
          <div><label className="block text-xs font-bold mb-1">Precio (S/)</label><input type="number" className="w-full border rounded p-2 text-sm" placeholder="0.00" /></div>
          <div><label className="block text-xs font-bold mb-1">Stock</label><input type="number" className="w-full border rounded p-2 text-sm" placeholder="Cantidad" /></div>
          <div><label className="block text-xs font-bold mb-1">Categoría</label>
            <select className="w-full border rounded p-2 text-sm">
              {mockCategories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div><label className="block text-xs font-bold mb-1">Material</label><input type="text" className="w-full border rounded p-2 text-sm" placeholder="Ej: Cuero Vegano" /></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div><label className="block text-xs font-bold mb-1">Lugar de Fabricación</label><input type="text" className="w-full border rounded p-2 text-sm" /></div>
          <div><label className="block text-xs font-bold mb-1">Envíos y Devoluciones</label><input type="text" className="w-full border rounded p-2 text-sm" /></div>
        </div>
        <div className="mb-4">
          <label className="block text-xs font-bold mb-1">Descripción</label>
          <textarea className="w-full border rounded p-2 text-sm" rows="3"></textarea>
        </div>
        <div className="mb-4">
          <label className="block text-xs font-bold mb-1">URLs de Imágenes (Máx 4, separadas por coma)</label>
          <input type="text" className="w-full border rounded p-2 text-sm" placeholder="/img1.webp, /img2.webp..." />
        </div>
        <button className="bg-green-600 text-white px-6 py-2 rounded-md font-bold hover:bg-green-700">Guardar Producto</button>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr><th className="p-4">SKU</th><th className="p-4">Nombre</th><th className="p-4">Categoría</th><th className="p-4">Precio</th><th className="p-4">Stock</th><th className="p-4 text-center">Acciones</th></tr>
          </thead>
          <tbody>
            {mockProducts.map(p => (
              <tr key={p.id} className="border-t">
                <td className="p-4 font-mono">{p.id}</td>
                <td className="p-4 font-bold">{p.name}</td>
                <td className="p-4 text-gray-500">{p.category}</td>
                <td className="p-4">S/ {p.price}</td>
                <td className="p-4">
                  <input type="number" defaultValue={p.stock} className="w-16 border rounded p-1 text-center font-bold text-blue-600" />
                </td>
                <td className="p-4 flex justify-center gap-2">
                  <button className="p-2 bg-gray-100 hover:bg-gray-200 rounded-md text-gray-600"><Edit size={16}/></button>
                  <button className="p-2 bg-red-100 hover:bg-red-200 rounded-md text-red-600"><Trash2 size={16}/></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  // 4. BANNERS Y CATEGORÍAS
  const renderBannersCats = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
        <h2 className="text-xl font-bold text-gray-800 mb-4 border-b pb-2">Banners del Home</h2>
        <div className="mb-4">
          <label className="block text-xs font-bold mb-1">Banner Principal (URL)</label>
          <input type="text" className="w-full border rounded p-2 text-sm mb-2" defaultValue="/banner.webp" />
          <p className="text-xs text-gray-500 mb-2">Previsualización:</p>
          <div className="w-full h-32 bg-gray-200 rounded overflow-hidden">
            <img src="/banner_catalogo.webp" alt="Preview" className="w-full h-full object-cover" />
          </div>
        </div>
        <button className="bg-black text-white px-4 py-2 rounded-md text-sm w-full">Actualizar Banners</button>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
        <h2 className="text-xl font-bold text-gray-800 mb-4 border-b pb-2">Gestión de Categorías</h2>
        <div className="flex gap-2 mb-6">
          <input type="text" className="flex-1 border rounded p-2 text-sm" placeholder="Nueva categoría..." />
          <button className="bg-black text-white px-4 py-2 rounded-md"><Plus size={18}/></button>
        </div>
        <ul className="space-y-2">
          {mockCategories.map(c => (
            <li key={c} className="flex justify-between items-center p-3 bg-gray-50 rounded border border-gray-100">
              <span className="font-medium text-gray-700">{c}</span>
              <div className="flex gap-2">
                <button className="text-gray-400 hover:text-black"><Edit size={16}/></button>
                <button className="text-gray-400 hover:text-red-500"><Trash2 size={16}/></button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );

  return (
    // Cambiamos h-screen a min-h-screen y ajustamos padding para que conviva con el Header de la web pública
    <div className="flex min-h-screen bg-gray-100 font-sans">
      
      {/* SIDEBAR */}
      <aside className="w-16 md:w-64 bg-gray-900 text-white flex flex-col md:flex">
        <div className="p-4 md:p-6 text-sm md:text-2xl font-extrabold tracking-widest border-b border-gray-800 truncate">
          <span className="hidden md:inline">EMPTY</span><span className="hidden md:inline text-gray-400 font-light">ADMIN</span>
          <span className="md:hidden">EA</span>
        </div>
        <nav className="flex-1 p-2 md:p-4 space-y-2">
          <button onClick={() => setActiveTab('dashboard')} className={`w-full flex items-center justify-center md:justify-start gap-3 p-3 rounded-lg transition-colors ${activeTab === 'dashboard' ? 'bg-gray-800 text-white' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}>
            <LayoutDashboard size={20} /> <span className="hidden md:block">Dashboard</span>
          </button>
          <button onClick={() => setActiveTab('products')} className={`w-full flex items-center justify-center md:justify-start gap-3 p-3 rounded-lg transition-colors ${activeTab === 'products' ? 'bg-gray-800 text-white' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}>
            <ShoppingBag size={20} /> <span className="hidden md:block">Productos</span>
          </button>
          <button onClick={() => setActiveTab('reviews')} className={`w-full flex items-center justify-center md:justify-start gap-3 p-3 rounded-lg transition-colors ${activeTab === 'reviews' ? 'bg-gray-800 text-white' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}>
            <MessageSquare size={20} /> <span className="hidden md:block">Reseñas</span>
          </button>
          <button onClick={() => setActiveTab('banners')} className={`w-full flex items-center justify-center md:justify-start gap-3 p-3 rounded-lg transition-colors ${activeTab === 'banners' ? 'bg-gray-800 text-white' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}>
            <ImageIcon size={20} /> <span className="hidden md:block">Banners & Cat.</span>
          </button>
        </nav>
      </aside>

      {/* CONTENT AREA */}
      <main className="flex-1 p-4 md:p-10 overflow-y-auto">
        {activeTab === 'dashboard' && renderDashboard()}
        {activeTab === 'reviews' && renderReviews()}
        {activeTab === 'products' && renderProducts()}
        {activeTab === 'banners' && renderBannersCats()}
      </main>

    </div>
  );
};

export default Admin;