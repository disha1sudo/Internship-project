import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Bell } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Header() {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path 
      ? "text-indigo-600 dark:text-indigo-400 font-bold text-sm relative py-5" 
      : "text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors text-sm font-medium py-5";
  };

  return (
    <header className="sticky top-0 z-50 w-full glass">
      <div className="px-6 h-16 flex items-center justify-between max-w-[1440px] mx-auto">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="size-9 bg-indigo-600 text-white rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20 group-hover:scale-110 transition-transform">
            <ShoppingBag size={20} weight="fill" />
          </div>
          <h2 className="text-xl font-black leading-tight tracking-tight text-slate-900 dark:text-white">
            KG<span className="text-indigo-600">Access</span>
          </h2>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex flex-1 justify-center gap-10">
          {[
            { name: 'Dashboard', path: '/' },
            { name: 'Stock', path: '/stock' },
            { name: 'Add Product', path: '/products/add' },
            { name: 'Settings', path: '/settings' }
          ].map((item) => (
            <Link key={item.path} to={item.path} className={isActive(item.path)}>
              {item.name}
              {location.pathname === item.path && (
                <motion.div 
                  layoutId="nav-underline"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 rounded-full"
                />
              )}
            </Link>
          ))}
        </nav>

        {/* Profile & Notifications */}
        <div className="flex items-center justify-end gap-5">
          <button className="relative size-10 flex items-center justify-center rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 transition-colors">
            <Bell size={20} />
            <span className="absolute top-2.5 right-2.5 size-2 bg-indigo-600 rounded-full border-2 border-white dark:border-slate-900"></span>
          </button>
          <div className="size-10 rounded-xl overflow-hidden border-2 border-white dark:border-slate-800 shadow-md">
            <img 
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" 
              alt="Profile" 
              className="h-full w-full object-cover" 
            />
          </div>
        </div>
      </div>
    </header>
  );
}