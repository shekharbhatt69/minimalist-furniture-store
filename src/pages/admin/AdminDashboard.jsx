import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { products as initialProducts } from '../../data/mockData';
import { DollarSign, Package, Plus, Edit, Trash2, X, Search, Save, Check } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const AdminDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  // State
  const [products, setProducts] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({
    name: '', category: 'Living Room', price: '', stock: '', image: '', description: ''
  });

  // Load products from LocalStorage or Initial
  useEffect(() => {
    const stored = localStorage.getItem('courts_products');
    if (stored) {
      setProducts(JSON.parse(stored));
    } else {
      setProducts(initialProducts);
      localStorage.setItem('courts_products', JSON.stringify(initialProducts));
    }
  }, []);

  // Update LocalStorage whenever products change
  const updateProducts = (newProducts) => {
    setProducts(newProducts);
    localStorage.setItem('courts_products', JSON.stringify(newProducts));
  };

  // CRUD Handlers
  const handleAddNew = () => {
    setEditingProduct(null);
    setFormData({ name: '', category: 'Living Room', price: '', stock: '', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800', description: '' });
    setShowModal(true);
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setFormData({ ...product });
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      const filtered = products.filter(p => p.id !== id);
      updateProducts(filtered);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingProduct) {
      // Update existing
      const updated = products.map(p => p.id === editingProduct.id ? { ...formData, id: p.id } : p);
      updateProducts(updated);
    } else {
      // Add new
      const newProduct = {
        ...formData,
        id: Date.now(), // Simple ID generation
        price: Number(formData.price),
        stock: Number(formData.stock),
        rating: 0
      };
      updateProducts([newProduct, ...products]);
    }
    setShowModal(false);
  };

  // Simple Chart Data
  const data = [
    { name: 'Jan', sales: 4000 },
    { name: 'Feb', sales: 3000 },
    { name: 'Mar', sales: 2000 },
    { name: 'Apr', sales: 2780 },
    { name: 'May', sales: 1890 },
    { name: 'Jun', sales: 2390 },
  ];

  if (!user || user.role !== 'admin') {
    return <div className="p-10 text-center">Access Denied</div>;
  }

  return (
    <div className="bg-[var(--color-background)] min-h-screen pb-20">
      {/* Top Bar */}
      <div className="bg-[#1a1a1a] text-white py-8">
        <div className="container-custom flex justify-between items-center">
          <h1 className="text-2xl font-display font-medium">Admin Portal</h1>
          <div className="text-sm text-white/60">Logged in as {user.name}</div>
        </div>
      </div>

      <div className="container-custom py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {/* Stats Cards */}
          {[
            { label: 'Total Sales', value: 'NPR 1.2M', icon: DollarSign },
            { label: 'Active Orders', value: '24', icon: Package },
            { label: 'Products', value: products.length, icon: Package },
            { label: 'Customers', value: '1,204', icon: Check }
          ].map((stat, i) => (
            <div key={i} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">{stat.label}</p>
                <h3 className="text-2xl font-bold text-[var(--color-primary)]">{stat.value}</h3>
              </div>
              <div className="w-10 h-10 bg-[var(--color-surface-hover)] rounded-full flex items-center justify-center text-[var(--color-primary)]">
                <stat.icon size={20} />
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Chart */}
          <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
            <h3 className="font-bold mb-6">Revenue Analysis</h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                  <Bar dataKey="sales" fill="var(--color-secondary)" radius={[4, 4, 0, 0]} barSize={40} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Quick Actions / Recent */}
          <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold">Recent Products</h3>
              <button className="text-xs font-bold text-[var(--color-secondary)] uppercase">View All</button>
            </div>
            <div className="space-y-4">
              {products.slice(0, 5).map(p => (
                <div key={p.id} className="flex items-center gap-3 pb-3 border-b border-gray-50 last:border-0 last:pb-0">
                  <img src={p.image} className="w-10 h-10 rounded-md object-cover bg-gray-100" />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-medium truncate">{p.name}</h4>
                    <p className="text-xs text-gray-500">NPR {p.price}</p>
                  </div>
                </div>
              ))}
            </div>
            <button
              onClick={handleAddNew}
              className="w-full btn-primary mt-6 text-sm py-2"
            >
              <Plus size={16} className="mr-2" /> Add New Product
            </button>
          </div>
        </div>

        {/* Products Table */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
            <h3 className="font-bold">Product Inventory</h3>
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input type="text" placeholder="Search..." className="pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:border-[var(--color-secondary)] outline-none" />
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-gray-50 text-gray-500 font-medium border-b border-gray-100">
                <tr>
                  <th className="px-6 py-4">Product Name</th>
                  <th className="px-6 py-4">Category</th>
                  <th className="px-6 py-4">Price</th>
                  <th className="px-6 py-4">Stock</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {products.map((product) => (
                  <tr key={product.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-4 font-medium text-gray-900">{product.name}</td>
                    <td className="px-6 py-4 text-gray-500">{product.category}</td>
                    <td className="px-6 py-4 text-gray-900">NPR {product.price}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${product.stock > 5 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                        {product.stock} in stock
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button onClick={() => handleEdit(product)} className="p-1 hover:bg-gray-100 rounded text-blue-600"><Edit size={16} /></button>
                        <button onClick={() => handleDelete(product.id)} className="p-1 hover:bg-gray-100 rounded text-red-600"><Trash2 size={16} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Product Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowModal(false)}></div>
          <div className="bg-white rounded-2xl w-full max-w-lg relative z-10 animate-slide-up max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
              <h3 className="text-xl font-bold">{editingProduct ? 'Edit Product' : 'Add New Product'}</h3>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600"><X size={24} /></button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Product Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg outline-none focus:border-[var(--color-secondary)]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Price (NPR)</label>
                  <input
                    type="number"
                    required
                    value={formData.price}
                    onChange={e => setFormData({ ...formData, price: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg outline-none focus:border-[var(--color-secondary)]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Stock</label>
                  <input
                    type="number"
                    required
                    value={formData.stock}
                    onChange={e => setFormData({ ...formData, stock: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg outline-none focus:border-[var(--color-secondary)]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                <select
                  value={formData.category}
                  onChange={e => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg outline-none focus:border-[var(--color-secondary)] bg-white"
                >
                  {['Living Room', 'Dining', 'Bedroom', 'Office', 'Outdoor'].map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  rows="3"
                  value={formData.description}
                  onChange={e => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg outline-none focus:border-[var(--color-secondary)]"
                ></textarea>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
                <input
                  type="url"
                  value={formData.image}
                  onChange={e => setFormData({ ...formData, image: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg outline-none focus:border-[var(--color-secondary)]"
                />
              </div>

              <div className="pt-4 flex gap-4">
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 btn-outline py-2.5">Cancel</button>
                <button type="submit" className="flex-1 btn-primary py-2.5">
                  <Save size={18} className="mr-2" /> Save Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;