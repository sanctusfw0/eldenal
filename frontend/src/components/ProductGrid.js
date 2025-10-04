import React from 'react';
import { MapPin, Star, Phone, MessageCircle, Package } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardFooter } from './ui/card';
import { Badge } from './ui/badge';

const ProductGrid = ({ products, onProductClick, onContactSeller }) => {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('tr-TR', {
      style: 'currency',
      currency: 'TRY',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price);
  };

  if (!products || products.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="text-gray-400 mb-4">
          <Package className="h-16 w-16 mx-auto mb-4" />
        </div>
        <h3 className="text-xl font-semibold text-gray-600 mb-2">Ürün bulunamadı</h3>
        <p className="text-gray-500">Arama kriterlerinizi değiştirmeyi deneyin</p>
      </div>
    );
  }

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Öne Çıkan Ürünler</h2>
          <p className="text-lg text-gray-600">En popüler ikinci el ürünler</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <Card 
              key={product.id} 
              className="bg-white hover:shadow-lg transition-all duration-200 cursor-pointer group overflow-hidden"
              onClick={() => onProductClick(product)}
            >
              <div className="relative overflow-hidden">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-200"
                />
                <Badge 
                  className="absolute top-3 left-3 bg-blue-600/90 hover:bg-blue-600"
                >
                  {product.category}
                </Badge>
                <Badge 
                  variant="secondary"
                  className="absolute top-3 right-3 bg-white/90 text-gray-700"
                >
                  {product.condition}
                </Badge>
              </div>

              <CardContent className="p-4">
                <h3 className="font-semibold text-lg text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
                  {product.title}
                </h3>
                
                <div className="flex items-center text-gray-500 text-sm mb-3">
                  <MapPin className="h-4 w-4 mr-1" />
                  {product.location}
                </div>

                <div className="flex items-center justify-between mb-3">
                  <div className="text-2xl font-bold text-blue-600">
                    {formatPrice(product.price)}
                  </div>
                  <div className="flex items-center text-sm text-gray-500">
                    <Star className="h-4 w-4 text-yellow-400 fill-current mr-1" />
                    {product.seller.rating}
                  </div>
                </div>

                <div className="flex items-center space-x-2 mb-4">
                  <img
                    src={product.seller.avatar}
                    alt={product.seller.name}
                    className="w-8 h-8 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-sm font-medium text-gray-900">{product.seller.name}</p>
                  </div>
                </div>
              </CardContent>

              <CardFooter className="p-4 pt-0 space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white"
                  onClick={(e) => {
                    e.stopPropagation();
                    onContactSeller(product.seller, 'message');
                  }}
                >
                  <MessageCircle className="h-4 w-4 mr-1" />
                  Mesaj
                </Button>
                <Button
                  size="sm"
                  className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                  onClick={(e) => {
                    e.stopPropagation();
                    onContactSeller(product.seller, 'call');
                  }}
                >
                  <Phone className="h-4 w-4 mr-1" />
                  Ara
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button 
            variant="outline"
            size="lg"
            className="border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8"
          >
            Daha Fazla Ürün Göster
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;