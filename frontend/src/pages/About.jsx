import React from 'react';
import { motion } from 'framer-motion';
import { Target, Heart, BookOpen, Sparkles } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';

const About = () => {
  const benefits = [
    {
      icon: Target,
      title: 'Tujuan Kami',
      description: 'Membuat pembelajaran hardware PC menjadi mudah, menyenangkan, dan interaktif untuk anak-anak Indonesia usia 10-15 tahun.',
      color: 'from-blue-400 to-cyan-400'
    },
    {
      icon: Heart,
      title: 'Dibuat dengan Cinta',
      description: 'Platform ini dibuat dengan semangat untuk membantu generasi muda memahami teknologi komputer sejak dini.',
      color: 'from-pink-400 to-rose-400'
    },
    {
      icon: BookOpen,
      title: 'Metode Belajar',
      description: 'Menggunakan pendekatan visual, interaktif, dan gamifikasi untuk membuat belajar lebih efektif dan menarik.',
      color: 'from-purple-400 to-indigo-400'
    },
    {
      icon: Sparkles,
      title: 'Manfaat Belajar',
      description: 'Memahami hardware PC membantu kamu membuat keputusan yang tepat saat membeli atau merakit komputer sendiri.',
      color: 'from-green-400 to-emerald-400'
    }
  ];

  const features = [
    'Penjelasan sederhana tentang setiap komponen PC',
    'Gambar dan ilustrasi yang menarik',
    'Kuis interaktif untuk menguji pemahaman',
    'Eksperimen virtual drag-and-drop',
    'Fakta menarik tentang hardware',
    'Navigasi yang mudah dan ramah anak'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-12 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto"
      >
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent"
          >
            Apa itu PC Learner?
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-2xl text-gray-600 max-w-3xl mx-auto"
          >
            Platform edukasi interaktif untuk belajar hardware PC dengan cara yang menyenangkan!
          </motion.p>
        </div>

        {/* Hero Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="mb-16"
        >
          <Card className="overflow-hidden shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1570215171655-49dc3fa810b2"
              alt="Learning PC Hardware"
              className="w-full h-96 object-cover"
            />
          </Card>
        </motion.div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                whileHover={{ y: -5 }}
              >
                <Card className="h-full shadow-lg hover:shadow-2xl transition-all">
                  <CardHeader>
                    <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${benefit.color} flex items-center justify-center mb-4`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <CardTitle className="text-2xl">{benefit.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-lg text-gray-700 leading-relaxed">{benefit.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Features Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-16"
        >
          <Card className="shadow-2xl">
            <CardHeader>
              <CardTitle className="text-3xl text-center">Fitur-Fitur PC Learner</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {features.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + (index * 0.1) }}
                    className="flex items-start space-x-3 bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-lg"
                  >
                    <div className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-full p-1 flex-shrink-0">
                      <div className="bg-white rounded-full w-2 h-2"></div>
                    </div>
                    <p className="text-gray-700 text-lg">{feature}</p>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Mission Statement */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <Card className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 border-none shadow-2xl">
            <CardContent className="py-12 px-8 text-center text-white">
              <h2 className="text-4xl font-bold mb-6">Misi Kami</h2>
              <p className="text-xl leading-relaxed max-w-4xl mx-auto">
                Kami percaya bahwa setiap anak berhak memahami teknologi yang mereka gunakan setiap hari. 
                Dengan memahami hardware PC, anak-anak dapat membuat keputusan yang lebih baik, 
                merawat perangkat mereka dengan benar, dan bahkan terinspirasi untuk berkarir di bidang teknologi. 
                PC Learner hadir untuk membuat pembelajaran ini mudah, menyenangkan, dan dapat diakses oleh semua anak Indonesia.
              </p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Why Learn Hardware */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="mt-16"
        >
          <h2 className="text-4xl font-bold text-center mb-8 text-gray-800">Kenapa Harus Belajar Hardware PC?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="shadow-lg hover:shadow-xl transition-all">
              <CardContent className="pt-6">
                <div className="text-5xl mb-4 text-center">💡</div>
                <h3 className="text-xl font-bold mb-3 text-center">Membuat Keputusan Tepat</h3>
                <p className="text-gray-600 text-center">
                  Memahami spesifikasi saat membeli laptop atau PC baru
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-lg hover:shadow-xl transition-all">
              <CardContent className="pt-6">
                <div className="text-5xl mb-4 text-center">🔧</div>
                <h3 className="text-xl font-bold mb-3 text-center">Upgrade Sendiri</h3>
                <p className="text-gray-600 text-center">
                  Bisa upgrade RAM, SSD, atau komponen lain tanpa bantuan teknisi
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-lg hover:shadow-xl transition-all">
              <CardContent className="pt-6">
                <div className="text-5xl mb-4 text-center">🎮</div>
                <h3 className="text-xl font-bold mb-3 text-center">Gaming & Productivity</h3>
                <p className="text-gray-600 text-center">
                  Tahu komponen mana yang penting untuk gaming atau editing
                </p>
              </CardContent>
            </Card>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default About;