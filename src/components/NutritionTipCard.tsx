import React from 'react';
import { motion } from 'framer-motion';
import { NutritionTip } from '../data/mockData';

interface NutritionTipCardProps {
  tip: NutritionTip;
  index: number;
}

const NutritionTipCard: React.FC<NutritionTipCardProps> = ({ tip, index }) => {
  return (
    <motion.div
      className="min-w-[160px] bg-gradient-to-br from-white to-gray-50 rounded-2xl p-4 shadow-md mr-4"
      style={{ 
        background: `linear-gradient(135deg, ${tip.color}20, ${tip.color}10)`,
        borderLeft: `4px solid ${tip.color}`
      }}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      whileHover={{ scale: 1.05, y: -5 }}
      whileTap={{ scale: 0.95 }}
    >
      <motion.div 
        className="text-3xl mb-2"
        animate={{ rotate: [0, -10, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
      >
        {tip.icon}
      </motion.div>
      <h3 className="font-bold text-sm text-gray-800 mb-1">{tip.title}</h3>
      <p className="text-xs text-gray-600 leading-relaxed">{tip.description}</p>
    </motion.div>
  );
};

export default NutritionTipCard;
