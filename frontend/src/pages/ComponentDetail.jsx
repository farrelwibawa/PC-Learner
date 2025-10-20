import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Lightbulb } from 'lucide-react';
import { pcComponents } from '../data/mockComponents';
import * as Icons from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';

const ComponentDetail = () => {
  const { id } = useParams();
  const component = pcComponents.find(c => c.id === id);

  if (!component) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Komponen tidak ditemukan</h1>
          <Link to="/components">
            <Button>Kembali ke Daftar Komponen</Button>
          </Link>
        </div>
      </div>
    );
  }

  const Icon = Icons[component.icon];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-12 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-5xl mx-auto"
      >
        <Link to="/components">
          <Button variant="ghost" className="mb-6 hover:bg-purple-100">
            <ArrowLeft className="mr-2 w-4 h-4" />
            Kembali ke Daftar
          </Button>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="overflow-hidden shadow-2xl">
              <div className="relative h-96">
                <img
                  src={component.image}
                  alt={component.name}
                  className="w-full h-full object-cover"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${component.color} opacity-20`}></div>
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col justify-center"
          >
            <div className="flex items-center space-x-4 mb-4">
              <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${component.color} flex items-center justify-center shadow-lg`}>
                {Icon && <Icon className="w-8 h-8 text-white" />}
              </div>
              <Badge className="text-sm px-4 py-1">{component.category}</Badge>
            </div>

            <h1 className="text-5xl font-bold mb-4 text-gray-800">{component.name}</h1>
            <p className="text-xl text-gray-600 mb-6">{component.description}</p>

            <Card className={`bg-gradient-to-br ${component.color} bg-opacity-10 border-none shadow-lg`}>
              <CardHeader>
                <CardTitle className="flex items-center text-2xl">
                  <Lightbulb className="w-6 h-6 mr-2 text-yellow-500" />
                  Fakta Menarik
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg text-gray-700">{component.funFact}</p>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="shadow-xl">
            <CardHeader>
              <CardTitle className="text-3xl">Penjelasan Lengkap</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg text-gray-700 leading-relaxed">{component.fullDescription}</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-8 text-center"
        >
          <Link to="/quiz">
            <Button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-6 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all">
              Uji Pengetahuanmu dengan Kuis
            </Button>
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default ComponentDetail;