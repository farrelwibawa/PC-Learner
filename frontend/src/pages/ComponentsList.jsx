import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { pcComponents } from '../data/mockComponents';
import * as Icons from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';

const ComponentsList = () => {
  const categories = {
    Core: pcComponents.filter(c => c.category === 'Core'),
    Memory: pcComponents.filter(c => c.category === 'Memory'),
    Power: pcComponents.filter(c => c.category === 'Power'),
    Peripheral: pcComponents.filter(c => c.category === 'Peripheral'),
    Accessories: pcComponents.filter(c => c.category === 'Accessories')
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-12 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto"
      >
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Komponen PC
          </h1>
          <p className="text-xl text-gray-600">
            Kenali setiap bagian penting dari komputer
          </p>
        </div>

        {Object.entries(categories).map(([category, components], categoryIndex) => {
          if (components.length === 0) return null;
          
          return (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: categoryIndex * 0.1 }}
              className="mb-12"
            >
              <h2 className="text-3xl font-bold mb-6 text-gray-800">{category}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {components.map((component, index) => {
                  const Icon = Icons[component.icon];
                  return (
                    <motion.div
                      key={component.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: (categoryIndex * 0.1) + (index * 0.05) }}
                      whileHover={{ scale: 1.05, y: -5 }}
                    >
                      <Link to={`/components/${component.id}`}>
                        <Card className="h-full cursor-pointer hover:shadow-2xl transition-all border-2 hover:border-purple-300 overflow-hidden group">
                          <div className="relative h-48 overflow-hidden">
                            <img
                              src={component.image}
                              alt={component.name}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                            />
                            <div className={`absolute inset-0 bg-gradient-to-t ${component.color} opacity-30 group-hover:opacity-20 transition-opacity`}></div>
                          </div>
                          <CardHeader>
                            <div className="flex items-center justify-between">
                              <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${component.color} flex items-center justify-center`}>
                                {Icon && <Icon className="w-6 h-6 text-white" />}
                              </div>
                              <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-purple-600 group-hover:translate-x-1 transition-all" />
                            </div>
                            <CardTitle className="text-2xl mt-4">{component.name}</CardTitle>
                            <CardDescription className="text-base">{component.description}</CardDescription>
                          </CardHeader>
                        </Card>
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
};

export default ComponentsList;