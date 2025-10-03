import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, ShoppingCart, Menu, X, Phone, Sparkles, Check, Plus, Minus } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

// Navbar Component
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate()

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

// Order Cake Page Component
const OrderCakePage = () => {
  const [step, setStep] = useState(1);
  const [selectedSize, setSelectedSize] = useState(null);
  const [selectedLayers, setSelectedLayers] = useState(null);
  const [selectedFlavor, setSelectedFlavor] = useState(null);
  const [selectedFilling, setSelectedFilling] = useState(null);
  const [selectedBrownieType, setSelectedBrownieType] = useState(null);
  const [selectedBrownieSize, setSelectedBrownieSize] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [cakeType, setCakeType] = useState(null);

  const cakeTypes = [
    { id: 'cake', name: 'Custom Cake', emoji: '🎂', description: 'Design your perfect layered cake' },
    { id: 'brownies', name: 'Brownies', emoji: '🍫', description: 'Rich chocolate brownies' }
  ];

  const sizes = [
    { id: '6inch', name: '6"', display: '6 inch' },
    { id: '8inch', name: '8"', display: '8 inch' },
    { id: '10inch', name: '10"', display: '10 inch' }
  ];

  const layers = [
    { id: 'single', name: 'Single Layer', emoji: '🍰', description: 'Perfect for intimate celebrations' },
    { id: 'double', name: 'Double Layer', emoji: '🎂', description: 'Our most popular choice' },
    { id: 'triple', name: 'Triple Layer', emoji: '🏰', description: 'Make a grand statement' }
  ];

  const flavors = [
    { id: 'vanilla', name: 'Vanilla', emoji: '🌟', description: 'Classic and elegant' },
    { id: 'red-velvet', name: 'Red Velvet', emoji: '❤️', description: 'Smooth and luxurious' },
    { id: 'chocolate', name: 'Chocolate', emoji: '🍫', description: 'Rich and decadent' },
    { id: 'coconut', name: 'Coconut', emoji: '🥥', description: 'Tropical delight' },
    { id: 'carrot', name: 'Carrot', emoji: '🥕', description: 'Moist and spiced' },
    { id: 'oreo', name: 'Oreo', emoji: '🍪', description: 'Cookies and cream heaven' },
    { id: 'strawberry', name: 'Strawberry', emoji: '🍓', description: 'Fresh and fruity' }
  ];

  const fillings = [
    { id: 'oreos', name: 'Oreos', emoji: '🍪' },
    { id: 'strawberry', name: 'Strawberry', emoji: '🍓' },
    { id: 'coconut-caramel', name: 'Coconut Caramel', emoji: '🥥' },
    { id: 'caramel', name: 'Caramel', emoji: '🍮' },
    { id: 'chocolate-mousse', name: 'Chocolate Mousse', emoji: '🍫' }
  ];

  const brownieTypes = [
    { id: 'double-chocolate', name: 'Double Chocolate', emoji: '🍫🍫', description: 'Extra chocolatey' },
    { id: 'oreos-stuffed', name: 'Oreos Stuffed', emoji: '🍪', description: 'Loaded with Oreos' },
    { id: 'nutty', name: 'Nutty Brownies', emoji: '🌰', description: 'Crunchy and delicious' },
    { id: 'peanut-butter', name: 'Peanut Butter', emoji: '🥜', description: 'Smooth PB swirls' },
    { id: 'nutella', name: 'Nutella Brownies', emoji: '🍫', description: 'Hazelnut heaven' },
    { id: 'fudgy-coffee', name: 'Fudgy Coffee', emoji: '☕', description: 'Rich coffee flavor' }
  ];

  const brownieSizes = [
    { id: 'mini', name: 'Mini', emoji: '🧁', description: 'Perfect for sampling' },
    { id: 'classic', name: 'Classic', emoji: '📦', description: 'Standard size box' }
  ];

  const canProceed = () => {
    if (step === 1) return cakeType !== null;
    if (cakeType === 'cake') {
      if (step === 2) return selectedSize !== null;
      if (step === 3) return selectedLayers !== null;
      if (step === 4) return selectedFlavor !== null;
      if (step === 5) return selectedFilling !== null;
    } else if (cakeType === 'brownies') {
      if (step === 2) return selectedBrownieType !== null;
      if (step === 3) return selectedBrownieSize !== null;
    }
    return true;
  };

  const getMaxStep = () => {
    return cakeType === 'cake' ? 6 : 4;
  };

  const handleNext = () => {
    if (step < getMaxStep()) {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const getStepTitle = () => {
    if (cakeType === 'cake') {
      return ['Type', 'Size', 'Layers', 'Flavor', 'Filling', 'Review'][step - 1];
    } else {
      return ['Type', 'Brownie', 'Size', 'Review'][step - 1];
    }
  };

  const progressSteps = () => {
    const maxStep = getMaxStep();
    const steps = [];
    for (let i = 1; i <= maxStep; i++) {
      steps.push(i);
    }
    return steps;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-rose-50">
      <Navbar />

      <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-100 to-rose-100 px-6 py-3 rounded-full border border-pink-200 shadow-lg mb-6">
              <Sparkles className="text-pink-500" size={20} />
              <span className="text-pink-700 font-semibold">Customize Your Order</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-black text-gray-900 mb-4">
              <span className="bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent">Order</span> Your Dream {cakeType === 'brownies' ? 'Brownies' : 'Cake'}
            </h1>
            <p className="text-xl text-gray-600">Follow the steps below to create your perfect treat</p>
          </div>

          {/* Progress Bar */}
          <div className="mb-12">
            <div className="flex items-center justify-center gap-2 md:gap-4 overflow-x-auto pb-4">
              {progressSteps().map((s, index) => {
                const isActive = s === step;
                const isCompleted = s < step;

                return (
                  <React.Fragment key={s}>
                    <div className="flex flex-col items-center">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold transition-all ${
                        isCompleted ? 'bg-gradient-to-br from-green-400 to-green-500 text-white shadow-lg' :
                        isActive ? 'bg-gradient-to-br from-pink-500 to-rose-500 text-white shadow-xl scale-110' :
                        'bg-gray-200 text-gray-400'
                      }`}>
                        {isCompleted ? <Check size={24} /> : s}
                      </div>
                      <span className={`text-xs mt-2 font-semibold ${isActive ? 'text-pink-600' : 'text-gray-500'}`}>
                        {cakeType === 'cake' 
                          ? ['Type', 'Size', 'Layers', 'Flavor', 'Filling', 'Review'][s - 1]
                          : ['Type', 'Brownie', 'Size', 'Review'][s - 1]
                        }
                      </span>
                    </div>
                    {index < progressSteps().length - 1 && (
                      <div className={`h-1 w-8 md:w-16 rounded ${isCompleted ? 'bg-gradient-to-r from-green-400 to-green-500' : 'bg-gray-200'}`}></div>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>

          {/* Main Content Card */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-pink-200 to-rose-200 rounded-3xl blur-2xl opacity-20"></div>
            <div className="relative bg-white rounded-3xl shadow-2xl p-8 md:p-12 border border-pink-100">
              
              {/* Step 1: Choose Type */}
              {step === 1 && (
                <div className="space-y-8">
                  <h2 className="text-3xl font-black text-gray-900 mb-8">What would you like to order?</h2>
                  <div className="grid md:grid-cols-2 gap-6">
                    {cakeTypes.map((type) => (
                      <button
                        key={type.id}
                        onClick={() => setCakeType(type.id)}
                        className={`group relative p-8 rounded-2xl border-2 transition-all ${
                          cakeType === type.id
                            ? 'border-pink-500 bg-gradient-to-br from-pink-50 to-rose-50 shadow-xl'
                            : 'border-gray-200 hover:border-pink-300 hover:shadow-lg'
                        }`}
                      >
                        <div className="text-center">
                          <span className="text-6xl mb-4 block">{type.emoji}</span>
                          <h3 className="text-2xl font-bold text-gray-900 mb-2">{type.name}</h3>
                          <p className="text-gray-600">{type.description}</p>
                          {cakeType === type.id && (
                            <div className="mt-4 inline-flex items-center gap-2 bg-pink-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                              <Check size={16} />
                              Selected
                            </div>
                          )}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 2 for Cake: Choose Size */}
              {step === 2 && cakeType === 'cake' && (
                <div className="space-y-8">
                  <h2 className="text-3xl font-black text-gray-900 mb-8">Choose Your Cake Size</h2>
                  <div className="grid md:grid-cols-3 gap-6">
                    {sizes.map((size) => (
                      <button
                        key={size.id}
                        onClick={() => setSelectedSize(size.id)}
                        className={`group relative p-8 rounded-2xl border-2 transition-all ${
                          selectedSize === size.id
                            ? 'border-pink-500 bg-gradient-to-br from-pink-50 to-rose-50 shadow-xl scale-105'
                            : 'border-gray-200 hover:border-pink-300 hover:shadow-lg'
                        }`}
                      >
                        <div className="text-center">
                          <h3 className="text-4xl font-black text-gray-900 mb-2">{size.name}</h3>
                          <p className="text-gray-600">{size.display}</p>
                          {selectedSize === size.id && (
                            <div className="mt-4 inline-flex items-center gap-1 bg-pink-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                              <Check size={14} />
                              Selected
                            </div>
                          )}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 3 for Cake: Choose Layers */}
              {step === 3 && cakeType === 'cake' && (
                <div className="space-y-8">
                  <h2 className="text-3xl font-black text-gray-900 mb-8">Choose Number of Layers</h2>
                  <div className="grid md:grid-cols-3 gap-6">
                    {layers.map((layer) => (
                      <button
                        key={layer.id}
                        onClick={() => setSelectedLayers(layer.id)}
                        className={`group relative p-8 rounded-2xl border-2 transition-all ${
                          selectedLayers === layer.id
                            ? 'border-pink-500 bg-gradient-to-br from-pink-50 to-rose-50 shadow-xl'
                            : 'border-gray-200 hover:border-pink-300 hover:shadow-lg'
                        }`}
                      >
                        <div className="text-center">
                          <span className="text-6xl mb-3 block">{layer.emoji}</span>
                          <h3 className="text-xl font-bold text-gray-900 mb-2">{layer.name}</h3>
                          <p className="text-gray-600 text-sm">{layer.description}</p>
                          {selectedLayers === layer.id && (
                            <div className="mt-4 inline-flex items-center gap-1 bg-pink-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                              <Check size={14} />
                              Selected
                            </div>
                          )}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 4 for Cake: Choose Flavor */}
              {step === 4 && cakeType === 'cake' && (
                <div className="space-y-8">
                  <h2 className="text-3xl font-black text-gray-900 mb-8">Choose Your Cake Flavor</h2>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {flavors.map((flavor) => (
                      <button
                        key={flavor.id}
                        onClick={() => setSelectedFlavor(flavor.id)}
                        className={`group relative p-6 rounded-2xl border-2 transition-all ${
                          selectedFlavor === flavor.id
                            ? 'border-pink-500 bg-gradient-to-br from-pink-50 to-rose-50 shadow-xl'
                            : 'border-gray-200 hover:border-pink-300 hover:shadow-lg'
                        }`}
                      >
                        <div className="text-center">
                          <span className="text-5xl mb-3 block">{flavor.emoji}</span>
                          <h3 className="text-xl font-bold text-gray-900 mb-2">{flavor.name}</h3>
                          <p className="text-gray-600 text-sm">{flavor.description}</p>
                          {selectedFlavor === flavor.id && (
                            <div className="mt-4 inline-flex items-center gap-1 bg-pink-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                              <Check size={14} />
                              Selected
                            </div>
                          )}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 5 for Cake: Choose Filling */}
              {step === 5 && cakeType === 'cake' && (
                <div className="space-y-8">
                  <h2 className="text-3xl font-black text-gray-900 mb-8">Choose Your Filling</h2>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {fillings.map((filling) => (
                      <button
                        key={filling.id}
                        onClick={() => setSelectedFilling(filling.id)}
                        className={`group relative p-6 rounded-2xl border-2 transition-all ${
                          selectedFilling === filling.id
                            ? 'border-pink-500 bg-gradient-to-br from-pink-50 to-rose-50 shadow-xl'
                            : 'border-gray-200 hover:border-pink-300 hover:shadow-lg'
                        }`}
                      >
                        <div className="text-center">
                          <span className="text-5xl mb-3 block">{filling.emoji}</span>
                          <h3 className="text-lg font-bold text-gray-900">{filling.name}</h3>
                          {selectedFilling === filling.id && (
                            <div className="mt-4 inline-flex items-center gap-1 bg-pink-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                              <Check size={14} />
                              Selected
                            </div>
                          )}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 2 for Brownies: Choose Brownie Type */}
              {step === 2 && cakeType === 'brownies' && (
                <div className="space-y-8">
                  <h2 className="text-3xl font-black text-gray-900 mb-8">Choose Your Brownie Type</h2>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {brownieTypes.map((brownie) => (
                      <button
                        key={brownie.id}
                        onClick={() => setSelectedBrownieType(brownie.id)}
                        className={`group relative p-6 rounded-2xl border-2 transition-all ${
                          selectedBrownieType === brownie.id
                            ? 'border-pink-500 bg-gradient-to-br from-pink-50 to-rose-50 shadow-xl'
                            : 'border-gray-200 hover:border-pink-300 hover:shadow-lg'
                        }`}
                      >
                        <div className="text-center">
                          <span className="text-5xl mb-3 block">{brownie.emoji}</span>
                          <h3 className="text-xl font-bold text-gray-900 mb-2">{brownie.name}</h3>
                          <p className="text-gray-600 text-sm">{brownie.description}</p>
                          {selectedBrownieType === brownie.id && (
                            <div className="mt-4 inline-flex items-center gap-1 bg-pink-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                              <Check size={14} />
                              Selected
                            </div>
                          )}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 3 for Brownies: Choose Size */}
              {step === 3 && cakeType === 'brownies' && (
                <div className="space-y-8">
                  <h2 className="text-3xl font-black text-gray-900 mb-8">Choose Your Brownie Size</h2>
                  <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
                    {brownieSizes.map((size) => (
                      <button
                        key={size.id}
                        onClick={() => setSelectedBrownieSize(size.id)}
                        className={`group relative p-10 rounded-2xl border-2 transition-all ${
                          selectedBrownieSize === size.id
                            ? 'border-pink-500 bg-gradient-to-br from-pink-50 to-rose-50 shadow-xl scale-105'
                            : 'border-gray-200 hover:border-pink-300 hover:shadow-lg'
                        }`}
                      >
                        <div className="text-center">
                          <span className="text-6xl mb-4 block">{size.emoji}</span>
                          <h3 className="text-2xl font-bold text-gray-900 mb-2">{size.name}</h3>
                          <p className="text-gray-600">{size.description}</p>
                          {selectedBrownieSize === size.id && (
                            <div className="mt-4 inline-flex items-center gap-2 bg-pink-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                              <Check size={16} />
                              Selected
                            </div>
                          )}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Review Step */}
              {((step === 6 && cakeType === 'cake') || (step === 4 && cakeType === 'brownies')) && (
                <div className="space-y-8">
                  <h2 className="text-3xl font-black text-gray-900 mb-8">Review Your Order</h2>
                  
                  <div className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl p-8 border border-pink-200">
                    <div className="space-y-6">
                      <div className="flex justify-between items-center pb-4 border-b border-pink-200">
                        <span className="text-gray-600 font-semibold">Type:</span>
                        <span className="text-gray-900 font-bold text-lg">
                          {cakeType === 'cake' ? 'Custom Cake' : 'Brownies'}
                        </span>
                      </div>
                      
                      {cakeType === 'cake' && (
                        <>
                          <div className="flex justify-between items-center pb-4 border-b border-pink-200">
                            <span className="text-gray-600 font-semibold">Size:</span>
                            <span className="text-gray-900 font-bold text-lg">
                              {sizes.find(s => s.id === selectedSize)?.display}
                            </span>
                          </div>
                          
                          <div className="flex justify-between items-center pb-4 border-b border-pink-200">
                            <span className="text-gray-600 font-semibold">Layers:</span>
                            <span className="text-gray-900 font-bold text-lg">
                              {layers.find(l => l.id === selectedLayers)?.name}
                            </span>
                          </div>
                          
                          <div className="flex justify-between items-center pb-4 border-b border-pink-200">
                            <span className="text-gray-600 font-semibold">Flavor:</span>
                            <span className="text-gray-900 font-bold text-lg">
                              {flavors.find(f => f.id === selectedFlavor)?.name}
                            </span>
                          </div>
                          
                          <div className="flex justify-between items-center pb-4 border-b border-pink-200">
                            <span className="text-gray-600 font-semibold">Filling:</span>
                            <span className="text-gray-900 font-bold text-lg">
                              {fillings.find(f => f.id === selectedFilling)?.name}
                            </span>
                          </div>
                        </>
                      )}

                      {cakeType === 'brownies' && (
                        <>
                          <div className="flex justify-between items-center pb-4 border-b border-pink-200">
                            <span className="text-gray-600 font-semibold">Type:</span>
                            <span className="text-gray-900 font-bold text-lg">
                              {brownieTypes.find(b => b.id === selectedBrownieType)?.name}
                            </span>
                          </div>
                          
                          <div className="flex justify-between items-center pb-4 border-b border-pink-200">
                            <span className="text-gray-600 font-semibold">Size:</span>
                            <span className="text-gray-900 font-bold text-lg">
                              {brownieSizes.find(s => s.id === selectedBrownieSize)?.name}
                            </span>
                          </div>
                        </>
                      )}
                      
                      <div className="flex justify-between items-center pb-4 border-b border-pink-200">
                        <span className="text-gray-600 font-semibold">Quantity:</span>
                        <div className="flex items-center gap-4">
                          <button
                            onClick={() => setQuantity(Math.max(1, quantity - 1))}
                            className="w-10 h-10 rounded-full bg-white border-2 border-pink-300 flex items-center justify-center hover:bg-pink-50 transition-all"
                          >
                            <Minus size={18} className="text-pink-600" />
                          </button>
                          <span className="text-gray-900 font-bold text-xl w-12 text-center">{quantity}</span>
                          <button
                            onClick={() => setQuantity(quantity + 1)}
                            className="w-10 h-10 rounded-full bg-white border-2 border-pink-300 flex items-center justify-center hover:bg-pink-50 transition-all"
                          >
                            <Plus size={18} className="text-pink-600" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <button className="w-full group relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 rounded-2xl blur-xl opacity-60 group-hover:opacity-100 transition-opacity"></div>
                    <Link to={'/checkout'} className="relative bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 text-white px-8 py-6 rounded-2xl shadow-xl transform group-hover:scale-105 transition-all text-xl font-bold flex items-center justify-center gap-3">
                      <ShoppingCart size={24} />
                      <span>Proceed to Checkout</span>
                    </Link>
                  </button>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex justify-between items-center mt-12 pt-8 border-t border-gray-200">
                <button
                  onClick={handleBack}
                  disabled={step === 1}
                  className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${
                    step === 1
                      ? 'text-gray-400 cursor-not-allowed'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <ChevronLeft size={20} />
                  <span>Back</span>
                </button>

                {step < getMaxStep() ? (
                  <button
                    onClick={handleNext}
                    disabled={!canProceed()}
                    className={`flex items-center gap-2 px-8 py-3 rounded-xl font-semibold transition-all ${
                      canProceed()
                        ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white hover:shadow-lg'
                        : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    <span>Continue</span>
                    <ChevronRight size={20} />
                  </button>
                ) : (
                  <div className="text-sm text-gray-600 font-semibold">
                    Review your order and proceed to checkout
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default OrderCakePage;