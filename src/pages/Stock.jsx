import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search, Filter, AlertTriangle, AlertCircle, Check, X, Pencil, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from '../components/Header';
import { getProducts, saveProducts, getStockStatus } from '../utils/storage';

export default function Stock() {
  const [products, setProducts] = useState([]);
  const [filterMode, setFilterMode] = useState('all'); // 'all', 'alerts'
  const [searchTerm, setSearchTerm] = useState("");
  const [editId, setEditId] = useState(null);
  const [tempStock, setTempStock] = useState(0);

  useEffect(() => {
    setProducts(getProducts());
  }, []);

  // Filter Logic
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          product.sku.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (filterMode === 'alerts') {
      const status = getStockStatus(product.stock);
      return matchesSearch && (status === 'Low Stock' || status === 'Out of Stock');
    }
    return matchesSearch;
  });

  const lowStockCount = products.filter(p => getStockStatus(p.stock) === 'Low Stock').length;
  const outOfStockCount = products.filter(p => getStockStatus(p.stock) === 'Out of Stock').length;

  // Inline Edit Handlers
  const startEdit = (product) => {
    setEditId(product.id);
    setTempStock(product.stock);
  };

  const cancelEdit = () => {
    setEditId(null);
    setTempStock(0);
  };

  const saveEdit = (id) => {
    const updatedProducts = products.map(p => 
      p.id === id ? { ...p, stock: parseInt(tempStock) } : p
    );
    setProducts(updatedProducts);
    saveProducts(updatedProducts);
    setEditId(null);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="flex min-h-screen w-full flex-col bg-slate-50 dark:bg-slate-950 overflow-x-hidden relative">
      <Header />

      <main className="flex-1 flex justify-center py-10 px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="flex flex-col max-w-[1100px] w-full gap-8"
        >
          
          {/* Page Heading & Actions */}
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6">
            <motion.div variants={itemVariants} className="flex flex-col gap-2">
              <Link to="/" className="flex items-center gap-2 text-indigo-600 hover:text-indigo-700 font-bold text-xs group transition-colors mb-2 w-fit">
                <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
                <span>Back to Dashboard</span>
              </Link>
              <h1 className="text-4xl md:text-5xl font-black leading-tight tracking-tight text-slate-950 dark:text-white">
                Stock <span className="text-indigo-600">Management</span>
              </h1>
              <p className="text-slate-500 dark:text-slate-400 text-lg font-medium">Monitor inventory levels and address critical alerts.</p>
            </motion.div>
            
            <motion.div variants={itemVariants}>
              <Link to="/products/add" className="btn-premium flex items-center gap-2 group">
                <Plus size={20} className="group-hover:rotate-90 transition-transform duration-300" />
                <span>Add New Product</span>
              </Link>
            </motion.div>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div 
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="relative flex flex-col justify-between rounded-3xl p-8 glass border-l-[8px] border-amber-400 overflow-hidden group transition-all duration-300"
            >
              <div className="flex justify-between items-start z-10">
                <div>
                  <p className="text-amber-600 dark:text-amber-400 text-[10px] font-black uppercase tracking-[0.2em]">Attention Required</p>
                  <p className="text-5xl font-black mt-3 text-slate-950 dark:text-white tracking-tight">
                    {lowStockCount} <span className="text-xl font-bold text-slate-400 ml-1">items</span>
                  </p>
                </div>
                <div className="size-14 rounded-2xl bg-amber-50 dark:bg-amber-950/30 flex items-center justify-center text-amber-500 group-hover:scale-110 transition-transform duration-300">
                  <AlertTriangle size={28} />
                </div>
              </div>
              <div className="mt-6 z-10 flex items-center gap-3">
                <span className="inline-block bg-amber-100/50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 text-xs font-black px-4 py-2 rounded-xl backdrop-blur-md">
                   LOW STOCK ALERT
                </span>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">5 items left</p>
              </div>
              
              <div className="absolute top-[-20%] right-[-10%] size-40 bg-amber-400/5 rounded-full blur-3xl pointer-events-none"></div>
            </motion.div>

            <motion.div 
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="relative flex flex-col justify-between rounded-3xl p-8 glass border-l-[8px] border-red-500 overflow-hidden group transition-all duration-300"
            >
               <div className="flex justify-between items-start z-10">
                <div>
                  <p className="text-red-600 dark:text-red-400 text-[10px] font-black uppercase tracking-[0.2em]">Critical Condition</p>
                  <p className="text-5xl font-black mt-3 text-slate-950 dark:text-white tracking-tight">
                    {outOfStockCount} <span className="text-xl font-bold text-slate-400 ml-1">items</span>
                  </p>
                </div>
                <div className="size-14 rounded-2xl bg-red-50 dark:bg-red-950/30 flex items-center justify-center text-red-500 group-hover:scale-110 transition-transform duration-300">
                  <AlertCircle size={28} />
                </div>
              </div>
              <div className="mt-6 z-10 flex items-center gap-3">
                <span className="inline-block bg-red-100/50 dark:bg-red-900/30 text-red-700 dark:text-red-400 text-xs font-black px-4 py-2 rounded-xl backdrop-blur-md">
                   OUT OF STOCK
                </span>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Requires immediate action</p>
              </div>

              <div className="absolute top-[-20%] right-[-10%] size-40 bg-red-500/5 rounded-full blur-3xl pointer-events-none"></div>
            </motion.div>
          </div>

          {/* Toolbar */}
          <motion.div variants={itemVariants} className="glass rounded-3xl p-3 flex flex-col lg:flex-row justify-between items-center gap-4">
            <div className="w-full lg:max-w-md relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors" size={20} />
              <input 
                type="text" 
                placeholder="Search items by SKU, name, or category..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-6 py-3.5 rounded-2xl bg-slate-100/50 dark:bg-slate-900/50 text-sm font-bold text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-indigo-600/10 transition-all border-none"
              />
            </div>
            
            <div className="flex items-center gap-2 w-full lg:w-auto p-1 bg-slate-100/50 dark:bg-slate-900/50 rounded-2xl backdrop-blur-sm">
               <button 
                 onClick={() => setFilterMode('alerts')}
                 className={`flex-1 lg:flex-none px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all duration-300 ${filterMode === 'alerts' ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-md scale-105' : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'}`}
               >
                 Alerts Only
               </button>
               <button 
                 onClick={() => setFilterMode('all')}
                 className={`flex-1 lg:flex-none px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all duration-300 ${filterMode === 'all' ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-md scale-105' : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'}`}
               >
                 Complete Catalog
               </button>
            </div>
          </motion.div>

          {/* Table */}
          <motion.div variants={itemVariants} className="glass rounded-3xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-100/50 dark:bg-slate-900/50 border-b border-slate-200/60 dark:border-slate-800/60">
                    <th className="py-5 px-6 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 font-black">Product Details</th>
                    <th className="py-5 px-6 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 font-black">Category</th>
                    <th className="py-5 px-6 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 font-black text-center">Batch Quantity</th>
                    <th className="py-5 px-6 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 font-black">Life Status</th>
                    <th className="py-5 px-6 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 font-black text-right">Quick Task</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  <AnimatePresence mode="popLayout">
                    {filteredProducts.map((product) => {
                      const status = getStockStatus(product.stock);
                      const isEditing = editId === product.id;
                      
                      let statusColor = "";
                      let dotColor = "";
                      
                      if (status === 'Out of Stock') {
                        statusColor = "text-red-700 bg-red-50/50 dark:bg-red-950/30 border-red-200/50 dark:border-red-900/50";
                        dotColor = "bg-red-600 shadow-[0_0_8px_rgba(239,68,68,0.5)]";
                      } else if (status === 'Low Stock') {
                        statusColor = "text-amber-700 bg-amber-50/50 dark:bg-amber-950/30 border-amber-200/50 dark:border-amber-900/50";
                        dotColor = "bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.5)]";
                      } else {
                        statusColor = "text-emerald-700 bg-emerald-50/50 dark:bg-emerald-950/30 border-emerald-200/50 dark:border-emerald-900/50";
                        dotColor = "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]";
                      }

                      return (
                        <motion.tr 
                          key={product.id} 
                          layout
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className={`group transition-all duration-300 ${isEditing ? 'bg-indigo-50/30 dark:bg-indigo-900/10' : 'hover:bg-white/40 dark:hover:bg-slate-800/40'}`}
                        >
                          <td className="py-5 px-6">
                            <div className="flex items-center gap-4">
                              <div className="size-14 rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 overflow-hidden shadow-sm group-hover:scale-110 transition-transform duration-300">
                                 <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
                              </div>
                              <div>
                                <p className="text-sm font-black text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">{product.name}</p>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-0.5">SKU: {product.sku}</p>
                              </div>
                            </div>
                          </td>
                          <td className="py-5 px-6">
                             <span className="text-xs font-bold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-lg capitalize">
                                {product.category}
                             </span>
                          </td>
                          <td className="py-5 px-6 text-center">
                            {isEditing ? (
                              <div className="relative inline-block w-24">
                                <input 
                                  type="number" 
                                  value={tempStock}
                                  onChange={(e) => setTempStock(e.target.value)}
                                  className="w-full rounded-2xl border-4 border-indigo-600/20 bg-white dark:bg-slate-900 px-3 py-2 text-sm font-black text-center text-slate-900 dark:text-white focus:outline-none focus:border-indigo-600 shadow-xl"
                                  autoFocus
                                />
                              </div>
                            ) : (
                              <span className={`text-base font-black tabular-nums ${product.stock === 0 ? 'text-red-500' : 'text-slate-900 dark:text-white'}`}>
                                {product.stock}
                              </span>
                            )}
                          </td>
                          <td className="py-5 px-6">
                            <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-black border backdrop-blur-sm ${statusColor}`}>
                              <span className={`size-1.5 rounded-full ${dotColor}`}></span>
                              {status}
                            </div>
                          </td>
                          <td className="py-5 px-6 text-right">
                            {isEditing ? (
                              <div className="flex items-center justify-end gap-2">
                                 <motion.button 
                                   whileHover={{ scale: 1.1 }}
                                   whileTap={{ scale: 0.9 }}
                                   onClick={() => saveEdit(product.id)}
                                   className="flex items-center justify-center size-9 bg-indigo-600 text-white rounded-xl shadow-lg shadow-indigo-600/20 transition-colors"
                                 >
                                   <Check size={18} strokeWidth={3} />
                                 </motion.button>
                                 <motion.button 
                                   whileHover={{ scale: 1.1 }}
                                   whileTap={{ scale: 0.9 }}
                                   onClick={cancelEdit}
                                   className="flex items-center justify-center size-9 glass text-slate-500 hover:text-red-600 rounded-xl shadow-sm transition-colors"
                                 >
                                   <X size={18} strokeWidth={3} />
                                 </motion.button>
                              </div>
                            ) : (
                              <motion.button 
                                whileHover={{ scale: 1.1, rotate: -10 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={() => startEdit(product)}
                                className="inline-flex items-center justify-center size-10 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-all duration-300 shadow-sm"
                              >
                                <Pencil size={20} />
                              </motion.button>
                            )}
                          </td>
                        </motion.tr>
                      );
                    })}
                  </AnimatePresence>
                </tbody>
              </table>
            </div>
          </motion.div>
        </motion.div>
      </main>

      {/* Background Decor */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none -z-0 overflow-hidden">
        <div className="absolute top-[-20%] left-[-10%] size-[800px] bg-indigo-600/5 rounded-full blur-[150px]"></div>
        <div className="absolute bottom-[-10%] right-[-5%] size-[600px] bg-purple-600/5 rounded-full blur-[120px]"></div>
      </div>
    </div>
  );
}