import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Calendar, Package, AlertTriangle, Ban, TrendingUp, Search, Plus, ChevronRight, ArrowRight 
} from 'lucide-react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import StatCard from '../components/StatCard';
import ProductRow from '../components/ProductRow';
import { getProducts, getStockStatus } from '../utils/storage';

export default function Dashboard() {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    setProducts(getProducts());
  }, []);

  // Calculate Stats
  const totalProducts = products.length;
  const lowStockCount = products.filter(p => getStockStatus(p.stock) === 'Low Stock').length;
  const outOfStockCount = products.filter(p => getStockStatus(p.stock) === 'Out of Stock').length;

  // Filter Products for Table
  const filteredProducts = products.filter(product => 
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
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
          className="flex flex-col max-w-[1240px] w-full gap-10"
        >
          
          {/* Welcome Section */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
            <motion.div variants={itemVariants} className="flex flex-col gap-2">
              <div className="flex items-center gap-2 mb-1">
                <span className="size-2 bg-indigo-600 rounded-full animate-pulse"></span>
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-600/80">Live Inventory</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-black leading-[1.1] tracking-tight text-slate-950 dark:text-white">
                Dashboard <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent underline decoration-indigo-200/30 underline-offset-8">Overview</span>
              </h1>
              <p className="text-slate-500 dark:text-slate-400 text-lg font-medium max-w-lg mt-2">
                Managing <span className="text-slate-900 dark:text-white font-bold">{totalProducts} products</span> across 4 categories today.
              </p>
            </motion.div>
            
            <motion.div variants={itemVariants} className="flex flex-col items-end gap-3">
               <div className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800">
                  <Calendar className="text-indigo-600" size={18} />
                  <span className="text-sm font-bold text-slate-600 dark:text-slate-300">
                    {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                  </span>
               </div>
               <Link to="/stock" className="flex items-center gap-2 text-indigo-600 hover:text-indigo-700 font-bold text-sm group transition-colors">
                 <span>View full inventory</span>
                 <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
               </Link>
            </motion.div>
          </div>

          {/* Stats Grid */}
          <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StatCard 
              title="Total Products"
              value={totalProducts}
              icon={<Package size={22} />}
              iconBg="bg-blue-50/50 dark:bg-blue-950/30"
              iconColor="text-blue-600 dark:text-blue-400"
              trend="Inventory Active"
              trendColor="text-emerald-600 dark:text-emerald-400 bg-emerald-50/50 dark:bg-emerald-950/30"
              trendIcon={<TrendingUp size={14} />}
            />
            <StatCard 
              title="Low Stock Items"
              value={lowStockCount}
              icon={<AlertTriangle size={22} />}
              iconBg="bg-amber-50/50 dark:bg-amber-950/30"
              iconColor="text-amber-600 dark:text-amber-400"
              trend="Restock suggested"
              trendColor="text-amber-600 dark:text-amber-400 bg-amber-50/50 dark:bg-amber-950/30"
            />
            <StatCard 
              title="Out of Stock"
              value={outOfStockCount}
              icon={<Ban size={22} />}
              iconBg="bg-red-50/50 dark:bg-red-950/30"
              iconColor="text-red-600 dark:text-red-400"
              trend="Action needed"
              trendColor="text-red-600 dark:text-red-400 bg-red-50/50 dark:bg-red-950/30"
            />
          </motion.div>

          {/* Quick Actions & Search */}
          <motion.div variants={itemVariants} className="flex flex-col lg:flex-row justify-between items-stretch lg:items-center gap-6">
            <div className="flex-1 max-w-2xl relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors" size={20} />
              <input 
                type="text" 
                placeholder="Search inventory by name, SKU, or category..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-6 py-4 rounded-2xl glass text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-indigo-600/10 transition-all text-base font-medium shadow-sm hover:shadow-md"
              />
            </div>
            
            <Link to="/products/add" className="btn-premium flex items-center justify-center gap-2 group">
              <Plus size={20} className="group-hover:rotate-90 transition-transform duration-300" />
              <span className="whitespace-nowrap">Add New Product</span>
            </Link>
          </motion.div>

          {/* Inventory Table Section */}
          <motion.div variants={itemVariants} className="flex flex-col gap-4">
            <div className="flex items-center justify-between px-2">
               <h3 className="text-xl font-black text-slate-950 dark:text-white">Recent Inventory</h3>
               <div className="flex items-center gap-4 text-sm font-bold text-slate-400">
                  <span className="flex items-center gap-1.5"><Search size={14} /> Filter Enabled</span>
                  <span className="flex items-center gap-1.5"><ChevronRight size={14} className="rotate-90" /> Updated 2m ago</span>
               </div>
            </div>
            
            <div className="w-full glass rounded-3xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-100/50 dark:bg-slate-900/50 border-b border-slate-200/60 dark:border-slate-800/60">
                      <th className="px-6 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Product Details</th>
                      <th className="px-6 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Category</th>
                      <th className="px-6 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Unit Price</th>
                      <th className="px-6 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Availability</th>
                      <th className="px-6 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 text-right">Settings</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {filteredProducts.length > 0 ? (
                      filteredProducts.map((product) => (
                        <ProductRow key={product.id} product={product} />
                      ))
                    ) : (
                      <tr>
                        <td colSpan="5" className="px-6 py-16 text-center">
                          <div className="flex flex-col items-center gap-3 text-slate-400 font-bold">
                            <Search size={40} className="opacity-20" />
                            <p>No inventory items match your search.</p>
                          </div>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Table Footer */}
              <div className="flex items-center justify-between px-8 py-5 bg-slate-50/50 dark:bg-slate-900/30">
                <p className="text-sm font-bold text-slate-400 italic">
                  Showing <span className="text-indigo-600 dark:text-indigo-400 font-black">{filteredProducts.length}</span> of {products.length} catalog items
                </p>
                <div className="flex items-center gap-2">
                  <button className="p-2 text-slate-400 hover:text-indigo-600 transition-colors disabled:opacity-20" disabled>
                    <ChevronRight size={20} className="rotate-180" />
                  </button>
                  <button className="p-2 text-slate-400 hover:text-indigo-600 transition-colors disabled:opacity-20" disabled>
                    <ChevronRight size={20} />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

        </motion.div>
      </main>
      
      {/* Background Orbs for Premium Look */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none -z-0 overflow-hidden">
        <div className="absolute top-[-10%] right-[-5%] size-[600px] bg-indigo-600/5 dark:bg-indigo-600/3 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] left-[-5%] size-[500px] bg-purple-600/5 dark:bg-purple-600/3 rounded-full blur-[100px]"></div>
      </div>
    </div>
  );
}