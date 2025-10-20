import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Cpu, Home, List, Brain, Beaker, Info } from 'lucide-react';
import { motion } from 'framer-motion';

const Navbar = () => {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Beranda', icon: Home },
    { path: '/components', label: 'Komponen', icon: List },
    { path: '/quiz', label: 'Kuis', icon: Brain },
    { path: '/experiment', label: 'Eksperimen', icon: Beaker },
    { path: '/about', label: 'Tentang', icon: Info }
  ];

  return (
    <nav className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2">
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.5 }}
            >
              <Cpu className="w-8 h-8 text-white" />
            </motion.div>
            <span className="text-white font-bold text-xl hidden sm:block">PC Learner</span>
          </Link>

          <div className="flex space-x-1 sm:space-x-4">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link key={item.path} to={item.path}>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`flex items-center space-x-1 px-3 py-2 rounded-lg transition-all ${
                      isActive
                        ? 'bg-white text-purple-600 shadow-md'
                        : 'text-white hover:bg-white/20'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="text-sm font-medium hidden sm:inline">{item.label}</span>
                  </motion.div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;