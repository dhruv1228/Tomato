import React from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../store/slices/cartSlice';
import { useToast } from '../ui/Toast';

const FoodCard = ({ food, restaurantId }) => {
  const dispatch = useDispatch();
  const { addToast } = useToast();
  const { id, name, description, price, image, isVeg } = food;

  const handleAddToCart = () => {
    dispatch(addToCart({ ...food, restaurantId }));
    addToast({
      title: 'Added to Cart',
      message: `${name} has been added to your order.`,
      type: 'success',
      duration: 3000
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex gap-4 p-4 bg-surface rounded-xl border border-border shadow-sm hover:shadow-md transition-shadow"
    >
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className={`w-4 h-4 rounded-sm border-2 flex items-center justify-center ${isVeg ? 'border-green-600' : 'border-red-600'}`}>
              <div className={`w-2 h-2 rounded-full ${isVeg ? 'bg-green-600' : 'bg-red-600'}`} />
            </div>
            <h3 className="font-semibold text-foreground text-lg">{name}</h3>
          </div>
          <p className="text-gray-500 text-sm line-clamp-2 mb-2">{description}</p>
        </div>
        <div className="font-bold text-lg">₹{price.toFixed(2)}</div>
      </div>
      
      <div className="relative w-32 shrink-0">
        <img
          src={image}
          alt={name}
          className="w-full h-32 object-cover rounded-xl"
          loading="lazy"
        />
        <button
          onClick={handleAddToCart}
          className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-white dark:bg-slate-800 text-primary border border-border shadow-md rounded-lg px-4 py-1.5 font-bold text-sm hover:bg-primary hover:text-white transition-colors flex items-center gap-1 group whitespace-nowrap"
        >
          <span>ADD</span>
          <Plus size={14} className="group-hover:rotate-90 transition-transform" />
        </button>
      </div>
    </motion.div>
  );
};

export default FoodCard;
