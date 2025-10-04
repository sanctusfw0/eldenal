import React, { useState, useEffect } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import ProductGrid from "./components/ProductGrid";
import ProductModal from "./components/ProductModal";
import LoginModal from "./components/LoginModal";
import ContactModal from "./components/ContactModal";
import Footer from "./components/Footer";
import { products, users } from "./data/mock";
import { Toaster } from "./components/ui/toaster";
import { useToast } from "./hooks/use-toast";

const Home = () => {
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showContactModal, setShowContactModal] = useState(false);
  const [contactInfo, setContactInfo] = useState(null);
  const [user, setUser] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const { toast } = useToast();

  // Filter products based on category and search
  useEffect(() => {
    let filtered = products;

    if (selectedCategory) {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    if (searchTerm.trim()) {
      filtered = filtered.filter(product => 
        product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredProducts(filtered);
  }, [selectedCategory, searchTerm]);

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
  };

  const handleProductClick = (product) => {
    setSelectedProduct(product);
  };

  const handleSearch = (term) => {
    setSearchTerm(term);
    setSelectedCategory(null); // Clear category when searching
  };

  const handleLoginClick = () => {
    setShowLoginModal(true);
  };

  const handleLogin = (userData) => {
    setUser(userData);
    setShowLoginModal(false);
    toast({
      title: "Başarılı!",
      description: `Hoş geldiniz ${userData.name}!`,
    });
  };

  const handleLogout = () => {
    setUser(null);
    toast({
      title: "Çıkış yapıldı",
      description: "Güvenle çıkış yaptınız.",
    });
  };

  const handleContactSeller = (seller, type) => {
    if (!user) {
      setShowLoginModal(true);
      toast({
        title: "Giriş Gerekli",
        description: "Satıcıyla iletişime geçmek için giriş yapmalısınız.",
      });
      return;
    }

    setContactInfo({ seller, type });
    setShowContactModal(true);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        onSearch={handleSearch}
        onLoginClick={handleLoginClick}
        user={user}
        onLogout={handleLogout}
      />
      
      <Hero onCategorySelect={handleCategorySelect} />
      
      <Categories 
        onCategorySelect={handleCategorySelect}
        selectedCategory={selectedCategory}
      />
      
      <ProductGrid 
        products={filteredProducts}
        onProductClick={handleProductClick}
        onContactSeller={handleContactSeller}
      />

      {/* Modals */}
      {selectedProduct && (
        <ProductModal 
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onContactSeller={handleContactSeller}
        />
      )}

      {showLoginModal && (
        <LoginModal 
          onClose={() => setShowLoginModal(false)}
          onLogin={handleLogin}
        />
      )}

      {showContactModal && contactInfo && (
        <ContactModal 
          seller={contactInfo.seller}
          type={contactInfo.type}
          onClose={() => {
            setShowContactModal(false);
            setContactInfo(null);
          }}
        />
      )}

      <Footer />
      <Toaster />
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
