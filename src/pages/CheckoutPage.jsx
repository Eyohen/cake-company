import React, { useState } from 'react';
import { ShoppingCart, Menu, X, Sparkles, Check, MapPin, User, Phone, Mail, Calendar, CreditCard, Trash2, Plus, Minus, Package } from 'lucide-react';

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

// Checkout Page Component
const CheckoutPage = () => {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      type: 'cake',
      name: 'Custom Cake',
      details: {
        size: '8 inch',
        layers: 'Double Layer',
        flavor: 'Chocolate',
        filling: 'Chocolate Mousse'
      },
      quantity: 1,
      price: 25000
    },
    {
      id: 2,
      type: 'brownies',
      name: 'Brownies',
      details: {
        type: 'Oreos Stuffed',
        size: 'Classic'
      },
      quantity: 2,
      price: 5500
    }
  ]);

  const [selectedArea, setSelectedArea] = useState('');
  const [deliveryDate, setDeliveryDate] = useState('');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    additionalNotes: ''
  });

  const abujaAreas = [
    { id: 'central', name: 'Central Area', price: 2000 },
    { id: 'garki', name: 'Garki', price: 1500 },
    { id: 'wuse', name: 'Wuse', price: 1500 },
    { id: 'maitama', name: 'Maitama', price: 2000 },
    { id: 'asokoro', name: 'Asokoro', price: 2500 },
    { id: 'gwarinpa', name: 'Gwarinpa', price: 2500 },
    { id: 'kubwa', name: 'Kubwa', price: 3000 },
    { id: 'lugbe', name: 'Lugbe', price: 3500 },
    { id: 'kuje', name: 'Kuje', price: 4000 },
    { id: 'nyanya', name: 'Nyanya', price: 3000 },
    { id: 'dutse', name: 'Dutse', price: 2500 },
    { id: 'jabi', name: 'Jabi', price: 1800 },
    { id: 'utako', name: 'Utako', price: 1800 },
    { id: 'jikwoyi', name: 'Jikwoyi', price: 3500 },
    { id: 'karu', name: 'Karu', price: 3500 },
    { id: 'gwagwalada', name: 'Gwagwalada', price: 4500 }
  ];

  const formatPrice = (price) => {
    return `₦${price.toLocaleString()}`;
  };

  const updateQuantity = (itemId, newQuantity) => {
    if (newQuantity < 1) return;
    setCartItems(cartItems.map(item => 
      item.id === itemId ? { ...item, quantity: newQuantity } : item
    ));
  };

  const removeItem = (itemId) => {
    setCartItems(cartItems.filter(item => item.id !== itemId));
  };

  const getSubtotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getDeliveryFee = () => {
    const area = abujaAreas.find(a => a.id === selectedArea);
    return area ? area.price : 0;
  };

  const getTotal = () => {
    return getSubtotal() + getDeliveryFee();
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle order submission
    console.log('Order submitted:', { formData, cartItems, selectedArea, deliveryDate });
    alert('Order placed successfully! We will contact you shortly.');
  };

  const isFormValid = () => {
    return (
      formData.fullName &&
      formData.email &&
      formData.phone &&
      formData.address &&
      selectedArea &&
      deliveryDate &&
      cartItems.length > 0
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-rose-50">
      <Navbar />

      <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-100 to-rose-100 px-6 py-3 rounded-full border border-pink-200 shadow-lg mb-6">
              <ShoppingCart className="text-pink-500" size={20} />
              <span className="text-pink-700 font-semibold">Secure Checkout</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-black text-gray-900 mb-4">
              <span className="bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent">Complete</span> Your Order
            </h1>
            <p className="text-xl text-gray-600">Just a few more details and your treats are on the way!</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Form Section */}
            <div className="lg:col-span-2 space-y-6">
              {/* Contact Information */}
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-pink-200 to-rose-200 rounded-3xl blur-2xl opacity-20"></div>
                <div className="relative bg-white rounded-3xl shadow-xl p-8 border border-pink-100">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-3 bg-gradient-to-br from-pink-500 to-rose-500 rounded-xl">
                      <User className="text-white" size={24} />
                    </div>
                    <h2 className="text-2xl font-black text-gray-900">Contact Information</h2>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-pink-500 focus:outline-none transition-colors"
                        placeholder="John Doe"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-pink-500 focus:outline-none transition-colors"
                        placeholder="john@example.com"
                        required
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-pink-500 focus:outline-none transition-colors"
                        placeholder="+234 XXX XXX XXXX"
                        required
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Delivery Details */}
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-pink-200 to-rose-200 rounded-3xl blur-2xl opacity-20"></div>
                <div className="relative bg-white rounded-3xl shadow-xl p-8 border border-pink-100">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-3 bg-gradient-to-br from-pink-500 to-rose-500 rounded-xl">
                      <MapPin className="text-white" size={24} />
                    </div>
                    <h2 className="text-2xl font-black text-gray-900">Delivery Details</h2>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Delivery Area in Abuja *
                      </label>
                      <select
                        value={selectedArea}
                        onChange={(e) => setSelectedArea(e.target.value)}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-pink-500 focus:outline-none transition-colors bg-white"
                        required
                      >
                        <option value="">Select your area</option>
                        {abujaAreas.map((area) => (
                          <option key={area.id} value={area.id}>
                            {area.name} - {formatPrice(area.price)}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Full Delivery Address *
                      </label>
                      <textarea
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        rows="3"
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-pink-500 focus:outline-none transition-colors resize-none"
                        placeholder="Enter your full delivery address including house number, street name, and landmarks"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Preferred Delivery Date *
                      </label>
                      <input
                        type="date"
                        value={deliveryDate}
                        onChange={(e) => setDeliveryDate(e.target.value)}
                        min={new Date().toISOString().split('T')[0]}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-pink-500 focus:outline-none transition-colors"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Additional Notes (Optional)
                      </label>
                      <textarea
                        name="additionalNotes"
                        value={formData.additionalNotes}
                        onChange={handleInputChange}
                        rows="3"
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-pink-500 focus:outline-none transition-colors resize-none"
                        placeholder="Any special instructions or requirements for your order?"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Order Summary Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-32">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-pink-200 to-rose-200 rounded-3xl blur-2xl opacity-20"></div>
                  <div className="relative bg-white rounded-3xl shadow-xl p-8 border border-pink-100">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="p-3 bg-gradient-to-br from-pink-500 to-rose-500 rounded-xl">
                        <Package className="text-white" size={24} />
                      </div>
                      <h2 className="text-2xl font-black text-gray-900">Order Summary</h2>
                    </div>

                    {/* Cart Items */}
                    <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
                      {cartItems.map((item) => (
                        <div key={item.id} className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl p-4 border border-pink-200">
                          <div className="flex justify-between items-start mb-3">
                            <div className="flex-1">
                              <h3 className="font-bold text-gray-900 mb-1">{item.name}</h3>
                              <div className="text-sm text-gray-600 space-y-1">
                                {Object.entries(item.details).map(([key, value]) => (
                                  <div key={key}>
                                    <span className="font-semibold capitalize">{key}:</span> {value}
                                  </div>
                                ))}
                              </div>
                            </div>
                            <button
                              onClick={() => removeItem(item.id)}
                              className="text-red-500 hover:text-red-600 p-2 hover:bg-red-50 rounded-lg transition-colors"
                            >
                              <Trash2 size={18} />
                            </button>
                          </div>

                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                className="w-8 h-8 rounded-full bg-white border-2 border-pink-300 flex items-center justify-center hover:bg-pink-50 transition-all"
                              >
                                <Minus size={14} className="text-pink-600" />
                              </button>
                              <span className="font-bold text-gray-900 w-8 text-center">{item.quantity}</span>
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                className="w-8 h-8 rounded-full bg-white border-2 border-pink-300 flex items-center justify-center hover:bg-pink-50 transition-all"
                              >
                                <Plus size={14} className="text-pink-600" />
                              </button>
                            </div>
                            <p className="font-bold text-pink-600">{formatPrice(item.price * item.quantity)}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Price Breakdown */}
                    <div className="space-y-4 pt-6 border-t-2 border-gray-200">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600 font-semibold">Subtotal:</span>
                        <span className="text-gray-900 font-bold text-lg">{formatPrice(getSubtotal())}</span>
                      </div>

                      <div className="flex justify-between items-center">
                        <span className="text-gray-600 font-semibold">Delivery Fee:</span>
                        <span className="text-gray-900 font-bold text-lg">
                          {selectedArea ? formatPrice(getDeliveryFee()) : '---'}
                        </span>
                      </div>

                      <div className="flex justify-between items-center pt-4 border-t-2 border-gray-200">
                        <span className="text-gray-900 font-bold text-xl">Total:</span>
                        <span className="text-3xl font-black bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent">
                          {formatPrice(getTotal())}
                        </span>
                      </div>
                    </div>

                    {/* Place Order Button */}
                    <button
                      onClick={handleSubmit}
                      disabled={!isFormValid()}
                      className={`w-full mt-8 group relative ${!isFormValid() ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                      <div className={`absolute inset-0 bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 rounded-2xl blur-xl transition-opacity ${!isFormValid() ? 'opacity-0' : 'opacity-60 group-hover:opacity-100'}`}></div>
                      <div className={`relative bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 text-white px-8 py-5 rounded-2xl shadow-xl transform transition-all text-lg font-bold flex items-center justify-center gap-3 ${!isFormValid() ? '' : 'group-hover:scale-105'}`}>
                        <Check size={24} />
                        <span>Place Order</span>
                      </div>
                    </button>

                    <p className="text-center text-sm text-gray-500 mt-4">
                      By placing this order, you agree to our terms and conditions
                    </p>
                  </div>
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

export default CheckoutPage;