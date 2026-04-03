import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { ShoppingBag, Moon, Sun, Menu, X, User } from 'lucide-react';
import { toggleTheme } from '../store/slices/themeSlice';
import CartSidebar from './ui/CartSidebar';

const Navbar = () => {
  const dispatch = useDispatch();
  const theme = useSelector((state) => state.theme.theme);
  const cartTotalQuantity = useSelector((state) => state.cart.totalQuantity);
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <>
      <nav className="fixed w-full z-40 glass h-16 flex items-center transition-all duration-300">
        <div className="container mx-auto px-4 flex justify-between items-center h-full">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2" onClick={() => setIsMobileMenuOpen(false)}>
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl leading-none">S</span>
            </div>
            <span className="text-xl font-bold tracking-tight text-foreground">SmartDine</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6 font-medium text-sm">
            <Link to="/" className="text-foreground/80 hover:text-primary transition-colors">Home</Link>
            <Link to="/restaurants" className="text-foreground/80 hover:text-primary transition-colors">Restaurants</Link>
            <Link to="/reservations" className="text-foreground/80 hover:text-primary transition-colors">Reservations</Link>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 md:gap-4">
            <button
              onClick={() => dispatch(toggleTheme())}
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors text-foreground/80"
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 rounded-full hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors text-foreground/80"
              aria-label="Open Cart"
            >
              <ShoppingBag size={20} />
              {cartTotalQuantity > 0 && (
                <span className="absolute top-0 right-0 bg-primary text-white text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center animate-in zoom-in">
                  {cartTotalQuantity}
                </span>
              )}
            </button>

            {isAuthenticated ? (
              <Link to="/dashboard" className="hidden md:flex items-center gap-2 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors">
                <User size={20} />
              </Link>
            ) : (
              <Link to="/login" className="hidden md:block px-4 py-2 bg-primary text-white rounded-lg text-sm font-semibold hover:bg-primary-hover transition-colors shadow-sm">
                Login
              </Link>
            )}

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 top-16 z-30 bg-background md:hidden animate-in slide-in-from-top-2 border-t border-border">
          <div className="flex flex-col p-4 gap-4 text-lg font-medium">
            <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="p-3 border-b border-border text-foreground hover:text-primary">Home</Link>
            <Link to="/restaurants" onClick={() => setIsMobileMenuOpen(false)} className="p-3 border-b border-border text-foreground hover:text-primary">Restaurants</Link>
            <Link to="/reservations" onClick={() => setIsMobileMenuOpen(false)} className="p-3 border-b border-border text-foreground hover:text-primary">Reservations</Link>
            
            <div className="mt-4 flex gap-4">
              {isAuthenticated ? (
                <Link to="/dashboard" onClick={() => setIsMobileMenuOpen(false)} className="flex-1 text-center py-3 bg-primary/10 text-primary rounded-xl font-bold">
                  Dashboard
                </Link>
              ) : (
                <>
                  <Link to="/login" onClick={() => setIsMobileMenuOpen(false)} className="flex-1 text-center py-3 border border-border rounded-xl font-bold">
                    Login
                  </Link>
                  <Link to="/register" onClick={() => setIsMobileMenuOpen(false)} className="flex-1 text-center py-3 bg-primary text-white rounded-xl font-bold">
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Cart Sidebar */}
      <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
};

export default Navbar;
