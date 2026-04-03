import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, SlidersHorizontal } from 'lucide-react';
import RestaurantCard from '../components/cards/RestaurantCard';
import Button from '../components/ui/Button';

// Dummy Data
const RESTAURANTS = [
  { id: '1', name: 'Burger Joint', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80', rating: 4.8, cuisine: ['American', 'Burgers'], deliveryTime: '20-30', location: 'Downtown', priceRange: '$$' },
  { id: '2', name: 'Sushi Master', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&q=80', rating: 4.9, cuisine: ['Japanese', 'Sushi'], deliveryTime: '30-45', location: 'Westside', priceRange: '$$$' },
  { id: '3', name: 'Pizza Express', image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&q=80', rating: 4.6, cuisine: ['Italian', 'Pizza'], deliveryTime: '25-40', location: 'North Ave', priceRange: '$$' },
  { id: '4', name: 'Taco Fiesta', image: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&q=80', rating: 4.5, cuisine: ['Mexican', 'Tacos'], deliveryTime: '15-25', location: 'Southside', priceRange: '$' },
  { id: '5', name: 'Curry House', image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&q=80', rating: 4.7, cuisine: ['Indian', 'Curry'], deliveryTime: '35-50', location: 'Downtown', priceRange: '$$' },
  { id: '6', name: 'Vegan Delight', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80', rating: 4.9, cuisine: ['Healthy', 'Vegan'], deliveryTime: '20-35', location: 'Eastside', priceRange: '$$$' },
];

const CUISINES = ['All', 'American', 'Japanese', 'Italian', 'Mexican', 'Indian', 'Healthy'];

const Restaurants = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCuisine, setSelectedCuisine] = useState('All');

  const filteredRestaurants = RESTAURANTS.filter(restaurant => {
    const matchesSearch = restaurant.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          restaurant.cuisine.some(c => c.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCuisine = selectedCuisine === 'All' || restaurant.cuisine.includes(selectedCuisine);
    return matchesSearch && matchesCuisine;
  });

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header & Search */}
      <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold font-heading mb-2">Restaurants</h1>
          <p className="text-gray-500">Find and order from the best places near you</p>
        </div>
        
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search restaurants or cuisines..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-border bg-surface focus:outline-none focus:border-primary transition-colors text-foreground"
          />
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4 mb-8 overflow-x-auto pb-2 scrollbar-hide">
        <div className="flex items-center gap-2 text-gray-500 shrink-0 font-medium">
          <Filter size={20} />
          <span>Categories:</span>
        </div>
        
        {CUISINES.map((cuisine) => (
          <button
            key={cuisine}
            onClick={() => setSelectedCuisine(cuisine)}
            className={`shrink-0 px-4 py-2 rounded-full border transition-all ${
              selectedCuisine === cuisine 
                ? 'bg-primary border-primary text-white shadow-md' 
                : 'bg-surface border-border text-foreground hover:border-primary hover:text-primary'
            }`}
          >
            {cuisine}
          </button>
        ))}
        
        <div className="ml-auto shrink-0">
          <Button variant="outline" className="gap-2 rounded-full">
            <SlidersHorizontal size={16} /> Filters
          </Button>
        </div>
      </div>

      {/* Results */}
      {filteredRestaurants.length === 0 ? (
        <div className="text-center py-20 bg-surface rounded-2xl border border-border">
          <h3 className="text-xl font-semibold mb-2">No restaurants found</h3>
          <p className="text-gray-500">Try adjusting your search or filters.</p>
          <Button 
            className="mt-4"
            onClick={() => { setSearchTerm(''); setSelectedCuisine('All'); }}
          >
            Clear Filters
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredRestaurants.map((restaurant, idx) => (
            <motion.div
              key={restaurant.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
            >
              <RestaurantCard restaurant={restaurant} />
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Restaurants;
