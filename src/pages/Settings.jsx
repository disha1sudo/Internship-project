import React from 'react';
import { Link } from 'react-router-dom';
import { Database, Upload, Download, Info, HardDrive, ShieldCheck, History, Trash2, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import { getProducts, clearData, importData } from '../utils/storage';

export default function Settings() {

  const handleExport = () => {
    const products = getProducts();
    const dataStr = JSON.stringify(products, null, 2);
    const blob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement("a");
    link.href = url;
    link.download = `inventory_backup_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleImport = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const success = importData(event.target.result);
      if (success) {
        alert("Data imported successfully!");
        window.location.reload();
      } else {
        alert("Failed to import data. Invalid JSON format.");
      }
    };
    reader.readAsText(file);
  };

  const handleClear = () => {
    if (window.confirm("Are you sure you want to delete all data? This cannot be undone.")) {
      clearData();
    }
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

      <main className="flex-1 w-full max-w-[1000px] mx-auto px-4 md:px-8 py-12 relative z-10">
        
        {/* Page Heading */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <Link to="/" className="flex items-center gap-2 text-indigo-600 hover:text-indigo-700 font-bold text-xs group transition-colors mb-2 w-fit">
            <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
            <span>Back to Dashboard</span>
          </Link>
          <h1 className="text-slate-950 dark:text-white text-4xl md:text-5xl font-black leading-tight tracking-tight mb-4 mt-2">
            System <span className="text-indigo-600">Settings</span>
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-lg font-medium max-w-2xl">
            Orchestrate your local environment, safeguard your inventory catalog, and manage core system parameters.
          </p>
        </motion.div>

        {/* Content Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid gap-8"
        >
          
          {/* Card 1: Data Management */}
          <motion.section variants={itemVariants} className="glass rounded-[32px] overflow-hidden shadow-xl">
            <div className="p-8 md:p-10">
              <div className="flex flex-col md:flex-row items-start gap-8 mb-8">
                <div className="size-16 bg-indigo-600 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-600/20 shrink-0">
                  <Database size={32} />
                </div>
                <div>
                  <h2 className="text-slate-950 dark:text-white text-2xl font-black leading-tight mb-3 tracking-tight">Vault Operations</h2>
                  <p className="text-slate-500 dark:text-slate-400 text-base leading-relaxed max-w-3xl font-medium">
                    Your luxury inventory is currently persisted within your localized browser vault. For maximum security, we advise regular cryptographic exports to maintain catalog integrity across environments.
                  </p>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleExport}
                  className="btn-premium flex items-center justify-center gap-3 px-8"
                >
                  <Upload size={20} className="animate-bounce" />
                  Secure Export
                </motion.button>
                <div className="relative">
                  <input 
                    type="file" 
                    accept=".json"
                    onChange={handleImport}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
                  />
                  <motion.button 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full flex items-center justify-center gap-3 h-12 px-8 glass text-slate-900 dark:text-white hover:bg-white dark:hover:bg-slate-800 text-sm font-black uppercase tracking-widest transition-all"
                  >
                    <Download size={20} />
                    Import Catalog
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.section>

          {/* Card 2: System Metadata */}
          <motion.section variants={itemVariants} className="glass rounded-[32px] overflow-hidden">
            <div className="p-8 md:p-10">
              <div className="flex items-center gap-3 mb-8">
                <div className="p-3 bg-slate-100 dark:bg-slate-800 rounded-xl text-slate-600 dark:text-slate-400">
                  <Info size={24} />
                </div>
                <h2 className="text-slate-950 dark:text-white text-xl font-black tracking-tight uppercase">System Metadata</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { icon: <HardDrive size={18} />, label: "Persistence", value: "Browser Local" },
                  { icon: <ShieldCheck size={18} />, label: "Security", value: "Verified Stable" },
                  { icon: <History size={18} />, label: "Availability", value: "High (v1.2.0)" }
                ].map((item, index) => (
                  <div key={index} className="p-6 rounded-2xl bg-white/50 dark:bg-slate-900/50 border border-slate-200/50 dark:border-slate-800/50 shadow-sm">
                    <div className="flex items-center gap-2 mb-3 text-indigo-600/80 text-[10px] font-black uppercase tracking-[0.2em]">
                      {item.icon}
                      {item.label}
                    </div>
                    <p className="text-slate-950 dark:text-white font-black text-sm">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.section>

          {/* Card 3: Neutralization (Danger Zone) */}
          <motion.section variants={itemVariants} className="glass rounded-[32px] overflow-hidden relative border-red-500/20">
            <div className="absolute top-0 left-0 w-2 h-full bg-red-600/80"></div>
            
            <div className="p-8 md:p-10">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <h2 className="text-slate-950 dark:text-white text-2xl font-black tracking-tight">Neutralization Zone</h2>
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-red-600 text-white shadow-lg shadow-red-600/20">
                      Irreversible
                    </span>
                  </div>
                  <p className="text-slate-500 dark:text-slate-400 font-medium text-base leading-relaxed max-w-2xl">
                    Initiating catalog purge will permanently decommission all inventory artifacts and local configuration variables. This process is fatal and cannot be reversed.
                  </p>
                </div>
                <motion.button 
                  whileHover={{ scale: 1.05, backgroundColor: "#ef4444", color: "white" }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleClear}
                  className="flex items-center justify-center gap-3 h-12 px-8 glass border-red-500/30 text-red-600 dark:text-red-400 font-black uppercase tracking-widest transition-all"
                >
                  <Trash2 size={20} />
                  Purge Database
                </motion.button>
              </div>
            </div>
          </motion.section>

        </motion.div>
      </main>

      {/* --- Footer --- */}
      <footer className="w-full py-8 border-t border-slate-200/50 dark:border-slate-800/50 relative z-10">
        <div className="max-w-[1000px] mx-auto px-8 flex flex-col sm:flex-row justify-between items-center text-xs font-black uppercase tracking-widest text-slate-400 gap-6 sm:gap-0">
          <p>© 2024 KG ACCESS <span className="text-indigo-600/50 lowercase font-medium">premium series</span></p>
          <div className="flex gap-8">
            <Link to="#" className="hover:text-indigo-600 transition-colors">Privacy</Link>
            <Link to="#" className="hover:text-indigo-600 transition-colors">Integrity</Link>
            <Link to="#" className="hover:text-indigo-600 transition-colors">Support</Link>
          </div>
        </div>
      </footer>
      
      {/* Background Decor */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none -z-0 overflow-hidden">
        <div className="absolute top-[-10%] right-[-5%] size-[600px] bg-indigo-600/5 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] left-[-5%] size-[500px] bg-purple-600/5 rounded-full blur-[100px]"></div>
      </div>
    </div>
  );
}