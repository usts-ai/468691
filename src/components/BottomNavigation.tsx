import React from 'react';
import { motion } from 'framer-motion';

interface BottomNavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const BottomNavigation: React.FC<BottomNavigationProps> = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'home', label: 'Accueil', icon: '🏠' },
    { id: 'recipes', label: 'Recettes', icon: '🍽️' },
    { id: 'articles', label: 'Articles', icon: '📚' },
    { id: 'profile', label: 'Profil', icon: '👤' }
  ];

  return (
    <motion.div 
      className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50"
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      <div className="flex justify-around items-center py-2 px-4 max-w-md mx-auto">
        {tabs.map((tab) => (
          <motion.button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex flex-col items-center p-2 rounded-lg transition-all duration-300 ${
              activeTab === tab.id 
                ? 'text-emerald-600' 
                : 'text-gray-500'
            }`}
            whileTap={{ scale: 0.95 }}
            whileHover={{ scale: 1.05 }}
          >
            <motion.span 
              className="text-2xl mb-1"
              animate={{ 
                scale: activeTab === tab.id ? 1.2 : 1,
                rotate: activeTab === tab.id ? [0, -10, 10, 0] : 0
              }}
              transition={{ duration: 0.3 }}
            >
              {tab.icon}
            </motion.span>
            <span className={`text-xs font-medium transition-all duration-300 ${
              activeTab === tab.id ? 'opacity-100 font-semibold' : 'opacity-70'
            }`}>
              {tab.label}
            </span>
            {activeTab === tab.id && (
              <motion.div
                className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-emerald-600 rounded-full"
                layoutId="activeIndicator"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              />
            )}
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
};

export default BottomNavigation;
