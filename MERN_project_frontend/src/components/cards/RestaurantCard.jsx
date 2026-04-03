import React from 'react';
import { motion } from 'framer-motion';
import { Star, Clock, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const RestaurantCard = ({ restaurant }) => {
  const { id, name, image, rating, cuisine, deliveryTime, location, priceRange } = restaurant;

  return (
    <motion.div
      whileHover={{ y: -5 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-surface rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-border group"
    >
      <Link to={`/restaurant/${id}`} className="block relative h-48 overflow-hidden">
        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10" />
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute top-4 right-4 z-20 bg-white/90 backdrop-blur-sm dark:bg-black/90 px-2 py-1 rounded-full flex items-center gap-1 shadow-sm">
          <Star className="text-yellow-500 fill-yellow-500" size={14} />
          <span className="text-sm font-semibold">{rating}</span>
        </div>
      </Link>
      
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <Link to={`/restaurant/${id}`}>
            <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors line-clamp-1">{name}</h3>
          </Link>
          <span className="text-sm font-medium text-gray-500 shrink-0">{priceRange}</span>
        </div>
        
        <p className="text-gray-500 text-sm mb-4 line-clamp-1">{cuisine.join(', ')}</p>
        
        <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400 border-t border-border pt-4">
          <div className="flex items-center gap-1.5">
            <Clock size={16} className="text-primary" />
            <span>{deliveryTime} min</span>
          </div>
          <div className="flex items-center gap-1.5 line-clamp-1">
            <MapPin size={16} className="text-primary shrink-0" />
            <span className="truncate">{location}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default RestaurantCard;
