import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { userStats } from '../data/mockData';

const ProfilePage: React.FC = () => {
  const [isPremium, setIsPremium] = useState(false);

  const achievements = [
    { id: 1, title: 'Premier pas', description: 'Première recette essayée', icon: '🌱', completed: true },
    { id: 2, title: 'Habitué', description: '10 recettes réalisées', icon: '🍽️', completed: true },
    { id: 3, title: 'Chef amateur', description: '25 recettes réalisées', icon: '👨‍🍳', completed: false },
    { id: 4, title: 'Série de 7', description: '7 jours consécutifs', icon: '🔥', completed: true },
    { id: 5, title: 'Explorateur', description: 'Tous les types de repas', icon: '🗺️', completed: false },
    { id: 6, title: 'Végétarien', description: '20 recettes végé', icon: '🥗', completed: true }
  ];

  const preferences = {
    allergies: ['Arachides', 'Fruits de mer'],
    restrictions: ['Végétarien'],
    favoriteCuisines: ['Méditerranéenne', 'Asiatique', 'Française'],
    cookingLevel: 'Intermédiaire'
  };

  return (
    <div className="pb-20 min-h-screen bg-gradient-to-br from-emerald-50 via-blue-50 to-purple-50">
      {/* Header Profile */}
      <motion.div 
        className="bg-gradient-to-r from-emerald-500 to-blue-600 px-4 pt-12 pb-8 text-white"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="text-center">
          <motion.div 
            className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-full mx-auto mb-4 flex items-center justify-center text-4xl"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            whileHover={{ scale: 1.1, rotate: 360 }}
          >
            👩‍🍳
          </motion.div>
          
          <motion.h1 
            className="text-2xl font-bold mb-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            Marie Dupont
          </motion.h1>
          
          <motion.div 
            className="flex items-center justify-center space-x-2 mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${
              isPremium 
                ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white' 
                : 'bg-white/20 backdrop-blur-sm text-white'
            }`}>
              {isPremium ? '⭐ Premium' : '🌱 Gratuit'}
            </span>
            <span className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-sm">
              Niveau {preferences.cookingLevel}
            </span>
          </motion.div>

          <motion.p 
            className="text-emerald-100 text-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            Membre depuis janvier 2024 • {userStats.recipesCompleted} recettes réalisées
          </motion.p>
        </div>
      </motion.div>

      {/* Statistiques détaillées */}
      <motion.section 
        className="py-6"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.5 }}
      >
        <div className="px-4 mb-4">
          <h2 className="text-xl font-bold text-gray-800 mb-2">📊 Vos statistiques</h2>
        </div>
        
        <div className="grid grid-cols-2 gap-4 px-4">
          {[
            { label: 'Recettes réalisées', value: userStats.recipesCompleted, icon: '🍽️', color: 'from-emerald-400 to-emerald-600' },
            { label: 'Favoris sauvegardés', value: userStats.favoritesCount, icon: '❤️', color: 'from-red-400 to-red-600' },
            { label: 'Jours consécutifs', value: userStats.streakDays, icon: '🔥', color: 'from-orange-400 to-orange-600' },
            { label: 'Articles lus', value: 18, icon: '📚', color: 'from-blue-400 to-blue-600' }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              className={`bg-gradient-to-br ${stat.color} p-4 rounded-2xl text-white`}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.7 + index * 0.1, duration: 0.4 }}
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="text-2xl mb-2 block">{stat.icon}</span>
              <div className="text-2xl font-bold mb-1">{stat.value}</div>
              <div className="text-sm opacity-90">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Achievements */}
      <motion.section 
        className="py-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.5 }}
      >
        <div className="px-4 mb-4">
          <h2 className="text-xl font-bold text-gray-800 mb-2">🏆 Réussites</h2>
          <p className="text-gray-600 text-sm">Débloquez de nouveaux badges en utilisant l'app</p>
        </div>
        
        <div className="grid grid-cols-3 gap-3 px-4">
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.id}
              className={`bg-white p-4 rounded-2xl text-center shadow-md ${
                achievement.completed 
                  ? 'border-2 border-emerald-200' 
                  : 'opacity-60 border-2 border-gray-100'
              }`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: achievement.completed ? 1 : 0.6, y: 0 }}
              transition={{ delay: 0.9 + index * 0.1, duration: 0.4 }}
              whileHover={{ scale: achievement.completed ? 1.1 : 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.span 
                className="text-3xl mb-2 block"
                animate={{ 
                  rotate: achievement.completed ? [0, -10, 10, 0] : 0,
                  scale: achievement.completed ? [1, 1.2, 1] : 1
                }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
              >
                {achievement.icon}
              </motion.span>
              <h3 className="font-semibold text-xs text-gray-800 mb-1">{achievement.title}</h3>
              <p className="text-xs text-gray-600 leading-tight">{achievement.description}</p>
              {achievement.completed && (
                <motion.div 
                  className="absolute -top-1 -right-1 bg-emerald-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 1 + index * 0.1, type: "spring" }}
                >
                  ✓
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Préférences */}
      <motion.section 
        className="py-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
      >
        <div className="px-4 mb-4">
          <h2 className="text-xl font-bold text-gray-800 mb-2">⚙️ Mes préférences</h2>
        </div>
        
        <div className="space-y-4 px-4">
          <motion.div 
            className="bg-white rounded-2xl p-4 shadow-md"
            whileHover={{ scale: 1.02 }}
          >
            <h3 className="font-semibold text-gray-800 mb-2 flex items-center">
              🚫 Allergies & Restrictions
            </h3>
            <div className="flex flex-wrap gap-2">
              {[...preferences.allergies, ...preferences.restrictions].map((item, index) => (
                <span key={index} className="bg-red-100 text-red-800 text-sm px-3 py-1 rounded-full">
                  {item}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div 
            className="bg-white rounded-2xl p-4 shadow-md"
            whileHover={{ scale: 1.02 }}
          >
            <h3 className="font-semibold text-gray-800 mb-2 flex items-center">
              🌍 Cuisines préférées
            </h3>
            <div className="flex flex-wrap gap-2">
              {preferences.favoriteCuisines.map((cuisine, index) => (
                <span key={index} className="bg-emerald-100 text-emerald-800 text-sm px-3 py-1 rounded-full">
                  {cuisine}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Actions */}
      <motion.section 
        className="py-6 px-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.5 }}
      >
        <div className="space-y-3">
          <motion.button 
            className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white p-4 rounded-2xl font-semibold flex items-center justify-center space-x-2"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setIsPremium(!isPremium)}
          >
            <span>✨</span>
            <span>{isPremium ? 'Gérer Premium' : 'Passer à Premium'}</span>
          </motion.button>
          
          <motion.button 
            className="w-full bg-white border border-gray-200 text-gray-800 p-4 rounded-2xl font-semibold flex items-center justify-center space-x-2"
            whileHover={{ scale: 1.02, backgroundColor: '#f8fafc' }}
            whileTap={{ scale: 0.98 }}
          >
            <span>⚙️</span>
            <span>Modifier mes préférences</span>
          </motion.button>
          
          <motion.button 
            className="w-full bg-white border border-gray-200 text-gray-800 p-4 rounded-2xl font-semibold flex items-center justify-center space-x-2"
            whileHover={{ scale: 1.02, backgroundColor: '#f8fafc' }}
            whileTap={{ scale: 0.98 }}
          >
            <span>📤</span>
            <span>Partager mes recettes</span>
          </motion.button>
        </div>
      </motion.section>
    </div>
  );
};

export default ProfilePage;
