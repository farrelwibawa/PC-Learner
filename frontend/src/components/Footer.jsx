import React from 'react';
import { Heart, Github, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-gray-800 to-gray-900 text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-bold mb-3">PC Learner</h3>
            <p className="text-gray-300 text-sm">
              Platform edukasi interaktif untuk belajar hardware PC dengan cara yang menyenangkan!
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-3">Menu Cepat</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><a href="/" className="hover:text-white transition-colors">Beranda</a></li>
              <li><a href="/components" className="hover:text-white transition-colors">Daftar Komponen</a></li>
              <li><a href="/quiz" className="hover:text-white transition-colors">Kuis Interaktif</a></li>
              <li><a href="/experiment" className="hover:text-white transition-colors">Eksperimen Virtual</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-3">Kontak</h3>
            <div className="flex space-x-4">
              <a href="mailto:info@pclearner.com" className="text-gray-300 hover:text-white transition-colors">
                <Mail className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors">
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-sm text-gray-400">
          <p className="flex items-center justify-center space-x-2">
            <span>Dibuat dengan</span>
            <Heart className="w-4 h-4 text-red-500 fill-current" />
            <span>untuk anak-anak Indonesia</span>
          </p>
          <p className="mt-2">&copy; 2025 PC Learner. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;