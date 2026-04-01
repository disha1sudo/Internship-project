import React from 'react';
import { motion } from 'framer-motion';

export default function StatCard({ title, value, icon, iconBg, iconColor, trend, trendColor, trendIcon }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      className="flex flex-col gap-4 rounded-2xl p-6 glass group transition-all duration-300"
    >
      <div className="flex items-center justify-between">
        <p className="text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-widest">{title}</p>
        <div className={`size-10 rounded-xl ${iconBg} ${iconColor} flex items-center justify-center group-hover:scale-110 transition-transform`}>
          {icon}
        </div>
      </div>
      <div>
        <p className="text-4xl font-black leading-tight text-slate-900 dark:text-white tracking-tight">{value}</p>
        {trend && (
          <div className={`flex items-center gap-2 text-xs font-bold mt-2 px-2.5 py-1 rounded-lg w-fit ${trendColor}`}>
            {trendIcon}
            <span>{trend}</span>
          </div>
        )}
      </div>
    </motion.div>
  );
}