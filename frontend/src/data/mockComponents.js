export const pcComponents = [
  {
    id: 'cpu',
    name: 'CPU (Processor)',
    shortName: 'CPU',
    category: 'Core',
    description: 'Otak komputer yang menjalankan semua perintah dan perhitungan',
    fullDescription: 'Central Processing Unit (CPU) adalah komponen yang paling penting dalam komputer. CPU bertindak seperti otak manusia - ia menerima instruksi, memprosesnya, dan memberikan hasil. Semakin cepat CPU, semakin cepat komputer dapat menjalankan program dan game!',
    funFact: 'CPU modern dapat melakukan miliaran perhitungan dalam satu detik!',
    image: 'https://images.unsplash.com/photo-1568209865332-a15790aed756',
    icon: 'Cpu',
    color: 'from-blue-400 to-cyan-400'
  },
  {
    id: 'gpu',
    name: 'GPU (Kartu Grafis)',
    shortName: 'GPU',
    category: 'Core',
    description: 'Komponen khusus untuk menampilkan gambar dan video di layar',
    fullDescription: 'Graphics Processing Unit (GPU) adalah komponen yang bertanggung jawab menampilkan gambar di layarmu. GPU sangat penting untuk bermain game dengan grafis tinggi, mengedit video, atau membuat animasi 3D. GPU memiliki ribuan core kecil yang bekerja sama untuk membuat gambar yang indah!',
    funFact: 'GPU terbaik memiliki lebih dari 10.000 core untuk memproses gambar!',
    image: 'https://images.unsplash.com/photo-1602837385569-08ac19ec83af',
    icon: 'Monitor',
    color: 'from-purple-400 to-pink-400'
  },
  {
    id: 'ram',
    name: 'RAM (Memory)',
    shortName: 'RAM',
    category: 'Memory',
    description: 'Tempat penyimpanan sementara untuk program yang sedang berjalan',
    fullDescription: 'Random Access Memory (RAM) adalah memori jangka pendek komputer. Bayangkan RAM seperti meja kerja - semakin besar mejanya, semakin banyak buku dan alat tulis yang bisa kamu taruh di atas meja. RAM menyimpan data sementara dari program yang sedang kamu gunakan, dan akan hilang saat komputer dimatikan.',
    funFact: 'RAM bisa membaca dan menulis data ribuan kali lebih cepat dari hard disk!',
    image: 'https://images.unsplash.com/photo-1711887540402-9b259b7eca65',
    icon: 'MemoryStick',
    color: 'from-green-400 to-emerald-400'
  },
  {
    id: 'motherboard',
    name: 'Motherboard',
    shortName: 'Motherboard',
    category: 'Core',
    description: 'Papan utama yang menghubungkan semua komponen PC',
    fullDescription: 'Motherboard adalah "ibu" dari semua komponen. Ini adalah papan sirkuit besar yang menghubungkan CPU, RAM, GPU, dan semua komponen lainnya. Tanpa motherboard, komponen-komponen tidak bisa berkomunikasi satu sama lain. Motherboard juga menyediakan listrik untuk semua komponen.',
    funFact: 'Motherboard memiliki jalur kabel mikroskopis yang sangat kecil namun sangat presisi!',
    image: 'https://images.unsplash.com/photo-1591238372408-8b98667c0460',
    icon: 'CircuitBoard',
    color: 'from-orange-400 to-amber-400'
  },
  {
    id: 'storage',
    name: 'Storage (Penyimpanan)',
    shortName: 'Storage',
    category: 'Memory',
    description: 'Tempat menyimpan file, game, dan aplikasi secara permanen',
    fullDescription: 'Storage adalah tempat kamu menyimpan semua file, foto, video, dan game. Ada dua jenis utama: HDD (Hard Disk Drive) yang lebih murah tapi lebih lambat, dan SSD (Solid State Drive) yang lebih cepat tapi lebih mahal. Storage menyimpan data bahkan saat komputer dimatikan.',
    funFact: 'SSD bisa 10x lebih cepat dari HDD karena tidak memiliki bagian yang bergerak!',
    image: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b',
    icon: 'HardDrive',
    color: 'from-indigo-400 to-blue-400'
  },
  {
    id: 'psu',
    name: 'PSU (Power Supply)',
    shortName: 'PSU',
    category: 'Power',
    description: 'Sumber daya listrik untuk semua komponen PC',
    fullDescription: 'Power Supply Unit (PSU) adalah komponen yang memberikan listrik ke seluruh komputer. PSU mengubah listrik dari stop kontak (220V) menjadi voltase yang lebih rendah dan aman untuk komponen komputer. PSU yang bagus sangat penting untuk menjaga komputer tetap stabil dan aman.',
    funFact: 'PSU yang efisien bisa menghemat listrik dan mengurangi tagihan listrik!',
    image: 'https://images.unsplash.com/photo-1580927752452-89d86da3fa0a',
    icon: 'Zap',
    color: 'from-yellow-400 to-orange-400'
  },
  {
    id: 'monitor',
    name: 'Monitor',
    shortName: 'Monitor',
    category: 'Peripheral',
    description: 'Layar yang menampilkan output dari komputer',
    fullDescription: 'Monitor adalah layar yang menampilkan semua yang komputer kerjakan. Monitor modern memiliki berbagai ukuran, resolusi, dan refresh rate. Monitor gaming bisa menampilkan 144 gambar per detik atau lebih untuk pengalaman bermain yang smooth!',
    funFact: 'Monitor 4K memiliki lebih dari 8 juta pixel - itu 4x lebih banyak dari Full HD!',
    image: 'https://images.unsplash.com/photo-1514254519003-c1b5f35e9ea',
    icon: 'MonitorDot',
    color: 'from-teal-400 to-cyan-400'
  },
  {
    id: 'cooling',
    name: 'Cooling System',
    shortName: 'Cooling',
    category: 'Accessories',
    description: 'Sistem pendingin untuk menjaga suhu komponen tetap dingin',
    fullDescription: 'Sistem pendingin sangat penting untuk menjaga komponen tidak terlalu panas. Ada dua jenis utama: Air Cooling (menggunakan kipas) dan Water Cooling (menggunakan cairan). Komponen yang terlalu panas bisa rusak atau bekerja lebih lambat.',
    funFact: 'CPU bisa mencapai suhu 100°C jika tidak ada pendingin - itu lebih panas dari air mendidih!',
    image: 'https://images.pexels.com/photos/34301928/pexels-photo-34301928.jpeg',
    icon: 'Fan',
    color: 'from-cyan-400 to-blue-400'
  }
];

export const quizQuestions = [
  {
    id: 1,
    question: 'Komponen mana yang bertindak seperti "otak" komputer?',
    options: ['GPU', 'CPU', 'RAM', 'Hard Disk'],
    correctAnswer: 1,
    explanation: 'CPU (Central Processing Unit) adalah otak komputer yang memproses semua instruksi dan perhitungan.'
  },
  {
    id: 2,
    question: 'Apa fungsi utama GPU?',
    options: ['Menyimpan file', 'Menampilkan gambar di layar', 'Memberikan listrik', 'Mendinginkan komputer'],
    correctAnswer: 1,
    explanation: 'GPU (Graphics Processing Unit) bertanggung jawab untuk memproses dan menampilkan gambar di layar, terutama untuk game dan aplikasi grafis.'
  },
  {
    id: 3,
    question: 'RAM adalah memori yang...',
    options: ['Permanen', 'Sementara', 'Tidak perlu', 'Hanya untuk game'],
    correctAnswer: 1,
    explanation: 'RAM adalah memori sementara yang menyimpan data program yang sedang berjalan. Data akan hilang saat komputer dimatikan.'
  },
  {
    id: 4,
    question: 'Komponen apa yang menghubungkan semua bagian PC?',
    options: ['PSU', 'Motherboard', 'Case', 'Monitor'],
    correctAnswer: 1,
    explanation: 'Motherboard adalah papan sirkuit utama yang menghubungkan dan memungkinkan komunikasi antara semua komponen PC.'
  },
  {
    id: 5,
    question: 'Mana yang BUKAN jenis penyimpanan data?',
    options: ['HDD', 'SSD', 'RAM', 'USB Flash Drive'],
    correctAnswer: 2,
    explanation: 'RAM bukan penyimpanan permanen. RAM adalah memori kerja sementara. HDD, SSD, dan USB adalah penyimpanan permanen.'
  },
  {
    id: 6,
    question: 'Apa fungsi PSU?',
    options: ['Mendinginkan PC', 'Memberikan listrik', 'Menyimpan data', 'Menampilkan gambar'],
    correctAnswer: 1,
    explanation: 'PSU (Power Supply Unit) mengubah listrik dari stop kontak menjadi daya yang dapat digunakan oleh komponen PC.'
  },
  {
    id: 7,
    question: 'Monitor dengan refresh rate 144Hz berarti...',
    options: ['Berat 144 kg', 'Harga 144 juta', 'Menampilkan 144 gambar/detik', 'Ukuran 144 inch'],
    correctAnswer: 2,
    explanation: 'Refresh rate 144Hz berarti monitor dapat menampilkan 144 gambar per detik, membuat gerakan tampak lebih smooth.'
  },
  {
    id: 8,
    question: 'Kenapa sistem pendingin penting untuk PC?',
    options: ['Membuat PC lebih cepat', 'Mencegah komponen terlalu panas', 'Menghemat listrik', 'Membuat PC lebih ringan'],
    correctAnswer: 1,
    explanation: 'Sistem pendingin mencegah komponen terlalu panas (overheat) yang bisa menyebabkan kerusakan atau performa menurun.'
  }
];