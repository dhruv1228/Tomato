import React from 'react';
import { motion } from 'framer-motion';
import { Search, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';
import RestaurantCard from '../components/cards/RestaurantCard';
import FoodCard from '../components/cards/FoodCard';

// Dummy data for demonstration
const FEATURED_RESTAURANTS = [
  {
    id: '1',
    name: 'Burger Joint',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80',
    rating: 4.8,
    cuisine: ['American', 'Burgers'],
    deliveryTime: '20-30',
    location: 'Downtown',
    priceRange: '$$'
  },
  {
    id: '2',
    name: 'Sushi Master',
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&q=80',
    rating: 4.9,
    cuisine: ['Japanese', 'Sushi'],
    deliveryTime: '30-45',
    location: 'Westside',
    priceRange: '$$$'
  },
  {
    id: '3',
    name: 'Pizza Express',
    image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&q=80',
    rating: 4.6,
    cuisine: ['Italian', 'Pizza'],
    deliveryTime: '25-40',
    location: 'North Ave',
    priceRange: '$$'
  }
];

const POPULAR_FOODS = [
  {
    id: 'f1',
    name: 'Classic Cheeseburger',
    description: 'Juicy 100% beef patty with melted cheddar, lettuce, tomato and special sauce.',
    price: 12.99,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80',
    isVeg: false
  },
  {
    id: 'f2',
    name: 'Spicy Tuna Roll',
    description: 'Fresh yellowfin tuna with spicy mayo, cucumber, and scallions.',
    price: 14.50,
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&q=80',
    isVeg: false
  },
  {
    id: 'f3',
    name: 'Margherita Pizza',
    description: 'Classic pizza with San Marzano tomato sauce, fresh mozzarella, and basil.',
    price: 16.00,
    image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&q=80',
    isVeg: true
  }
];

const Home = () => {
  return (
    <div className="flex flex-col gap-16 pb-16">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-black/60 z-10" />
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80)' }}
        />
        
        <div className="container relative z-20 mx-auto px-4 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-bold font-heading text-white mb-6 drop-shadow-lg"
          >
            Delicious Food,<br />Delivered To You
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-2xl text-white/90 mb-10 max-w-2xl mx-auto drop-shadow-md"
          >
            Order from top restaurants or reserve a table for a perfect dining experience.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl mx-auto glass p-2 rounded-2xl flex items-center"
          >
            <div className="flex-1 flex items-center pl-4">
              <Search className="text-gray-400" />
              <input 
                type="text" 
                placeholder="Search for restaurants, cuisines, or dishes..."
                className="w-full bg-transparent border-none focus:outline-none focus:ring-0 px-4 py-3 text-foreground"
              />
            </div>
            <Button size="lg" className="rounded-xl px-8 hidden md:flex">
              Search
            </Button>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-8 flex justify-center gap-4"
          >
            <Link to="/restaurants">
              <Button size="lg" className="rounded-full px-8 shadow-lg">Order Food</Button>
            </Link>
            <Link to="/reservations">
              <Button variant="secondary" size="lg" className="rounded-full px-8 bg-white text-black hover:bg-gray-100 shadow-lg border-transparent">Reserve Table</Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Restaurants */}
      <section className="container mx-auto px-4">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-bold font-heading mb-2">Featured Restaurants</h2>
            <p className="text-gray-500">Discover the best places to eat around you</p>
          </div>
          <Link to="/restaurants" className="hidden md:flex items-center gap-1 text-primary font-semibold hover:gap-2 transition-all">
            View All <ArrowRight size={20} />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FEATURED_RESTAURANTS.map((restaurant, idx) => (
            <motion.div
              key={restaurant.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <RestaurantCard restaurant={restaurant} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Popular Dishes */}
      <section className="container mx-auto px-4">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-bold font-heading mb-2">Popular Dishes</h2>
            <p className="text-gray-500">Most ordered items right now</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {POPULAR_FOODS.map((food, idx) => (
            <motion.div
              key={food.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <FoodCard food={food} restaurantId="1" />
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
