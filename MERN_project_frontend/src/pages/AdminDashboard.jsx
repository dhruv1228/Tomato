import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { LayoutDashboard, Users, Store, DollarSign, Calendar, TrendingUp } from 'lucide-react';
import Button from '../components/ui/Button';

const STATS = [
  { label: 'Total Revenue', value: '₹12,450', icon: <DollarSign size={20} className="text-green-500" />, change: '+12.5%' },
  { label: 'Active Orders', value: '45', icon: <Store size={20} className="text-blue-500" />, change: '+5.2%' },
  { label: 'Total Users', value: '1,240', icon: <Users size={20} className="text-purple-500" />, change: '+18.1%' },
  { label: 'Reservations', value: '28', icon: <Calendar size={20} className="text-orange-500" />, change: '-2.4%' },
];

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="min-h-screen bg-surface dark:bg-slate-900 border-t border-border mt-16 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-background border-r border-border hidden md:block">
        <div className="p-6">
          <h2 className="text-xl font-bold font-heading">Admin Panel</h2>
        </div>
        <nav className="space-y-1 px-4">
          {[
            { id: 'overview', label: 'Overview', icon: <LayoutDashboard size={18} /> },
            { id: 'restaurants', label: 'Restaurants', icon: <Store size={18} /> },
            { id: 'orders', label: 'Orders', icon: <DollarSign size={18} /> },
            { id: 'reservations', label: 'Reservations', icon: <Calendar size={18} /> },
            { id: 'users', label: 'Users', icon: <Users size={18} /> },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                activeTab === item.id 
                  ? 'bg-primary/10 text-primary font-semibold' 
                  : 'text-gray-500 hover:bg-gray-100 dark:hover:bg-slate-800'
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold font-heading mb-1 text-foreground">Dashboard Overview</h1>
            <p className="text-gray-500 text-sm">Welcome back, Admin</p>
          </div>
          <Button variant="outline">Download Report</Button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-background rounded-xl p-6 border border-border shadow-sm flex items-start justify-between"
            >
              <div>
                <p className="text-sm text-gray-500 mb-1">{stat.label}</p>
                <h3 className="text-2xl font-bold text-foreground">{stat.value}</h3>
              </div>
              <div className="w-10 h-10 rounded-full bg-surface dark:bg-slate-800 flex items-center justify-center shrink-0">
                {stat.icon}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Recent Activity Table */}
        <div className="bg-background rounded-xl border border-border overflow-hidden shadow-sm">
          <div className="p-6 border-b border-border flex justify-between items-center">
            <h3 className="font-bold text-lg flex items-center gap-2">
              <TrendingUp size={20} className="text-primary" />
              Recent Orders
            </h3>
            <button className="text-sm font-semibold text-primary">View All</button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface dark:bg-slate-800/50 text-gray-500 text-sm">
                  <th className="p-4 font-semibold">Order ID</th>
                  <th className="p-4 font-semibold">Customer</th>
                  <th className="p-4 font-semibold">Restaurant</th>
                  <th className="p-4 font-semibold">Amount</th>
                  <th className="p-4 font-semibold text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-sm">
                {[
                  { id: '#1234', customer: 'John Doe', restaurant: 'Burger Joint', amount: '₹24.99', status: 'Completed' },
                  { id: '#1235', customer: 'Jane Smith', restaurant: 'Sushi Master', amount: '₹45.50', status: 'Processing' },
                  { id: '#1236', customer: 'Bob Johnson', restaurant: 'Pizza Express', amount: '₹32.00', status: 'Pending' },
                  { id: '#1237', customer: 'Alice Brown', restaurant: 'Taco Fiesta', amount: '₹18.75', status: 'Completed' },
                ].map((row) => (
                  <tr key={row.id} className="hover:bg-gray-50 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="p-4 font-medium text-foreground">{row.id}</td>
                    <td className="p-4 text-gray-600 dark:text-gray-400">{row.customer}</td>
                    <td className="p-4 text-gray-600 dark:text-gray-400">{row.restaurant}</td>
                    <td className="p-4 font-medium text-foreground">{row.amount}</td>
                    <td className="p-4 text-right">
                      <span className={`px-2 py-1 rounded text-xs font-semibold ${
                        row.status === 'Completed' ? 'bg-green-100 text-green-700' :
                        row.status === 'Processing' ? 'bg-blue-100 text-blue-700' :
                        'bg-yellow-100 text-yellow-700'
                      }`}>
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
