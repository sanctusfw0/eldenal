import React from 'react';
import { categories } from '../data/mock';
import { 
  Smartphone, 
  Shirt, 
  Home, 
  Armchair, 
  Car, 
  Dumbbell, 
  Book, 
  Package 
} from 'lucide-react';
import { Button } from './ui/button';

const iconMap = {
  Smartphone,
  Shirt,
  Home,
  Armchair,
  Car,
  Dumbbell,
  Book,
  Package
};

const Categories = ({ onCategorySelect, selectedCategory }) => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Kategoriler</h2>
          <p className="text-lg text-gray-600">Aradığınız ürün kategorisini seçin</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-6">
          {categories.map((category) => {
            const Icon = iconMap[category.icon];
            const isSelected = selectedCategory === category.name;
            
            return (
              <Button
                key={category.id}
                variant={isSelected ? "default" : "outline"}
                onClick={() => onCategorySelect(category.name)}
                className={`
                  h-auto p-6 flex flex-col items-center space-y-3 
                  border-2 transition-all duration-200 hover:shadow-lg
                  ${isSelected 
                    ? 'bg-blue-600 border-blue-600 text-white shadow-lg' 
                    : 'bg-white border-gray-200 text-gray-700 hover:border-blue-300 hover:bg-blue-50'
                  }
                `}
              >
                <div className={`
                  w-12 h-12 rounded-full flex items-center justify-center transition-colors
                  ${isSelected 
                    ? 'bg-white/20' 
                    : 'bg-blue-100'
                  }
                `}>
                  <Icon className={`h-6 w-6 ${isSelected ? 'text-white' : 'text-blue-600'}`} />
                </div>
                
                <div className="text-center">
                  <h3 className="font-semibold text-sm mb-1">{category.name}</h3>
                  <p className={`text-xs ${
                    isSelected ? 'text-white/80' : 'text-gray-500'
                  }`}>
                    {category.count} ürün
                  </p>
                </div>
              </Button>
            );
          })}
        </div>

        <div className="text-center mt-8">
          <Button
            variant="ghost"
            onClick={() => onCategorySelect(null)}
            className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
          >
            Tüm Kategorileri Göster
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Categories;