import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, AlertCircle, RotateCcw, Sparkles } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import * as Icons from 'lucide-react';

const Experiment = () => {
  const components = [
    { id: 'cpu', name: 'CPU', icon: 'Cpu', color: 'bg-blue-500', placed: false },
    { id: 'gpu', name: 'GPU', icon: 'Monitor', color: 'bg-purple-500', placed: false },
    { id: 'ram', name: 'RAM', icon: 'MemoryStick', color: 'bg-green-500', placed: false },
    { id: 'motherboard', name: 'Motherboard', icon: 'CircuitBoard', color: 'bg-orange-500', placed: false },
    { id: 'storage', name: 'Storage', icon: 'HardDrive', color: 'bg-indigo-500', placed: false },
    { id: 'psu', name: 'PSU', icon: 'Zap', color: 'bg-yellow-500', placed: false },
    { id: 'cooling', name: 'Cooling', icon: 'Fan', color: 'bg-cyan-500', placed: false },
  ];

  const [availableComponents, setAvailableComponents] = useState(components);
  const [placedComponents, setPlacedComponents] = useState([]);
  const [draggedItem, setDraggedItem] = useState(null);
  const [isComplete, setIsComplete] = useState(false);

  const handleDragStart = (component) => {
    setDraggedItem(component);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    if (draggedItem) {
      setPlacedComponents([...placedComponents, draggedItem]);
      setAvailableComponents(availableComponents.filter(c => c.id !== draggedItem.id));
      setDraggedItem(null);

      if (availableComponents.length === 1) {
        setIsComplete(true);
      }
    }
  };

  const handleClick = (component) => {
    setPlacedComponents([...placedComponents, component]);
    setAvailableComponents(availableComponents.filter(c => c.id !== component.id));

    if (availableComponents.length === 1) {
      setIsComplete(true);
    }
  };

  const handleReset = () => {
    setAvailableComponents(components);
    setPlacedComponents([]);
    setIsComplete(false);
    setDraggedItem(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-12 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto"
      >
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Eksperimen Virtual
          </h1>
          <p className="text-xl text-gray-600">
            Rakit PC virtual-mu dengan drag & drop atau klik komponen!
          </p>
        </div>

        {isComplete && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-8"
          >
            <Card className="bg-gradient-to-r from-green-400 to-emerald-500 border-none shadow-2xl">
              <CardContent className="flex items-center justify-center py-8 text-white">
                <CheckCircle2 className="w-12 h-12 mr-4" />
                <div>
                  <h2 className="text-3xl font-bold mb-2">Selamat! PC-mu Selesai Dirakit!</h2>
                  <p className="text-lg opacity-90">Kamu berhasil merakit semua komponen PC dengan benar!</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Available Components */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <Card className="shadow-xl">
              <CardHeader>
                <CardTitle className="text-2xl flex items-center">
                  <Sparkles className="w-6 h-6 mr-2 text-purple-500" />
                  Komponen Tersedia
                  <Badge className="ml-4">{availableComponents.length} tersisa</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {availableComponents.length === 0 ? (
                  <div className="text-center py-12 text-gray-400">
                    <AlertCircle className="w-16 h-16 mx-auto mb-4" />
                    <p className="text-lg">Semua komponen sudah dipasang!</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-4">
                    {availableComponents.map((component, index) => {
                      const Icon = Icons[component.icon];
                      return (
                        <motion.div
                          key={component.id}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: index * 0.05 }}
                          draggable
                          onDragStart={() => handleDragStart(component)}
                          onClick={() => handleClick(component)}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className={`${component.color} p-6 rounded-xl cursor-move shadow-lg hover:shadow-2xl transition-all`}
                        >
                          <div className="text-white text-center">
                            {Icon && <Icon className="w-12 h-12 mx-auto mb-3" />}
                            <p className="font-bold text-lg">{component.name}</p>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* PC Case - Drop Zone */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <Card
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              className={`shadow-xl border-4 border-dashed transition-all ${
                draggedItem ? 'border-purple-500 bg-purple-50' : 'border-gray-300'
              }`}
            >
              <CardHeader>
                <CardTitle className="text-2xl flex items-center">
                  <img
                    src="https://images.unsplash.com/photo-1591238372408-8b98667c0460"
                    alt="PC Case"
                    className="w-8 h-8 rounded mr-2 object-cover"
                  />
                  PC Case
                  <Badge className="ml-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white">
                    {placedComponents.length}/{components.length}
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="min-h-96">
                {placedComponents.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-gray-400 py-12">
                    <motion.div
                      animate={{ y: [0, -10, 0] }}
                      transition={{ repeat: Infinity, duration: 2 }}
                    >
                      <AlertCircle className="w-20 h-20 mb-4" />
                    </motion.div>
                    <p className="text-xl font-semibold text-center">
                      Drag & drop atau klik komponen di sini
                    </p>
                    <p className="text-sm mt-2 text-center">Mulai rakit PC-mu!</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-4">
                    <AnimatePresence>
                      {placedComponents.map((component, index) => {
                        const Icon = Icons[component.icon];
                        return (
                          <motion.div
                            key={component.id}
                            initial={{ opacity: 0, scale: 0, rotate: -180 }}
                            animate={{ opacity: 1, scale: 1, rotate: 0 }}
                            exit={{ opacity: 0, scale: 0 }}
                            transition={{ type: 'spring', stiffness: 200 }}
                            className={`${component.color} p-6 rounded-xl shadow-lg relative`}
                          >
                            <div className="text-white text-center">
                              {Icon && <Icon className="w-10 h-10 mx-auto mb-2" />}
                              <p className="font-bold">{component.name}</p>
                            </div>
                            <motion.div
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              className="absolute -top-2 -right-2 bg-green-500 rounded-full p-1"
                            >
                              <CheckCircle2 className="w-5 h-5 text-white" />
                            </motion.div>
                          </motion.div>
                        );
                      })}
                    </AnimatePresence>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-8 text-center"
        >
          <Button
            onClick={handleReset}
            variant="outline"
            className="border-2 border-purple-500 text-purple-600 hover:bg-purple-50 px-8 py-6 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all"
          >
            <RotateCcw className="mr-2 w-5 h-5" />
            Mulai Ulang
          </Button>
        </motion.div>

        {/* Instructions */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-8"
        >
          <Card className="bg-gradient-to-r from-blue-100 to-purple-100 border-none shadow-lg">
            <CardHeader>
              <CardTitle className="text-xl">Cara Bermain</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start">
                  <span className="font-bold mr-2 text-purple-600">1.</span>
                  <span>Drag komponen dari kolom kiri ke PC Case di kanan (atau cukup klik komponen)</span>
                </li>
                <li className="flex items-start">
                  <span className="font-bold mr-2 text-purple-600">2.</span>
                  <span>Pasang semua 7 komponen untuk menyelesaikan eksperimen</span>
                </li>
                <li className="flex items-start">
                  <span className="font-bold mr-2 text-purple-600">3.</span>
                  <span>Klik "Mulai Ulang" untuk mencoba lagi</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Experiment;