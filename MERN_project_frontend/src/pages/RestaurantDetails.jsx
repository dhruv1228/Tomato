import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Clock, MapPin, Info } from 'lucide-react';
import FoodCard from '../components/cards/FoodCard';

// Dummy specific restaurant data
const RESTAURANT_DATA = {
  id: '1',
  name: 'Burger Joint',
  image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80',
  rating: 4.8,
  reviews: 1240,
  cuisine: ['American', 'Fast Food', 'Burgers'],
  deliveryTime: '20-30',
  location: '123 Main St, Downtown',
  description: 'Gourmet burgers made with 100% Angus beef, fresh daily baked buns, and our secret signature sauces.',
  menu: {
    'Burgers': [
      { id: 'm1', name: 'Classic Cheeseburger', description: 'Angus beef, cheddar, lettuce, tomato, house sauce', price: 12.99, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80', isVeg: false },
      { id: 'm2', name: 'Double Smash Burger', description: 'Two smashed patties, double cheese, caramelized onions', price: 15.99, image: 'https://images.unsplash.com/photo-1586816001966-79b736744398?auto=format&fit=crop&q=80', isVeg: false },
      { id: 'm3', name: 'Mushroom Swiss Burger', description: 'Swiss cheese, sautéed mushrooms, truffle mayo', price: 14.50, image: 'https://images.unsplash.com/photo-1594212691516-43b9e4a8ea61?auto=format&fit=crop&q=80', isVeg: false },
      { id: 'm4', name: 'Beyond Veggie Burger', description: 'Plant-based patty, vegan cheese, fresh greens', price: 13.99, image: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?auto=format&fit=crop&q=80', isVeg: true },
    ],
    'Sides': [
      { id: 's1', name: 'Crispy Fries', description: 'Hand-cut potatoes, sea salt', price: 4.99, image: 'https://images.unsplash.com/photo-1576107232684-1279f3908594?auto=format&fit=crop&q=80', isVeg: true },
      { id: 's2', name: 'Onion Rings', description: 'Beer-battered thick cut onion rings', price: 5.99, image: 'https://images.unsplash.com/photo-1639024471283-03518883512d?auto=format&fit=crop&q=80', isVeg: true },
    ],
    'Drinks': [
      { id: 'd1', name: 'Craft Cola', description: 'Artisanal organic cola', price: 2.99, image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80', isVeg: true },
      { id: 'd2', name: 'Vanilla Milkshake', description: 'Real vanilla bean ice cream', price: 5.99, image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80', isVeg: true },
    ]
  }
};

const RestaurantDetails = () => {
  const { id } = useParams();
  const [activeCategory, setActiveCategory] = useState(Object.keys(RESTAURANT_DATA.menu)[0]);
  
  // In a real app we'd fetch data based on ID, using dummy data here
  const restaurant = RESTAURANT_DATA;

  return (
    <div className="pb-16 animate-in fade-in duration-500">
      {/* Restaurant Header */}
      <div className="relative h-64 md:h-96">
        <div className="absolute inset-0 bg-black/40 z-10" />
        <img 
          src={restaurant.image} 
          alt={restaurant.name} 
          className="w-full h-full object-cover"
        />
        <div className="absolute bottom-0 left-0 right-0 z-20 bg-gradient-to-t from-black/90 to-transparent pt-32 pb-8">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{restaurant.name}</h1>
            <div className="flex flex-wrap items-center gap-4 text-white/90 text-sm md:text-base">
              <div className="flex items-center gap-1 bg-white/20 backdrop-blur-md px-3 py-1.5 rounded-full">
                <Star className="text-yellow-400 fill-yellow-400" size={18} />
                <span className="font-bold">{restaurant.rating}</span>
                <span className="opacity-80">({restaurant.reviews}+ reviews)</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock size={18} />
                <span>{restaurant.deliveryTime} min</span>
              </div>
              <div className="flex items-center gap-1">
                <MapPin size={18} />
                <span>{restaurant.location}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-8 flex flex-col md:flex-row gap-8">
        {/* Left Column - Menu */}
        <div className="md:w-2/3 lg:w-3/4">
          <p className="text-gray-600 dark:text-gray-400 text-lg mb-8 leading-relaxed">
            {restaurant.description}
          </p>

          {/* Menu Navigation */}
          <div className="sticky top-16 z-30 bg-background/95 backdrop-blur-sm pt-4 pb-2 mb-8 border-b border-border flex gap-4 overflow-x-auto scrollbar-hide">
            {Object.keys(restaurant.menu).map(category => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`whitespace-nowrap pb-3 border-b-2 font-semibold text-lg transition-colors ${
                  activeCategory === category 
                    ? 'border-primary text-primary' 
                    : 'border-transparent text-gray-500 hover:text-foreground'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Menu Items */}
          <div className="space-y-12">
            {Object.entries(restaurant.menu).map(([category, items]) => (
              <div 
                key={category} 
                className={activeCategory === category ? 'block' : 'hidden'}
              >
                <h3 className="text-2xl font-bold mb-6 font-heading">{category}</h3>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {items.map(item => (
                    <FoodCard key={item.id} food={item} restaurantId={restaurant.id} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column - Info Box */}
        <div className="md:w-1/3 lg:w-1/4">
          <div className="sticky top-24 bg-surface rounded-2xl border border-border p-6 shadow-sm">
            <h4 className="font-bold text-xl mb-4 flex items-center gap-2">
              <Info className="text-primary" />
              Restaurant Info
            </h4>
            
            <div className="space-y-4 text-sm">
              <div>
                <strong className="block text-foreground mb-1">Cuisines</strong>
                <p className="text-gray-600">{restaurant.cuisine.join(', ')}</p>
              </div>
              <div className="border-t border-border pt-4">
                <strong className="block text-foreground mb-1">Address</strong>
                <p className="text-gray-600">{restaurant.location}</p>
              </div>
              <div className="border-t border-border pt-4">
                <strong className="block text-foreground mb-1">Opening Hours</strong>
                <div className="text-gray-600 space-y-1 mt-2">
                  <div className="flex justify-between"><span>Mon - Fri</span><span>11:00 AM - 10:00 PM</span></div>
                  <div className="flex justify-between"><span>Sat - Sun</span><span>10:00 AM - 11:00 PM</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RestaurantDetails;
