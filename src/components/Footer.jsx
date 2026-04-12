import { Facebook, Twitter, Instagram, Mail, MapPin, Phone, Heart, Sparkles, Star, Zap, ArrowUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

export default function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const quickLinks = [
    { path: '/', label: 'Home', icon: '🏠' },
    { path: '/products', label: 'Shop', icon: '🛍️' },
    { path: '/about', label: 'About Us', icon: 'ℹ️' },
    { path: '/contact', label: 'Contact', icon: '📞' },
  ];

  const customerService = [
    { label: 'Shipping Info', icon: '🚚' },
    { label: 'Returns', icon: '↩️' },
    { label: 'FAQ', icon: '❓' },
    { label: 'Privacy Policy', icon: '🔒' },
  ];

  const socialLinks = [
    { icon: Facebook, label: 'Facebook', color: 'hover:text-blue-400', url: '#' },
    { icon: Twitter, label: 'Twitter', color: 'hover:text-sky-400', url: '#' },
    { icon: Instagram, label: 'Instagram', color: 'hover:text-pink-400', url: '#' },
  ];

  return (
    <footer className="relative mt-16 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900">
        {/* Floating Elements */}
        <div className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full animate-float" style={{ animationDelay: '0s' }}></div>
        <div className="absolute top-20 right-20 w-24 h-24 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-20 left-1/3 w-20 h-20 bg-gradient-to-r from-pink-500/20 to-orange-500/20 rounded-full animate-float" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-10 right-1/3 w-16 h-16 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-full animate-float" style={{ animationDelay: '3s' }}></div>

        {/* Floating Emojis */}
        <div className="absolute top-16 left-1/4 text-2xl animate-float" style={{ animationDelay: '0.5s' }}>✨</div>
        <div className="absolute top-24 right-1/4 text-xl animate-float" style={{ animationDelay: '1.5s' }}>💎</div>
        <div className="absolute bottom-16 left-2/3 text-lg animate-float" style={{ animationDelay: '2.5s' }}>⭐</div>
        <div className="absolute bottom-8 right-1/5 text-base animate-float" style={{ animationDelay: '3.5s' }}>🌟</div>

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 py-16">
          {/* About Section */}
          <div className="space-y-6 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-3 rounded-2xl shadow-lg animate-bounce-slow">
                <Sparkles className="text-white" size={24} />
              </div>
              <div>
                <h3 className="font-black text-2xl bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400 bg-clip-text text-transparent">
                  ShoporaX
                </h3>
                <p className="text-xs text-gray-400 font-semibold tracking-wider uppercase">Premium Shopping</p>
              </div>
            </div>
            <p className="text-gray-300 leading-relaxed font-medium text-sm">
              Your trusted online shopping destination offering a wide range of premium electronics and accessories at unbeatable prices with excellent customer service and lightning-fast delivery.
            </p>
            <div className="flex items-center space-x-2 text-sm text-gray-400">
              <Heart className="text-red-500 animate-pulse" size={16} />
              <span>Made with love for amazing customers</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <h3 className="font-bold text-xl text-white flex items-center gap-2">
              <Zap className="text-yellow-400" size={20} />
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="group flex items-center space-x-3 text-gray-300 hover:text-white transition-all duration-300 hover:translate-x-2 font-medium text-sm"
                    style={{ animationDelay: `${0.1 * index}s` }}
                  >
                    <span className="text-lg group-hover:scale-125 transition-transform duration-300">{link.icon}</span>
                    <span className="group-hover:text-purple-300 transition-colors duration-300">{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service */}
          <div className="space-y-6 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <h3 className="font-bold text-xl text-white flex items-center gap-2">
              <Star className="text-green-400" size={20} />
              Customer Service
            </h3>
            <ul className="space-y-3">
              {customerService.map((service, index) => (
                <li key={service.label}>
                  <a
                    href="#"
                    className="group flex items-center space-x-3 text-gray-300 hover:text-white transition-all duration-300 hover:translate-x-2 font-medium text-sm"
                    style={{ animationDelay: `${0.1 * index}s` }}
                  >
                    <span className="text-lg group-hover:scale-125 transition-transform duration-300">{service.icon}</span>
                    <span className="group-hover:text-purple-300 transition-colors duration-300">{service.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-6 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <h3 className="font-bold text-xl text-white flex items-center gap-2">
              <Mail className="text-blue-400" size={20} />
              Contact Us
            </h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3 group">
                <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-2 rounded-lg group-hover:scale-110 transition-transform duration-300">
                  <Phone size={16} className="text-white" />
                </div>
                <div>
                  <p className="text-gray-300 font-medium text-sm">Phone</p>
                  <p className="text-white font-semibold">+1 (800) 123-4567</p>
                </div>
              </div>
              <div className="flex items-start space-x-3 group">
                <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-2 rounded-lg group-hover:scale-110 transition-transform duration-300">
                  <Mail size={16} className="text-white" />
                </div>
                <div>
                  <p className="text-gray-300 font-medium text-sm">Email</p>
                  <p className="text-white font-semibold">aryan9990raj@gmail.com</p>
                </div>
              </div>
              <div className="flex items-start space-x-3 group">
                <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-2 rounded-lg group-hover:scale-110 transition-transform duration-300">
                  <MapPin size={16} className="text-white" />
                </div>
                <div>
                  <p className="text-gray-300 font-medium text-sm">Address</p>
                  <p className="text-white font-semibold leading-tight">Swastik Vihar Dhurwa,<br />Ranchi (Jharkhand) 834004</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="border-t border-gray-700/50 py-12 animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
          <div className="text-center space-y-6">
            <h3 className="text-2xl font-bold text-white">Stay Connected</h3>
            <p className="text-gray-300 max-w-md mx-auto font-medium">
              Subscribe to our newsletter for exclusive deals, new product launches, and shopping tips!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-6 py-3 rounded-2xl bg-white/10 backdrop-blur-sm border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 font-medium"
              />
              <button className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-pink-600 hover:to-purple-600 text-white font-bold rounded-2xl transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-purple-500/50 active:scale-95">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Social Media and Copyright */}
        <div className="border-t border-gray-700/50 py-8 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
          <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
            <div className="flex flex-col items-center md:items-start space-y-2">
              <p className="text-gray-300 font-semibold text-sm">
                &copy; 2026 ShoporaX. All rights reserved.
              </p>
              <p className="text-gray-400 text-xs flex items-center gap-1">
                Made with <Heart className="text-red-500 animate-pulse" size={12} /> by ShoporaX Team
              </p>
            </div>

            {/* Social Media Icons */}
            <div className="flex items-center space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={social.label}
                  href={social.url}
                  className={`p-3 rounded-2xl bg-white/10 backdrop-blur-sm border border-gray-600 text-gray-300 transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-purple-500/30 ${social.color} group`}
                  title={social.label}
                  style={{ animationDelay: `${0.1 * index}s` }}
                >
                  <social.icon size={20} className="group-hover:scale-125 transition-transform duration-300" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 p-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-pink-600 hover:to-purple-600 text-white rounded-2xl shadow-lg hover:shadow-purple-500/50 transition-all duration-300 hover:scale-110 active:scale-95 animate-bounce-slow z-50 group"
          title="Scroll to top"
        >
          <ArrowUp size={20} className="group-hover:scale-125 transition-transform duration-300" />
        </button>
      )}

      {/* Add Animations */}
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </footer>
  );
}
