import React from 'react';
import { motion } from 'framer-motion';
import { Article } from '../data/mockData';

interface ArticleCardProps {
  article: Article;
  index: number;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ article, index }) => {
  return (
    <motion.div
      className="bg-white rounded-2xl shadow-md overflow-hidden mb-4 mx-4"
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.15, duration: 0.4 }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="flex">
        <div className="w-1/3">
          <img 
            src={article.image} 
            alt={article.title}
            className="w-full h-24 object-cover"
          />
        </div>
        <div className="w-2/3 p-4">
          <div className="flex justify-between items-start mb-2">
            <span className="bg-emerald-100 text-emerald-800 text-xs px-2 py-1 rounded-full font-medium">
              {article.category}
            </span>
            <span className="text-xs text-gray-500">📖 {article.readTime} min</span>
          </div>
          
          <h3 className="font-bold text-sm text-gray-800 mb-2 leading-tight line-clamp-2">
            {article.title}
          </h3>
          
          <p className="text-gray-600 text-xs mb-2 line-clamp-2">
            {article.excerpt}
          </p>
          
          <div className="flex justify-between items-center text-xs text-gray-400">
            <span>{article.author}</span>
            <span>{new Date(article.date).toLocaleDateString('fr-FR')}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ArticleCard;
