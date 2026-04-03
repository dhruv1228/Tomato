import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Calendar, Clock, Users } from 'lucide-react';
import ReservationForm from '../components/forms/ReservationForm';

// Dummy list of restaurants accepting reservations
const RESTAURANT_OPTIONS = [
  { id: '1', name: 'Burger Joint', type: 'Casual Dining' },
  { id: '2', name: 'Sushi Master', type: 'Fine Dining' },
  { id: '3', name: 'Pizza Express', type: 'Family Style' },
];

const Reservations = () => {
  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4">Book a Table</h1>
        <p className="text-xl text-gray-500 max-w-2xl mx-auto">
          Skip the line and reserve your spot at the best restaurants in town.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Left Side: Information */}
        <div className="lg:w-1/2 space-y-8">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="prose dark:prose-invert max-w-none"
          >
            <h3 className="text-2xl font-bold mb-4">How it works</h3>
            <div className="space-y-6">
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-1">1. Choose a Restaurant</h4>
                  <p className="text-gray-600 dark:text-gray-400 m-0">Browse through our curated list of partner restaurants and select your favorite.</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center shrink-0">
                  <Calendar size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-1">2. Pick a Date & Time</h4>
                  <p className="text-gray-600 dark:text-gray-400 m-0">Select an available slot that works best for you and your party.</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center shrink-0">
                  <Users size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-1">3. Confirm Details</h4>
                  <p className="text-gray-600 dark:text-gray-400 m-0">Provide party size and any special requests to finalize your booking.</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Promotional Box */}
          <div className="bg-gradient-to-r from-primary to-primary-hover rounded-2xl p-8 text-white shadow-xl">
            <h4 className="text-xl font-bold mb-2">Special Offer!</h4>
            <p className="mb-4 opacity-90">Book a table for 4 or more and get a complimentary dessert on your first reservation.</p>
            <span className="text-sm border border-white/30 bg-white/10 px-3 py-1 rounded-full backdrop-blur-sm">
              Use Code: SWEETDINE
            </span>
          </div>
        </div>

        {/* Right Side: Form */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:w-1/2"
        >
          <div className="bg-surface border border-border rounded-3xl p-6 md:p-8 shadow-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -mr-16 -mt-16" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -ml-16 -mb-16" />
            
            <div className="relative z-10">
              <h2 className="text-2xl font-bold mb-6">Reservation Details</h2>
              
              <div className="mb-6">
                <label className="block text-sm font-medium text-foreground mb-1">
                  Select Restaurant
                </label>
                <select className="w-full flex h-10 rounded-md border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors">
                  <option value="">Select a restaurant...</option>
                  {RESTAURANT_OPTIONS.map(rest => (
                    <option key={rest.id} value={rest.id}>{rest.name} - {rest.type}</option>
                  ))}
                </select>
              </div>

              <div className="border-t border-border pt-6 mt-6">
                <ReservationForm />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Reservations;
