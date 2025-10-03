//pages/Home.jsx
import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ShoppingCart, Menu, X, Facebook, Instagram, Twitter, Phone, Mail, MapPin, Star, Sparkles, Heart, Gift } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import logo from "../assets/cake-logo.png"

// Navbar Component
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate()

  useEffect(() => {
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
              <div className="absolute inset-0 rounded-2xl blur-lg opacity-60 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative p-3 rounded-2xl shadow-lg transform group-hover:scale-110 transition-transform">
              <img src={logo} className='w-12'/>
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
            <Link to={"/order-cake"}  className="relative text-gray-700 hover:text-pink-600 transition-colors font-semibold group">
              Cakes
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-pink-500 to-rose-500 group-hover:w-full transition-all duration-300"></span>
            </Link>
            <Link to={"/small-chops"} className="relative text-gray-700 hover:text-pink-600 transition-colors font-semibold group">
              Small Chops
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-pink-500 to-rose-500 group-hover:w-full transition-all duration-300"></span>
            </Link>
          
            {/* <a href="#contact" className="relative text-gray-700 hover:text-pink-600 transition-colors font-semibold group">
              Contact
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-pink-500 to-rose-500 group-hover:w-full transition-all duration-300"></span>
            </a> */}
            <button className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 rounded-full blur-lg opacity-60 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 text-white px-8 py-3 rounded-full shadow-lg transform group-hover:scale-105 transition-all flex items-center gap-2 font-semibold">
                <ShoppingCart size={18} />
                <span>Order Now</span>
              </div>
            </button>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-700 p-2">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="md:hidden pb-6 animate-fadeIn">
            <div className="flex flex-col space-y-4">
              <a href="#home" className="text-gray-700 hover:text-pink-500 transition-colors font-semibold py-2 px-4 rounded-lg hover:bg-pink-50">Home</a>
              <a href="#cakes" className="text-gray-700 hover:text-pink-500 transition-colors font-semibold py-2 px-4 rounded-lg hover:bg-pink-50">Cakes</a>
              <a href="#small-chops" className="text-gray-700 hover:text-pink-500 transition-colors font-semibold py-2 px-4 rounded-lg hover:bg-pink-50">Small Chops</a>
              <a href="#about" className="text-gray-700 hover:text-pink-500 transition-colors font-semibold py-2 px-4 rounded-lg hover:bg-pink-50">About</a>
              <a href="#contact" className="text-gray-700 hover:text-pink-500 transition-colors font-semibold py-2 px-4 rounded-lg hover:bg-pink-50">Contact</a>
              <button className="bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 text-white px-6 py-3 rounded-full shadow-lg transition-all flex items-center justify-center gap-2 w-full font-semibold">
                <ShoppingCart size={18} />
                <span>Order Now</span>
              </button>
            </div>
          </div>
        )}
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
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-6 group">
              <div className="relative">
                <div className="absolute inset-0 bg-pink-400 rounded-2xl blur-xl opacity-60"></div>
                <div className="relative bg-gradient-to-br from-pink-400 to-rose-500 p-3 rounded-2xl">
                  <Sparkles className="text-white" size={24} />
                </div>
              </div>
              <h3 className="text-3xl font-black bg-gradient-to-r from-pink-200 to-rose-200 bg-clip-text text-transparent">
                The Cake Company
              </h3>
            </div>
            <p className="text-pink-100 mb-6 max-w-md leading-relaxed">
              Creating delicious memories one cake at a time. We specialize in custom cakes, small chops, and treats that make every occasion special.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="group relative">
                <div className="absolute inset-0 bg-pink-400 rounded-xl blur-md opacity-0 group-hover:opacity-60 transition-opacity"></div>
                <div className="relative w-12 h-12 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center hover:bg-white/20 transition-all border border-white/20">
                  <Facebook size={20} />
                </div>
              </a>
              <a href="#" className="group relative">
                <div className="absolute inset-0 bg-pink-400 rounded-xl blur-md opacity-0 group-hover:opacity-60 transition-opacity"></div>
                <div className="relative w-12 h-12 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center hover:bg-white/20 transition-all border border-white/20">
                  <Instagram size={20} />
                </div>
              </a>
              <a href="#" className="group relative">
                <div className="absolute inset-0 bg-pink-400 rounded-xl blur-md opacity-0 group-hover:opacity-60 transition-opacity"></div>
                <div className="relative w-12 h-12 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center hover:bg-white/20 transition-all border border-white/20">
                  <Twitter size={20} />
                </div>
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-bold text-pink-200 mb-6 flex items-center gap-2">
              <Star className="text-pink-400" size={20} />
              Quick Links
            </h4>
            <ul className="space-y-3">
              <li><a href="#home" className="text-pink-100 hover:text-white transition-colors hover:translate-x-1 inline-block">Home</a></li>
              <li><a href="#cakes" className="text-pink-100 hover:text-white transition-colors hover:translate-x-1 inline-block">Our Cakes</a></li>
              <li><a href="#small-chops" className="text-pink-100 hover:text-white transition-colors hover:translate-x-1 inline-block">Small Chops</a></li>
              <li><a href="#about" className="text-pink-100 hover:text-white transition-colors hover:translate-x-1 inline-block">About Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-bold text-pink-200 mb-6 flex items-center gap-2">
              <Gift className="text-pink-400" size={20} />
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-pink-100 group">
                <MapPin size={20} className="text-pink-400 mt-1 flex-shrink-0 group-hover:scale-110 transition-transform" />
                <span>Abuja, Nigeria</span>
              </li>
              <li className="flex items-center gap-3 text-pink-100 group">
                <Phone size={20} className="text-pink-400 flex-shrink-0 group-hover:scale-110 transition-transform" />
                <span>+234 XXX XXX XXXX</span>
              </li>
              <li className="flex items-center gap-3 text-pink-100 group">
                <Mail size={20} className="text-pink-400 flex-shrink-0 group-hover:scale-110 transition-transform" />
                <span>info@thecakecompany.ng</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8 text-center">
          <p className="text-pink-200">
            &copy; {new Date().getFullYear()} The Cake Company. Crafted with <Heart className="inline text-pink-400" size={16} /> in Abuja
          </p>
        </div>
      </div>
    </footer>
  );
};

// Landing Page Component
const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const cakeImages = [
    { id: 1, title: "Chocolate Delight", subtitle: "Rich & Decadent", emoji: "🍫", gradient: "from-amber-400 via-orange-400 to-amber-500" },
    { id: 2, title: "Strawberry Dream", subtitle: "Fresh & Sweet", emoji: "🍓", gradient: "from-pink-400 via-rose-400 to-pink-500" },
    { id: 3, title: "Vanilla Paradise", subtitle: "Classic & Elegant", emoji: "🌟", gradient: "from-yellow-300 via-amber-300 to-yellow-400" },
    { id: 4, title: "Red Velvet Classic", subtitle: "Smooth & Luxurious", emoji: "❤️", gradient: "from-red-400 via-rose-500 to-red-500" },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % cakeImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % cakeImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + cakeImages.length) % cakeImages.length);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-rose-50">
      <Navbar />

      {/* Hero Section */}
      <section id="home" className="relative pt-32 pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-rose-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" style={{animationDelay: '2s'}}></div>
          <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{animationDelay: '4s'}}></div>
        </div>

        <div className="relative max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-100 to-rose-100 px-6 py-3 rounded-full border border-pink-200 shadow-lg">
                <Sparkles className="text-pink-500" size={20} />
                <span className="text-pink-700 font-semibold">Premium Cakes & Treats</span>
              </div>
              
              <h1 className="text-6xl md:text-7xl font-black text-gray-900 leading-tight">
                Sweeten Your
                <span className="block mt-2 bg-gradient-to-r from-pink-600 via-rose-500 to-pink-600 bg-clip-text text-transparent animate-gradient">
                  Special Moments
                </span>
              </h1>
              
              <p className="text-xl text-gray-600 leading-relaxed">
                From custom cakes to delicious small chops, we create treats that make every celebration unforgettable. 
                <span className="font-semibold text-pink-600"> Serving Abuja with love and sweetness.</span>
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="group relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 rounded-2xl blur-xl opacity-60 group-hover:opacity-100 transition-opacity"></div>
                  <Link to={"/order-cake"} className="relative bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 text-white px-10 py-5 rounded-2xl shadow-xl transform group-hover:scale-105 transition-all text-lg font-bold flex items-center justify-center gap-2">
                    <span>Order Your Cake</span>
                    <ChevronRight size={20} />
                  </Link>
                </button>
                
                {/* <button className="group relative bg-white border-2 border-pink-300 text-pink-600 px-10 py-5 rounded-2xl hover:border-pink-500 transition-all text-lg font-bold shadow-xl hover:shadow-2xl transform hover:scale-105">
                  View Menu
                </button> */}
              </div>

              <div className="flex items-center gap-8 pt-4">
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    {[1,2,3,4].map(i => (
                      <div key={i} className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-400 to-rose-500 border-2 border-white flex items-center justify-center text-white font-bold shadow-lg">
                        {i === 4 ? '👑' : '😊'}
                      </div>
                    ))}
                  </div>
                  <div>
                    <div className="flex gap-1">
                      {[1,2,3,4,5].map(i => <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />)}
                    </div>
                    <p className="text-sm text-gray-600 font-semibold">500+ Happy Customers</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-pink-400 to-rose-500 rounded-[3rem] transform rotate-6 blur-2xl opacity-30"></div>
              <div className="relative bg-gradient-to-br from-white to-pink-50 rounded-[3rem] p-12 shadow-2xl border border-pink-100 backdrop-blur-sm">
                <div className="relative">
                  <div className="absolute -top-6 -right-6 bg-gradient-to-br from-pink-500 to-rose-500 text-white px-6 py-3 rounded-2xl shadow-xl font-bold transform rotate-12">
                    Fresh Daily! 🎂
                  </div>
                  <div className="aspect-square bg-gradient-to-br from-pink-200 via-rose-200 to-pink-300 rounded-3xl flex items-center justify-center shadow-inner relative overflow-hidden">
                    <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxjaXJjbGUgY3g9IjIwIiBjeT0iMjAiIHI9IjMiIGZpbGw9IiNmZmYiIG9wYWNpdHk9Ii4zIi8+PC9nPjwvc3ZnPg==')] opacity-30"></div>
                    <span className="text-9xl relative z-10 animate-bounce">🎂</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Carousel Section */}
      <section className="py-24 bg-gradient-to-b from-white via-pink-50 to-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAiIGhlaWdodD0iODAiIHZpZXdCb3g9IjAgMCA4MCA4MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxjaXJjbGUgY3g9IjQwIiBjeT0iNDAiIHI9IjIiIGZpbGw9IiNmOWE4ZDQiIG9wYWNpdHk9Ii4zIi8+PC9nPjwvc3ZnPg==')] opacity-40"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-100 to-rose-100 px-6 py-3 rounded-full border border-pink-200 shadow-lg mb-6">
              <Sparkles className="text-pink-500" size={20} />
              <span className="text-pink-700 font-semibold">Our Gallery</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-black text-gray-900 mb-6">
              Our Delicious <span className="bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent">Creations</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Handcrafted with love and premium ingredients, each creation is a masterpiece
            </p>
          </div>

          <div className="relative max-w-5xl mx-auto">
            <div className="overflow-hidden rounded-[3rem] shadow-2xl">
              <div className="relative h-[500px]">
                {cakeImages.map((cake, index) => (
                  <div
                    key={cake.id}
                    className={`absolute inset-0 transition-all duration-700 ${
                      index === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                    }`}
                  >
                    <div className={`w-full h-full bg-gradient-to-br ${cake.gradient} flex flex-col items-center justify-center relative overflow-hidden`}>
                      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxjaXJjbGUgY3g9IjMwIiBjeT0iMzAiIHI9IjMiIGZpbGw9IiNmZmYiIG9wYWNpdHk9Ii4yIi8+PC9nPjwvc3ZnPg==')] opacity-30"></div>
                      <div className="text-center relative z-10">
                        <span className="text-9xl mb-6 block animate-bounce">{cake.emoji}</span>
                        <h3 className="text-5xl font-black text-white mb-3 drop-shadow-lg">{cake.title}</h3>
                        <p className="text-2xl text-white/90 font-semibold">{cake.subtitle}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 -translate-y-1/2 group"
            >
              <div className="absolute inset-0 bg-pink-400 rounded-2xl blur-xl opacity-0 group-hover:opacity-60 transition-opacity"></div>
              <div className="relative bg-white/95 hover:bg-white p-4 rounded-2xl shadow-2xl transition-all hover:scale-110">
                <ChevronLeft className="text-pink-500" size={28} />
              </div>
            </button>
            
            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 -translate-y-1/2 group"
            >
              <div className="absolute inset-0 bg-pink-400 rounded-2xl blur-xl opacity-0 group-hover:opacity-60 transition-opacity"></div>
              <div className="relative bg-white/95 hover:bg-white p-4 rounded-2xl shadow-2xl transition-all hover:scale-110">
                <ChevronRight className="text-pink-500" size={28} />
              </div>
            </button>

            <div className="flex justify-center gap-3 mt-8">
              {cakeImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`transition-all rounded-full ${
                    index === currentSlide 
                      ? 'bg-gradient-to-r from-pink-500 to-rose-500 w-12 h-4 shadow-lg' 
                      : 'bg-pink-300 w-4 h-4 hover:bg-pink-400'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-rose-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-pulse" style={{animationDelay: '3s'}}></div>
        
        <div className="relative max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-br from-pink-400 to-rose-500 rounded-3xl transform group-hover:scale-105 transition-transform blur-xl opacity-0 group-hover:opacity-30"></div>
              <div className="relative bg-white p-10 rounded-3xl shadow-xl hover:shadow-2xl transition-all border border-pink-100 backdrop-blur-sm h-full">
                <div className="relative mb-6">
                  <div className="absolute inset-0 bg-gradient-to-br from-pink-400 to-rose-500 rounded-3xl blur-lg opacity-60"></div>
                  <div className="relative w-20 h-20 bg-gradient-to-br from-pink-500 to-rose-500 rounded-3xl flex items-center justify-center shadow-xl transform group-hover:scale-110 transition-transform">
                    <span className="text-4xl">🎂</span>
                  </div>
                </div>
                <h3 className="text-3xl font-black text-gray-900 mb-4">Custom Cakes</h3>
                <p className="text-gray-600 leading-relaxed text-lg">
                  Choose your size, flavor, and filling. We create personalized cakes that match your vision perfectly.
                </p>
                <div className="mt-6 flex items-center gap-2 text-pink-600 font-semibold group-hover:gap-3 transition-all">
                  <span>Learn More</span>
                  <ChevronRight size={20} />
                </div>
              </div>
            </div>

            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-br from-pink-400 to-rose-500 rounded-3xl transform group-hover:scale-105 transition-transform blur-xl opacity-0 group-hover:opacity-30"></div>
              <div className="relative bg-white p-10 rounded-3xl shadow-xl hover:shadow-2xl transition-all border border-pink-100 backdrop-blur-sm h-full">
                <div className="relative mb-6">
                  <div className="absolute inset-0 bg-gradient-to-br from-pink-400 to-rose-500 rounded-3xl blur-lg opacity-60"></div>
                  <div className="relative w-20 h-20 bg-gradient-to-br from-pink-500 to-rose-500 rounded-3xl flex items-center justify-center shadow-xl transform group-hover:scale-110 transition-transform">
                    <span className="text-4xl">🥟</span>
                  </div>
                </div>
                <h3 className="text-3xl font-black text-gray-900 mb-4">Small Chops</h3>
                <p className="text-gray-600 leading-relaxed text-lg">
                  Build your perfect box with samosas, spring rolls, puff puff, and more delicious Nigerian snacks.
                </p>
                <div className="mt-6 flex items-center gap-2 text-pink-600 font-semibold group-hover:gap-3 transition-all">
                  <span>Learn More</span>
                  <ChevronRight size={20} />
                </div>
              </div>
            </div>

            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-br from-pink-400 to-rose-500 rounded-3xl transform group-hover:scale-105 transition-transform blur-xl opacity-0 group-hover:opacity-30"></div>
              <div className="relative bg-white p-10 rounded-3xl shadow-xl hover:shadow-2xl transition-all border border-pink-100 backdrop-blur-sm h-full">
                <div className="relative mb-6">
                  <div className="absolute inset-0 bg-gradient-to-br from-pink-400 to-rose-500 rounded-3xl blur-lg opacity-60"></div>
                  <div className="relative w-20 h-20 bg-gradient-to-br from-pink-500 to-rose-500 rounded-3xl flex items-center justify-center shadow-xl transform group-hover:scale-110 transition-transform">
                    <span className="text-4xl">🚚</span>
                  </div>
                </div>
                <h3 className="text-3xl font-black text-gray-900 mb-4">Abuja Delivery</h3>
                <p className="text-gray-600 leading-relaxed text-lg">
                  Fast and reliable delivery across all areas of Abuja. Fresh treats delivered right to your door.
                </p>
                <div className="mt-6 flex items-center gap-2 text-pink-600 font-semibold group-hover:gap-3 transition-all">
                  <span>Learn More</span>
                  <ChevronRight size={20} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-pink-600 via-rose-600 to-pink-700"></div>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGcgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIj48Y2lyY2xlIGN4PSI1MCIgY3k9IjUwIiByPSI0IiBmaWxsPSIjZmZmIiBvcGFjaXR5PSIuMSIvPjwvZz48L3N2Zz4=')] opacity-30"></div>
        
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full border border-white/30 shadow-lg mb-8">
            <Heart className="text-white fill-white" size={20} />
            <span className="text-white font-semibold">Special Offer</span>
          </div>
          
          <h2 className="text-5xl md:text-6xl font-black text-white mb-6 leading-tight">
            Ready to Order Something Sweet?
          </h2>
          <p className="text-2xl text-pink-100 mb-12 leading-relaxed">
            Create your perfect cake or build your small chops box today and taste the difference!
          </p>
          
          <button className="group relative">
            <div className="absolute inset-0 bg-white rounded-2xl blur-xl opacity-40 group-hover:opacity-60 transition-opacity"></div>
            <div className="relative bg-white text-pink-600 px-12 py-6 rounded-2xl shadow-2xl transform group-hover:scale-105 transition-all text-xl font-black flex items-center gap-3 mx-auto w-fit">
              <span>Start Your Order</span>
              <ChevronRight size={24} className="group-hover:translate-x-1 transition-transform" />
            </div>
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;