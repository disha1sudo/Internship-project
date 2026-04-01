import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ChevronRight, ChevronDown, Save, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import { getProducts, saveProducts } from '../utils/storage';

export default function AddProduct() {
  const navigate = useNavigate();
  const { id } = useParams(); // Check if editing
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    sku: '',
    price: '',
    stock: '',
    description: '',
    image: 'https://images.unsplash.com/photo-1599643478518-17488fbbcd75?auto=format&fit=crop&q=80&w=200' // Default placeholder
  });

  useEffect(() => {
    if (id) {
      const products = getProducts();
      const productToEdit = products.find(p => p.id === parseInt(id));
      if (productToEdit) {
        setFormData(productToEdit);
      }
    }
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const products = getProducts();
    
    if (id) {
      // Edit Mode
      const updatedProducts = products.map(p => 
        p.id === parseInt(id) ? { ...formData, id: parseInt(id), price: parseFloat(formData.price), stock: parseInt(formData.stock) } : p
      );
      saveProducts(updatedProducts);
    } else {
      // Add Mode
      const newProduct = {
        ...formData,
        id: Date.now(),
        price: parseFloat(formData.price),
        stock: parseInt(formData.stock),
        lastUpdated: new Date().toISOString()
      };
      saveProducts([newProduct, ...products]);
    }
    
    navigate('/');
  };

  return (
    <div className="flex min-h-screen w-full flex-col bg-slate-50 dark:bg-slate-950 overflow-x-hidden relative">
      <Header />
      
      <main className="flex-grow flex flex-col items-center py-12 px-4 md:px-10 w-full max-w-[1440px] mx-auto relative z-10">
        
        {/* Breadcrumb & Page Title */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-3xl mb-10 flex flex-col gap-3"
        >
          <nav className="flex items-center text-xs font-black uppercase tracking-widest text-slate-400">
            <Link to="/" className="hover:text-indigo-600 transition-colors">Inventory</Link>
            <ChevronRight size={14} className="mx-2 opacity-50" />
            <span className="text-indigo-600">{id ? 'Edit Entry' : 'New Product'}</span>
          </nav>
          
          <h1 className="text-slate-950 dark:text-white text-4xl md:text-5xl font-black leading-tight tracking-tight mt-2">
            {id ? 'Update' : 'Create'} <span className="text-indigo-600">Product</span>
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-lg font-medium max-w-2xl">
            Populate the fields below to {id ? 'refine the' : 'catalogue a new'} item in your premium inventory collection.
          </p>
        </motion.div>

        {/* Main Form Card */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="w-full max-w-3xl glass rounded-[40px] overflow-hidden shadow-2xl"
        >
          <form onSubmit={handleSubmit} className="flex flex-col">
            <div className="p-8 md:p-12 flex flex-col gap-10">
              
              {/* Section 1: Product Information */}
              <div className="space-y-8">
                <div className="flex items-center gap-3 border-b border-slate-200/60 dark:border-slate-800/60 pb-4">
                   <div className="size-2 bg-indigo-600 rounded-full"></div>
                   <h3 className="text-xl font-black text-slate-950 dark:text-white">Product Architecture</h3>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Product Name */}
                  <div className="col-span-1 md:col-span-2 group">
                    <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-3 group-focus-within:text-indigo-600 transition-colors" htmlFor="name">
                      Official Designation
                    </label>
                    <input 
                      type="text" 
                      id="name" 
                      name="name" 
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g., Signature Leather Crossbody" 
                      className="w-full rounded-2xl border-2 border-slate-200/60 dark:border-slate-800/60 bg-white/50 dark:bg-slate-900/50 text-slate-900 dark:text-white h-14 px-6 focus:outline-none focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/10 placeholder-slate-300 dark:placeholder-slate-700 font-bold transition-all"
                    />
                  </div>

                  {/* Category */}
                  <div className="col-span-1 group">
                    <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-3 group-focus-within:text-indigo-600 transition-colors" htmlFor="category">
                      Classification
                    </label>
                    <div className="relative">
                      <select 
                        id="category" 
                        name="category" 
                        required
                        value={formData.category}
                        onChange={handleChange}
                        className="w-full appearance-none rounded-2xl border-2 border-slate-200/60 dark:border-slate-800/60 bg-white/50 dark:bg-slate-900/50 text-slate-900 dark:text-white h-14 px-6 pr-12 focus:outline-none focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/10 transition-all font-bold cursor-pointer"
                      >
                        <option value="" disabled>Select Category</option>
                        <option value="Accessories">Accessories</option>
                        <option value="Apparel">Apparel</option>
                        <option value="Footwear">Footwear</option>
                        <option value="Jewelry">Jewelry</option>
                        <option value="Watches">Watches</option>
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-400">
                        <ChevronDown size={20} />
                      </div>
                    </div>
                  </div>

                  {/* SKU */}
                  <div className="col-span-1 group">
                    <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-3 group-focus-within:text-indigo-600 transition-colors" htmlFor="sku">
                      Global SKU
                    </label>
                    <input 
                      type="text" 
                      id="sku" 
                      name="sku" 
                      required
                      value={formData.sku}
                      onChange={handleChange}
                      placeholder="KGA-PREMIUM-001" 
                      className="w-full rounded-2xl border-2 border-slate-200/60 dark:border-slate-800/60 bg-white/50 dark:bg-slate-900/50 text-slate-900 dark:text-white h-14 px-6 focus:outline-none focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/10 placeholder-slate-300 dark:placeholder-slate-700 font-bold transition-all"
                    />
                  </div>
                </div>
              </div>

              {/* Section 2: Inventory & Pricing */}
              <div className="space-y-8">
                 <div className="flex items-center gap-3 border-b border-slate-200/60 dark:border-slate-800/60 pb-4">
                   <div className="size-2 bg-indigo-600 rounded-full"></div>
                   <h3 className="text-xl font-black text-slate-950 dark:text-white">Commercial Metrics</h3>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Price */}
                  <div className="col-span-1 group">
                    <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-3 group-focus-within:text-indigo-600 transition-colors" htmlFor="price">
                      Market Value
                    </label>
                    <div className="relative">
                      <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-6">
                        <span className="text-indigo-600 font-black">$</span>
                      </div>
                      <input 
                        type="number" 
                        id="price" 
                        name="price" 
                        min="0" 
                        step="0.01" 
                        required
                        value={formData.price}
                        onChange={handleChange}
                        placeholder="0.00" 
                        className="w-full rounded-2xl border-2 border-slate-200/60 dark:border-slate-800/60 bg-white/50 dark:bg-slate-900/50 text-slate-900 dark:text-white h-14 pl-12 px-6 focus:outline-none focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/10 placeholder-slate-300 dark:placeholder-slate-700 font-black transition-all tabular-nums"
                      />
                    </div>
                  </div>

                  {/* Stock Quantity */}
                  <div className="col-span-1 group">
                    <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-3 group-focus-within:text-indigo-600 transition-colors" htmlFor="stock">
                      Available Quota
                    </label>
                    <input 
                      type="number" 
                      id="stock" 
                      name="stock" 
                      min="0" 
                      step="1" 
                      required
                      value={formData.stock}
                      onChange={handleChange}
                      placeholder="0" 
                      className="w-full rounded-2xl border-2 border-slate-200/60 dark:border-slate-800/60 bg-white/50 dark:bg-slate-900/50 text-slate-900 dark:text-white h-14 px-6 focus:outline-none focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/10 placeholder-slate-300 dark:placeholder-slate-700 font-black transition-all tabular-nums"
                    />
                  </div>

                  {/* Description */}
                  <div className="col-span-1 md:col-span-2 group">
                    <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-3 group-focus-within:text-indigo-600 transition-colors" htmlFor="description">
                      Catalogue Narrative
                    </label>
                    <textarea 
                      id="description" 
                      name="description" 
                      rows="4" 
                      value={formData.description}
                      onChange={handleChange}
                      placeholder="Craft a compelling story for this item..." 
                      className="w-full rounded-2xl border-2 border-slate-200/60 dark:border-slate-800/60 bg-white/50 dark:bg-slate-900/50 text-slate-900 dark:text-white p-6 focus:outline-none focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/10 placeholder-slate-300 dark:placeholder-slate-700 font-medium transition-all resize-none"
                    ></textarea>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="px-8 md:px-12 py-8 bg-white/50 dark:bg-slate-900/50 border-t border-slate-200/60 dark:border-slate-800/60 flex flex-col-reverse sm:flex-row justify-end gap-4">
              <Link 
                to="/"
                className="px-8 py-3.5 rounded-2xl border-2 border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 text-sm font-black uppercase tracking-widest hover:bg-slate-100 dark:hover:bg-slate-800 transition-all flex items-center justify-center active:scale-95"
              >
                Cancel
              </Link>
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit" 
                className="px-10 py-3.5 rounded-2xl bg-indigo-600 text-white text-sm font-black uppercase tracking-widest hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-600/20 flex items-center justify-center gap-2 group"
              >
                <Save size={20} className="group-hover:rotate-12 transition-transform" />
                <span>Finalize Entry</span>
              </motion.button>
            </div>
          </form>
        </motion.div>
      </main>

      {/* Dynamic Orbs background */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none -z-0 overflow-hidden">
        <div className="absolute top-[-10%] right-[-5%] size-[600px] bg-indigo-600/5 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] left-[-5%] size-[500px] bg-purple-600/5 rounded-full blur-[100px]"></div>
      </div>
    </div>
  );
}