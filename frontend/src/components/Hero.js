import React from 'react';
import { Search, TrendingUp, Users, Shield } from 'lucide-react';
import { Button } from './ui/button';

const Hero = ({ onCategorySelect }) => {
  const stats = [
    { icon: TrendingUp, label: 'Aktif İlan', value: '1,247', color: 'text-blue-600' },
    { icon: Users, label: 'Mutlu Kullanıcı', value: '15,000+', color: 'text-green-600' },
    { icon: Shield, label: 'Güvenli İşlem', value: '99.8%', color: 'text-purple-600' }
  ];

  return (
    <section className="relative bg-gradient-to-br from-gray-50 to-blue-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 animate-fade-in">
            <span className="text-blue-600">İkinci El</span> Alışverişin
            <br />
            <span className="text-gray-700">Yeni Adresi</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
            Binlerce kaliteli ikinci el ürün arasından size en uygun olanını bulun. 
            Güvenli, hızlı ve kolay alışveriş deneyimi.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button 
              size="lg"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200"
              onClick={() => onCategorySelect(null)}
            >
              <Search className="h-5 w-5 mr-2" />
              Ürünleri Keşfet
            </Button>
            <Button 
              variant="outline"
              size="lg"
              className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-4 text-lg font-semibold transition-all duration-200"
            >
              İlan Ver
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div 
                key={index}
                className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-200 text-center"
              >
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full bg-gray-100 mb-4`}>
                  <Icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <div className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            );
          })}
        </div>

        {/* Features */}
        <div className="bg-white rounded-2xl p-8 shadow-sm">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">Neden Elden-al?</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-blue-600" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Güvenli Alışveriş</h4>
              <p className="text-gray-600">Tüm satıcılar doğrulanmış, güvenli ödeme seçenekleri</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="h-8 w-8 text-green-600" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Kolay Arama</h4>
              <p className="text-gray-600">Gelişmiş filtreleme ile aradığınızı hemen bulun</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-purple-600" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Geniş Topluluk</h4>
              <p className="text-gray-600">Binlerce kullanıcı ve sürekli yenilenen ürünler</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;