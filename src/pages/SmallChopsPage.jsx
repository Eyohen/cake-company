import React, { useState } from 'react';
import { ShoppingCart, Menu, X, Sparkles, Check, Plus, Minus, Trash2, Package } from 'lucide-react';

// Navbar Component
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'bg-white/80 backdrop-blur-xl shadow-2xl shadow-pink-100/50' : 'bg-white/60 backdrop-blur-md'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24">
          <div className="flex items-center space-x-3 group cursor-pointer">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-pink-400 to-rose-500 rounded-2xl blur-lg opacity-60 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative bg-gradient-to-br from-pink-500 via-rose-500 to-pink-600 p-3 rounded-2xl shadow-lg transform group-hover:scale-110 transition-transform">
                <Sparkles className="text-white" size={24} />
              </div>
            </div>
            <span className="text-3xl font-black bg-gradient-to-r from-pink-600 via-rose-500 to-pink-600 bg-clip-text text-transparent">
              The Cake Company
            </span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <a href="#home" className="relative text-gray-700 hover:text-pink-600 transition-colors font-semibold group">
              Home
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-pink-500 to-rose-500 group-hover:w-full transition-all duration-300"></span>
            </a>
            <a href="#cakes" className="relative text-gray-700 hover:text-pink-600 transition-colors font-semibold group">
              Cakes
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-pink-500 to-rose-500 group-hover:w-full transition-all duration-300"></span>
            </a>
            <a href="#small-chops" className="relative text-gray-700 hover:text-pink-600 transition-colors font-semibold group">
              Small Chops
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-pink-500 to-rose-500 group-hover:w-full transition-all duration-300"></span>
            </a>
            <button className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 rounded-full blur-lg opacity-60 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 text-white px-8 py-3 rounded-full shadow-lg transform group-hover:scale-105 transition-all flex items-center gap-2 font-semibold">
                <ShoppingCart size={18} />
                <span>Cart (0)</span>
              </div>
            </button>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-700 p-2">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

// Footer Component
const Footer = () => {
  return (
    <footer className="relative bg-gradient-to-br from-gray-900 via-pink-900 to-rose-900 text-white overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLW9wYWNpdHk9Ii4wNSIgc3Ryb2tlLXdpZHRoPSIyIi8+PC9nPjwvc3ZnPg==')] opacity-20"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <p className="text-pink-200">
            &copy; {new Date().getFullYear()} The Cake Company.
          </p>
        </div>
      </div>
    </footer>
  );
};

// Small Chops Page Component
const SmallChopsPage = () => {
  const [box, setBox] = useState({});
  const [showSummary, setShowSummary] = useState(false);

  const smallChopsItems = [
    { id: 'beef-samosa', name: 'Beef Samosa', price: 200, emoji: '🥟', description: 'Crispy beef-filled pastry' },
    { id: 'chicken-samosa', name: 'Chicken Samosa', price: 250, emoji: '🥟', description: 'Golden chicken samosa' },
    { id: 'veggie-spring-roll', name: 'Veggie Spring Rolls', price: 200, emoji: '🥬', description: 'Fresh vegetable rolls' },
    { id: 'chicken-spring-roll', name: 'Chicken Springroll', price: 250, emoji: '🍗', description: 'Savory chicken rolls' },
    { id: 'shrimp-spring-roll', name: 'Shrimp Spring Roll', price: 300, emoji: '🍤', description: 'Premium shrimp rolls' },
    { id: 'moneybag', name: 'Moneybag', price: 300, emoji: '💰', description: 'Delightful moneybag treats' },
    { id: 'puff-puff', name: 'Puff Puff', price: 40, emoji: '🍩', description: 'Sweet fried dough balls' }
  ];

  const formatPrice = (price) => {
    return `₦${price.toLocaleString()}`;
  };

  const addToBox = (itemId) => {
    setBox({
      ...box,
      [itemId]: (box[itemId] || 0) + 1
    });
  };

  const updateQuantity = (itemId, quantity) => {
    if (quantity <= 0) {
      const newBox = { ...box };
      delete newBox[itemId];
      setBox(newBox);
    } else {
      setBox({
        ...box,
        [itemId]: quantity
      });
    }
  };

  const getTotalItems = () => {
    return Object.values(box).reduce((sum, qty) => sum + qty, 0);
  };

  const getTotalPrice = () => {
    return Object.entries(box).reduce((total, [itemId, quantity]) => {
      const item = smallChopsItems.find(i => i.id === itemId);
      return total + (item ? item.price * quantity : 0);
    }, 0);
  };

  const getBoxItems = () => {
    return Object.entries(box).map(([itemId, quantity]) => {
      const item = smallChopsItems.find(i => i.id === itemId);
      return { ...item, quantity };
    }).filter(item => item.quantity > 0);
  };

  const clearBox = () => {
    setBox({});
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-rose-50">
      <Navbar />

      <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-100 to-rose-100 px-6 py-3 rounded-full border border-pink-200 shadow-lg mb-6">
              <Package className="text-pink-500" size={20} />
              <span className="text-pink-700 font-semibold">Nigerian Delicacies</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-black text-gray-900 mb-4">
              <span className="bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent">Build Your</span> Small Chops Box
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Select your favorite Nigerian snacks and create your perfect party box. Mix and match to your heart's content!
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Items Selection Section */}
            <div className="lg:col-span-2">
              <div className="relative mb-8">
                <div className="absolute inset-0 bg-gradient-to-br from-pink-200 to-rose-200 rounded-3xl blur-2xl opacity-20"></div>
                <div className="relative bg-white rounded-3xl shadow-xl p-8 border border-pink-100">
                  <h2 className="text-3xl font-black text-gray-900 mb-6">Available Items</h2>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    {smallChopsItems.map((item) => (
                      <div
                        key={item.id}
                        className="group relative bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl p-6 border-2 border-pink-200 hover:border-pink-400 transition-all hover:shadow-lg"
                      >
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <span className="text-4xl">{item.emoji}</span>
                              <div>
                                <h3 className="text-lg font-bold text-gray-900">{item.name}</h3>
                                <p className="text-sm text-gray-600">{item.description}</p>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <p className="text-2xl font-black bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent">
                            {formatPrice(item.price)}
                          </p>

                          {box[item.id] ? (
                            <div className="flex items-center gap-3">
                              <button
                                onClick={() => updateQuantity(item.id, box[item.id] - 1)}
                                className="w-10 h-10 rounded-full bg-white border-2 border-pink-400 flex items-center justify-center hover:bg-pink-50 transition-all shadow-md"
                              >
                                <Minus size={18} className="text-pink-600" />
                              </button>
                              <span className="font-black text-xl text-gray-900 w-10 text-center">
                                {box[item.id]}
                              </span>
                              <button
                                onClick={() => addToBox(item.id)}
                                className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-500 to-rose-500 text-white flex items-center justify-center hover:shadow-lg transition-all shadow-md"
                              >
                                <Plus size={18} />
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => addToBox(item.id)}
                              className="group/btn relative"
                            >
                              <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-rose-500 rounded-xl blur opacity-0 group-hover/btn:opacity-60 transition-opacity"></div>
                              <div className="relative bg-gradient-to-r from-pink-500 to-rose-500 text-white px-6 py-3 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all flex items-center gap-2">
                                <Plus size={18} />
                                <span>Add</span>
                              </div>
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Box Summary Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-32">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-pink-200 to-rose-200 rounded-3xl blur-2xl opacity-20"></div>
                  <div className="relative bg-white rounded-3xl shadow-xl p-8 border border-pink-100">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="p-3 bg-gradient-to-br from-pink-500 to-rose-500 rounded-xl">
                        <Package className="text-white" size={24} />
                      </div>
                      <div>
                        <h2 className="text-2xl font-black text-gray-900">Your Box</h2>
                        <p className="text-sm text-gray-600">{getTotalItems()} items</p>
                      </div>
                    </div>

                    {getBoxItems().length === 0 ? (
                      <div className="text-center py-12">
                        <div className="text-6xl mb-4">📦</div>
                        <p className="text-gray-600 font-semibold">Your box is empty</p>
                        <p className="text-sm text-gray-500 mt-2">Start adding items to build your perfect box!</p>
                      </div>
                    ) : (
                      <>
                        {/* Box Items */}
                        <div className="space-y-3 mb-6 max-h-96 overflow-y-auto">
                          {getBoxItems().map((item) => (
                            <div
                              key={item.id}
                              className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-xl p-4 border border-pink-200"
                            >
                              <div className="flex items-center justify-between mb-3">
                                <div className="flex items-center gap-2 flex-1">
                                  <span className="text-2xl">{item.emoji}</span>
                                  <div className="flex-1">
                                    <h3 className="font-bold text-gray-900 text-sm">{item.name}</h3>
                                    <p className="text-xs text-gray-600">{formatPrice(item.price)} each</p>
                                  </div>
                                </div>
                                <button
                                  onClick={() => updateQuantity(item.id, 0)}
                                  className="text-red-500 hover:text-red-600 p-1 hover:bg-red-50 rounded-lg transition-colors"
                                >
                                  <Trash2 size={16} />
                                </button>
                              </div>

                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                  <button
                                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                    className="w-7 h-7 rounded-full bg-white border-2 border-pink-300 flex items-center justify-center hover:bg-pink-50 transition-all"
                                  >
                                    <Minus size={12} className="text-pink-600" />
                                  </button>
                                  <span className="font-bold text-gray-900 w-8 text-center text-sm">
                                    {item.quantity}
                                  </span>
                                  <button
                                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                    className="w-7 h-7 rounded-full bg-white border-2 border-pink-300 flex items-center justify-center hover:bg-pink-50 transition-all"
                                  >
                                    <Plus size={12} className="text-pink-600" />
                                  </button>
                                </div>
                                <p className="font-bold text-pink-600">
                                  {formatPrice(item.price * item.quantity)}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Total */}
                        <div className="pt-6 border-t-2 border-gray-200 mb-6">
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-gray-600 font-semibold">Total Items:</span>
                            <span className="text-gray-900 font-bold text-lg">{getTotalItems()}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-900 font-bold text-xl">Total Price:</span>
                            <span className="text-3xl font-black bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent">
                              {formatPrice(getTotalPrice())}
                            </span>
                          </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="space-y-3">
                          <button className="w-full group relative">
                            <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 rounded-2xl blur-xl opacity-60 group-hover:opacity-100 transition-opacity"></div>
                            <div className="relative bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 text-white px-6 py-4 rounded-2xl shadow-xl transform group-hover:scale-105 transition-all text-lg font-bold flex items-center justify-center gap-2">
                              <ShoppingCart size={20} />
                              <span>Add to Cart</span>
                            </div>
                          </button>

                          <button
                            onClick={clearBox}
                            className="w-full bg-white border-2 border-gray-300 text-gray-700 px-6 py-3 rounded-2xl font-semibold hover:bg-gray-50 transition-all"
                          >
                            Clear Box
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                </div>

                {/* Info Card */}
                <div className="mt-6 bg-gradient-to-br from-pink-100 to-rose-100 rounded-2xl p-6 border border-pink-200">
                  <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                    <Sparkles className="text-pink-500" size={20} />
                    Perfect for Parties!
                  </h3>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    Our small chops are perfect for birthdays, weddings, corporate events, and any celebration. Mix and match to create your ideal party platter!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default SmallChopsPage;