import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { ShoppingBag, CalendarDays, LogOut, Package, ArrowRight, User as UserIcon } from 'lucide-react';
import { logout } from '../store/slices/authSlice';
import Button from '../components/ui/Button';

// Dummy User details
const MOCK_ORDERS = [
  { id: '#SMD-49210', restaurant: 'Burger Joint', date: '2026-03-10', status: 'Delivered', total: 24.99, items: 2 },
  { id: '#SMD-51922', restaurant: 'Sushi Master', date: '2026-03-08', status: 'Delivered', total: 42.50, items: 3 },
  { id: '#SMD-88219', restaurant: 'Pizza Express', date: '2026-03-12', status: 'Processing', total: 32.00, items: 2 }
];

const MOCK_RESERVATIONS = [
  { id: 'R-7721', restaurant: 'Burger Joint', date: '2026-03-15', time: '19:30', guests: 2, status: 'Confirmed' },
  { id: 'R-8192', restaurant: 'Sushi Master', date: '2026-03-20', time: '20:00', guests: 4, status: 'Pending' }
];

const UserDashboard = () => {
  const [activeTab, setActiveTab] = useState('orders');
  const user = useSelector(state => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold mb-4">You are not logged in</h2>
        <Button onClick={() => navigate('/login')}>Login to View Dashboard</Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar */}
        <div className="md:w-64 shrink-0">
          <div className="bg-surface rounded-2xl border border-border p-6 shadow-sm sticky top-24">
            <div className="flex items-center gap-4 mb-6 border-b border-border pb-6">
              <div className="w-14 h-14 bg-primary/10 text-primary rounded-full flex items-center justify-center">
                <UserIcon size={24} />
              </div>
              <div>
                <h3 className="font-bold text-lg leading-tight">{user.name}</h3>
                <p className="text-sm text-gray-500 truncate max-w-[120px]">{user.email}</p>
              </div>
            </div>

            <nav className="space-y-2">
              <button
                onClick={() => setActiveTab('orders')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                  activeTab === 'orders' ? 'bg-primary text-white shadow-md' : 'hover:bg-gray-100 dark:hover:bg-slate-800 text-foreground'
                }`}
              >
                <ShoppingBag size={18} />
                <span className="font-semibold">Order History</span>
              </button>
              <button
                onClick={() => setActiveTab('reservations')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                  activeTab === 'reservations' ? 'bg-primary text-white shadow-md' : 'hover:bg-gray-100 dark:hover:bg-slate-800 text-foreground'
                }`}
              >
                <CalendarDays size={18} />
                <span className="font-semibold">Reservations</span>
              </button>
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors mt-4"
              >
                <LogOut size={18} />
                <span className="font-semibold">Logout</span>
              </button>
            </nav>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1">
          <h1 className="text-3xl font-bold font-heading mb-6">
            {activeTab === 'orders' ? 'Your Orders' : 'Your Reservations'}
          </h1>
          
          <div className="bg-surface rounded-2xl border border-border overflow-hidden shadow-sm">
            {activeTab === 'orders' && (
              <div className="divide-y divide-border">
                {MOCK_ORDERS.map((order, idx) => (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    key={order.id}
                    className="p-6 hover:bg-gray-50 dark:hover:bg-slate-800/50 transition-colors group flex flex-col sm:flex-row gap-4 items-center justify-between"
                  >
                    <div className="flex items-center gap-4 w-full sm:w-auto">
                      <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center shrink-0">
                        <Package size={24} />
                      </div>
                      <div>
                        <h4 className="font-bold text-lg">{order.restaurant}</h4>
                        <div className="flex items-center gap-3 text-sm text-gray-500">
                          <span>{order.id}</span>
                          <span className="w-1 h-1 bg-gray-300 rounded-full" />
                          <span>{order.date}</span>
                          <span className="w-1 h-1 bg-gray-300 rounded-full" />
                          <span>{order.items} items</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between w-full sm:w-auto gap-6 mt-4 sm:mt-0">
                      <div className="text-right flex-1 sm:flex-none">
                        <div className="font-bold text-lg">${order.total.toFixed(2)}</div>
                        <div className={`text-xs font-semibold px-2 py-1 rounded w-max ml-auto mt-1 ${
                          order.status === 'Delivered' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
                        }`}>
                          {order.status}
                        </div>
                      </div>
                      <Button variant="outline" size="sm" className="shrink-0 hidden sm:flex">
                        Reorder <ArrowRight size={14} className="ml-1" />
                      </Button>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {activeTab === 'reservations' && (
              <div className="divide-y divide-border">
                {MOCK_RESERVATIONS.map((res, idx) => (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    key={res.id}
                    className="p-6 hover:bg-gray-50 dark:hover:bg-slate-800/50 transition-colors group flex flex-col sm:flex-row gap-4 justify-between items-center"
                  >
                    <div className="w-full sm:w-auto">
                      <h4 className="font-bold text-lg mb-1">{res.restaurant}</h4>
                      <p className="text-sm text-gray-500">Booking ID: <span className="font-mono bg-gray-100 dark:bg-slate-700 px-1 py-0.5 rounded">{res.id}</span></p>
                    </div>
                    
                    <div className="flex flex-wrap gap-4 w-full sm:w-auto mt-2 sm:mt-0 border-t border-border sm:border-0 pt-4 sm:pt-0">
                      <div className="bg-surface border border-border rounded-lg px-4 py-2 text-center flex-1 sm:flex-none">
                        <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Date</p>
                        <p className="font-bold">{res.date}</p>
                      </div>
                      <div className="bg-surface border border-border rounded-lg px-4 py-2 text-center flex-1 sm:flex-none">
                        <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Time</p>
                        <p className="font-bold">{res.time}</p>
                      </div>
                      <div className="bg-surface border border-border rounded-lg px-4 py-2 text-center flex-1 sm:flex-none">
                        <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Guests</p>
                        <p className="font-bold">{res.guests}</p>
                      </div>
                      
                      <div className={`rounded-lg px-4 py-2 text-center flex-1 sm:flex-none flex flex-col justify-center border ${
                          res.status === 'Confirmed' ? 'border-green-200 bg-green-50 text-green-700 dark:bg-green-900/20 dark:border-green-800' : 'border-yellow-200 bg-yellow-50 text-yellow-700 dark:bg-yellow-900/20 dark:border-yellow-800'
                        }`}>
                          <p className="text-xs opacity-80 uppercase tracking-wider font-semibold">Status</p>
                          <p className="font-bold text-sm tracking-wide">{res.status}</p>
                      </div>
                    </div>
                    
                    {res.status !== 'Confirmed' && (
                      <Button variant="ghost" className="text-red-500 hover:text-red-600 hover:bg-red-50 mt-4 justify-center w-full sm:w-auto sm:hidden">
                        Cancel Booking
                      </Button>
                    )}
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
