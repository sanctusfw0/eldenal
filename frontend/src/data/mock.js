// Mock data for Elden-al marketplace

export const categories = [
  { id: 1, name: 'Elektronik', icon: 'Smartphone', count: 156 },
  { id: 2, name: 'Giyim & Aksesuar', icon: 'Shirt', count: 243 },
  { id: 3, name: 'Ev & Bahçe', icon: 'Home', count: 187 },
  { id: 4, name: 'Mobilya', icon: 'Armchair', count: 92 },
  { id: 5, name: 'Araç Gereçleri', icon: 'Car', count: 78 },
  { id: 6, name: 'Spor & Hobi', icon: 'Dumbbell', count: 134 },
  { id: 7, name: 'Kitap & Medya', icon: 'Book', count: 267 },
  { id: 8, name: 'Diğer', icon: 'Package', count: 89 }
];

export const products = [
  {
    id: 1,
    title: 'iPhone 13 Pro - Temiz Durumda',
    price: 28500,
    category: 'Elektronik',
    location: 'İstanbul, Kadıköy',
    image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=300&fit=crop',
    seller: {
      name: 'Mehmet Yılmaz',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
      phone: '0532 123 45 67',
      rating: 4.8
    },
    condition: 'İyi Durumda',
    description: 'Hiçbir problemi yok, sadece küçük kullanım izleri mevcut. Orijinal kutu ve aksesuarlarıyla birlikte.',
    images: [
      'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop'
    ],
    createdAt: '2025-01-15'
  },
  {
    id: 2,
    title: 'Vintage Deri Ceket - Erkek',
    price: 450,
    category: 'Giyim & Aksesuar',
    location: 'Ankara, Çankaya',
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=300&fit=crop',
    seller: {
      name: 'Ayşe Demir',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',
      phone: '0505 987 65 43',
      rating: 4.9
    },
    condition: 'Çok İyi',
    description: 'Orijinal deri ceket, sadece birkaç kez giyildi. M beden.',
    images: [
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=300&fit=crop'
    ],
    createdAt: '2025-01-14'
  },
  {
    id: 3,
    title: 'MacBook Air M2 - 256GB',
    price: 22000,
    category: 'Elektronik',
    location: 'İzmir, Alsancak',
    image: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400&h=300&fit=crop',
    seller: {
      name: 'Can Özkan',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
      phone: '0542 111 22 33',
      rating: 4.7
    },
    condition: 'Mükemmel',
    description: 'Sıfır ayarında, sadece ofis kullanımı. Garantisi devam ediyor.',
    images: [
      'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400&h=300&fit=crop'
    ],
    createdAt: '2025-01-13'
  },
  {
    id: 4,
    title: 'Antika Ahşap Masa',
    price: 1200,
    category: 'Mobilya',
    location: 'Bursa, Nilüfer',
    image: 'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&h=300&fit=crop',
    seller: {
      name: 'Fatma Kaya',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
      phone: '0533 444 55 66',
      rating: 4.6
    },
    condition: 'İyi Durumda',
    description: 'Restorasyon yapılmış, çok şık duruyor.',
    images: [
      'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&h=300&fit=crop'
    ],
    createdAt: '2025-01-12'
  },
  {
    id: 5,
    title: 'Nike Air Max 270 - 42 Numara',
    price: 650,
    category: 'Spor & Hobi',
    location: 'Antalya, Muratpaşa',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop',
    seller: {
      name: 'Emre Şahin',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face',
      phone: '0544 777 88 99',
      rating: 4.8
    },
    condition: 'Temiz',
    description: 'Az kullanılmış, orijinal kutusuyla birlikte.',
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop'
    ],
    createdAt: '2025-01-11'
  },
  {
    id: 6,
    title: 'Samsung 55" Smart TV',
    price: 8500,
    category: 'Ev & Bahçe',
    location: 'Eskişehir, Odunpazarı',
    image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&h=300&fit=crop',
    seller: {
      name: 'Zeynep Türk',
      avatar: 'https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?w=100&h=100&fit=crop&crop=face',
      phone: '0537 222 33 44',
      rating: 4.9
    },
    condition: 'Mükemmel',
    description: 'Sıfır gibi, hiç problem yok. Duvar askı aparatıyla birlikte.',
    images: [
      'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&h=300&fit=crop'
    ],
    createdAt: '2025-01-10'
  }
];

export const users = [
  {
    id: 1,
    name: 'Ahmet Yavuz',
    email: 'ahmet@example.com',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
    phone: '0532 123 45 67',
    location: 'İstanbul'
  }
];