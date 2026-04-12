import { Link } from 'react-router-dom';
import { Star, Truck, Shield, Headphones, Award, RefreshCw, Package, Users, Zap } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { products } from '../utils/products';

export default function Home() {
  const features = [
    {
      icon: Truck,
      title: 'Fast & Free Shipping',
      description: 'Free shipping on orders over ₹4150. Lightning-fast delivery across India.',
      stat: '2-3 Days',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Shield,
      title: 'Secure Payments',
      description: '100% secure transactions with multiple payment options. Your data is protected.',
      stat: '256-bit SSL',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: Headphones,
      title: '24/7 Support',
      description: 'Round-the-clock customer support. We\'re here to help you anytime.',
      stat: 'Always Online',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: RefreshCw,
      title: 'Easy Returns',
      description: '30-day hassle-free returns. Not satisfied? Get your money back instantly.',
      stat: '30 Days',
      color: 'from-orange-500 to-red-500'
    },
    {
      icon: Award,
      title: 'Quality Guarantee',
      description: 'Premium quality products with manufacturer warranty. Only the best for you.',
      stat: '100% Genuine',
      color: 'from-yellow-500 to-amber-500'
    },
    {
      icon: Package,
      title: 'Wide Selection',
      description: 'Over 10,000+ products across categories. Find everything you need in one place.',
      stat: '10K+ Products',
      color: 'from-indigo-500 to-purple-500'
    },
  ];

  return (
    <div className="min-h-screen bg-[var(--color-secondary)] text-[var(--color-text)]">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-800 text-white py-20 relative overflow-hidden min-h-screen flex items-center">
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-20 h-20 bg-gradient-to-r from-pink-400 to-purple-500 rounded-full opacity-20 animate-bounce" style={{ animationDelay: '0s', animationDuration: '3s' }}></div>
          <div className="absolute top-20 right-20 w-16 h-16 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full opacity-30 animate-bounce" style={{ animationDelay: '1s', animationDuration: '4s' }}></div>
          <div className="absolute bottom-20 left-20 w-12 h-12 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full opacity-25 animate-bounce" style={{ animationDelay: '2s', animationDuration: '3.5s' }}></div>
          <div className="absolute bottom-32 right-32 w-24 h-24 bg-gradient-to-r from-green-400 to-teal-500 rounded-full opacity-20 animate-bounce" style={{ animationDelay: '0.5s', animationDuration: '4.5s' }}></div>

          {/* Floating Shopping Icons */}
          <div className="absolute top-1/4 left-1/4 text-4xl animate-float" style={{ animationDelay: '0s' }}>🛍️</div>
          <div className="absolute top-1/3 right-1/3 text-3xl animate-float" style={{ animationDelay: '1s' }}>💳</div>
          <div className="absolute bottom-1/3 left-1/3 text-3xl animate-float" style={{ animationDelay: '2s' }}>🚚</div>
          <div className="absolute bottom-1/4 right-1/4 text-4xl animate-float" style={{ animationDelay: '0.5s' }}>⭐</div>
          <div className="absolute top-1/2 left-1/2 text-2xl animate-float" style={{ animationDelay: '1.5s' }}>💎</div>

          {/* Animated Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-pink-500/20 via-purple-500/20 to-cyan-500/20 animate-pulse"></div>
          <div className="absolute inset-0 bg-gradient-to-br from-transparent via-purple-500/10 to-pink-500/10 animate-gradient-shift"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              {/* Animated Welcome Text */}
              <div className="animate-fade-in-up">
                <div className="inline-block px-4 py-2 bg-gradient-to-r from-pink-500/20 to-purple-500/20 rounded-full mb-6 backdrop-blur-sm border border-white/20">
                  <span className="text-sm font-bold animate-pulse">✨ Welcome to the Future of Shopping ✨</span>
                </div>

                <h1 className="text-4xl md:text-6xl lg:text-7xl font-black mb-6 leading-tight">
                  <span className="bg-gradient-to-r from-cyan-400 via-pink-500 to-yellow-400 bg-clip-text text-transparent drop-shadow-lg animate-gradient-x">
                    Welcome to
                  </span>
                  <br />
                  <span className="bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent text-5xl md:text-6xl lg:text-8xl drop-shadow-lg animate-bounce-slow relative">
                    🛍️ ShoporaX 🛍️
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full animate-ping"></div>
                  </span>
                </h1>

                <p className="text-lg md:text-xl lg:text-2xl mb-8 opacity-95 font-semibold animate-fade-in leading-relaxed max-w-2xl">
                  Your ultimate destination for premium electronics and accessories at unbeatable prices.
                  <span className="text-cyan-300 font-bold"> Discover • Shop • Enjoy</span>
                </p>
              </div>

              {/* Animated Stats */}
                <div className="grid grid-cols-3 gap-4 md:gap-6 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                <div className="text-center p-4 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
                  <div className="text-3xl font-black text-cyan-300 animate-count-up">10K+</div>
                  <div className="text-sm font-semibold opacity-90">Products</div>
                </div>
                <div className="text-center p-4 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
                  <div className="text-3xl font-black text-pink-300 animate-count-up">50K+</div>
                  <div className="text-sm font-semibold opacity-90">Happy Customers</div>
                </div>
                <div className="text-center p-4 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
                  <div className="text-3xl font-black text-yellow-300 animate-count-up">4.9★</div>
                  <div className="text-sm font-semibold opacity-90">Rating</div>
                </div>
              </div>

              {/* Enhanced CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
                <Link
                  to="/products"
                  className="group relative inline-flex items-center justify-center px-6 md:px-8 py-3 md:py-4 rounded-full font-black text-base md:text-lg bg-gradient-to-r from-pink-500 to-purple-600 hover:from-purple-600 hover:to-pink-500 transition-all duration-500 transform hover:scale-110 shadow-2xl hover:shadow-pink-500/25 overflow-hidden"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Shop Now 🚀
                    <div className="w-2 h-2 bg-white rounded-full animate-ping"></div>
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </Link>

                <Link
                  to="/about"
                  className="group inline-flex items-center justify-center px-6 md:px-8 py-3 md:py-4 rounded-full font-bold text-base md:text-lg border-2 border-white/30 hover:border-white/60 bg-white/5 hover:bg-white/10 backdrop-blur-sm transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  <span className="flex items-center gap-2">
                    Learn More
                    <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
                  </span>
                </Link>
              </div>
            </div>

            {/* Enhanced Right Side */}
            <div className="text-center animate-fade-in-right space-y-6">
              {/* Animated Offer Card */}
              <div className="bg-gradient-to-br from-cyan-300 via-purple-400 to-pink-400 rounded-3xl p-8 shadow-2xl transform hover:scale-105 transition-all duration-500 animate-float relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/20 to-pink-400/20 animate-pulse"></div>
                <div className="relative z-10">
                  <div className="inline-block p-3 bg-white/20 rounded-full mb-4 animate-spin-slow">
                    <span className="text-3xl">⚡</span>
                  </div>
                  <h2 className="text-2xl md:text-3xl lg:text-4xl font-black mb-3 text-purple-900 group-hover:text-purple-800 transition-colors">
                    Limited Time Offer
                  </h2>
                  <p className="text-lg md:text-xl lg:text-2xl mb-6 font-black text-purple-800">
                    Up to <span className="text-pink-600 animate-pulse">50% OFF</span> on select items
                  </p>
                  <div className="text-6xl md:text-7xl font-black animate-bounce-slow mb-4">🛍️</div>
                  <div className="flex justify-center gap-2">
                    <div className="w-3 h-3 bg-pink-500 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
                    <div className="w-3 h-3 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    <div className="w-3 h-3 bg-cyan-500 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                  </div>
                </div>
              </div>

              {/* Trust Indicators */}
              <div className="flex justify-center gap-4 md:gap-6 animate-fade-in-up" style={{ animationDelay: '0.7s' }}>
                <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
                  <span className="text-green-400">🔒</span>
                  <span className="text-sm font-semibold">Secure</span>
                </div>
                <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
                  <span className="text-blue-400">🚚</span>
                  <span className="text-sm font-semibold">Fast Delivery</span>
                </div>
                <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
                  <span className="text-yellow-400">⭐</span>
                  <span className="text-sm font-semibold">Top Rated</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-50/50 to-pink-50/50 rounded-3xl"></div>
        <div className="relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-black mb-4">
              <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 bg-clip-text text-transparent">
                Why Shop With Us
              </span>
            </h2>
            <p className="text-base md:text-lg lg:text-xl opacity-80 font-semibold max-w-2xl mx-auto" style={{ color: 'var(--color-text)' }}>
              Discover why thousands of customers choose ShoporaX for their shopping needs. We're committed to providing the best online shopping experience.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="group p-8 rounded-2xl shadow-lg hover:shadow-2xl border transition-all duration-500 transform hover:scale-105 hover:-translate-y-3 animate-fade-in-up relative overflow-hidden"
                  style={{
                    backgroundColor: 'var(--color-primary)',
                    borderColor: 'var(--color-border)',
                    animationDelay: `${index * 0.1}s`
                  }}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
                  <div className="relative z-10">
                    <div className={`mb-6 inline-block p-4 rounded-2xl bg-gradient-to-br ${feature.color} group-hover:scale-110 transition-all duration-300 shadow-lg`}>
                      <Icon className="text-white" size={32} />
                    </div>
                    <div className={`inline-block px-3 py-1 rounded-full text-xs font-bold text-white bg-gradient-to-r ${feature.color} mb-4 shadow-md`}>
                      {feature.stat}
                    </div>
                    <h3 className="text-xl font-bold mb-3" style={{ color: 'var(--color-text)' }}>{feature.title}</h3>
                    <p className="font-semibold opacity-80 leading-relaxed" style={{ color: 'var(--color-text)' }}>{feature.description}</p>
                  </div>
                  <div className="absolute -bottom-2 -right-2 w-20 h-20 bg-gradient-to-br from-purple-200 to-pink-200 rounded-full opacity-20 group-hover:opacity-30 transition-opacity duration-300"></div>
                </div>
              );
            })}
          </div>
          <div className="text-center mt-12">
            <div className="inline-flex items-center gap-4 bg-gradient-to-r from-purple-100 to-pink-100 px-6 py-3 rounded-full shadow-md">
              <Users className="text-purple-600" size={24} />
              <span className="font-bold text-purple-800">Trusted by 50,000+ Happy Customers</span>
              <Zap className="text-pink-600" size={24} />
            </div>
          </div>
        </div>
      </div>

      {/* Best Sellers Section */}
      <div className="py-20 relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0" style={{ backgroundColor: 'var(--color-secondary)' }}>
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-50/30 via-purple-50/20 to-pink-50/30"></div>

          {/* Floating Elements */}
          <div className="absolute top-10 left-10 w-16 h-16 bg-gradient-to-r from-pink-400 to-purple-500 rounded-full opacity-10 animate-float" style={{ animationDelay: '0s' }}></div>
          <div className="absolute top-20 right-20 w-12 h-12 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full opacity-15 animate-float" style={{ animationDelay: '2s' }}></div>
          <div className="absolute bottom-20 left-1/4 w-20 h-20 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full opacity-10 animate-float" style={{ animationDelay: '1s' }}></div>
          <div className="absolute bottom-32 right-1/3 w-14 h-14 bg-gradient-to-r from-green-400 to-teal-500 rounded-full opacity-12 animate-float" style={{ animationDelay: '3s' }}></div>

          {/* Animated Stars */}
          <div className="absolute top-1/4 left-1/4 text-2xl animate-pulse" style={{ animationDelay: '0s' }}>⭐</div>
          <div className="absolute top-1/3 right-1/3 text-xl animate-pulse" style={{ animationDelay: '1s' }}>✨</div>
          <div className="absolute bottom-1/3 left-1/3 text-2xl animate-pulse" style={{ animationDelay: '2s' }}>🌟</div>
          <div className="absolute bottom-1/4 right-1/4 text-xl animate-pulse" style={{ animationDelay: '0.5s' }}>💫</div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Enhanced Header */}
          <div className="text-center mb-16">
            <div className="inline-block mb-6">
              <div className="bg-gradient-to-r from-orange-400 via-red-500 to-pink-500 p-4 rounded-full animate-bounce-slow shadow-2xl">
                <span className="text-4xl">🔥</span>
              </div>
            </div>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black mb-6 animate-fade-in-up">
              <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 bg-clip-text text-transparent animate-gradient-x">
                🔥 Best Sellers 🔥
              </span>
            </h2>

            <p className="text-lg md:text-xl lg:text-2xl font-semibold text-center mb-8 opacity-90 animate-fade-in max-w-3xl mx-auto leading-relaxed" style={{ color: 'var(--color-text)' }}>
              Discover our <span className="text-purple-600 font-black">most popular</span> products that customers absolutely
              <span className="text-pink-600 font-black animate-pulse"> love ❤️</span>
            </p>

            {/* Animated Stats */}
            <div className="flex justify-center gap-4 md:gap-8 mb-8 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
              <div className="bg-white/80 backdrop-blur-sm px-6 py-3 rounded-2xl shadow-lg border border-purple-200">
                <div className="text-2xl font-black text-purple-600 animate-count-up">1M+</div>
                <div className="text-sm font-semibold text-gray-600">Products Sold</div>
              </div>
              <div className="bg-white/80 backdrop-blur-sm px-6 py-3 rounded-2xl shadow-lg border border-pink-200">
                <div className="text-2xl font-black text-pink-600 animate-count-up">4.9★</div>
                <div className="text-sm font-semibold text-gray-600">Avg Rating</div>
              </div>
              <div className="bg-white/80 backdrop-blur-sm px-6 py-3 rounded-2xl shadow-lg border border-cyan-200">
                <div className="text-2xl font-black text-cyan-600 animate-count-up">24/7</div>
                <div className="text-sm font-semibold text-gray-600">Support</div>
              </div>
            </div>
          </div>

          {/* Enhanced Swiper */}
          <div className="relative">
            <Swiper
              modules={[Autoplay, Navigation, Pagination]}
              spaceBetween={30}
              slidesPerView={1}
              navigation={{
                nextEl: '.swiper-button-next-custom',
                prevEl: '.swiper-button-prev-custom',
              }}
              pagination={{
                clickable: true,
                dynamicBullets: true,
              }}
              autoplay={{
                delay: 4000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true
              }}
              breakpoints={{
                640: { slidesPerView: 2, spaceBetween: 20 },
                768: { slidesPerView: 3, spaceBetween: 25 },
                1024: { slidesPerView: 4, spaceBetween: 30 },
              }}
              className="pb-12"
            >
              {products.slice(0, 8).map((product, index) => (
                <SwiperSlide key={product.id} className="h-auto">
                  <div
                    className="group rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl border transition-all duration-500 transform hover:scale-105 hover:-translate-y-4 animate-fade-in-up relative h-full flex flex-col"
                    style={{
                      backgroundColor: 'var(--color-primary)',
                      borderColor: 'var(--color-border)',
                      animationDelay: `${index * 0.1}s`
                    }}
                  >
                    {/* Enhanced Image Container */}
                    <div className="relative overflow-hidden h-56 group-hover:h-60 transition-all duration-500">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:rotate-1"
                      />

                      {/* Animated Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                      {/* Enhanced Badges */}
                      <div className="absolute top-3 right-3 animate-bounce-slow">
                        <div className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-3 py-1.5 rounded-full text-xs font-black shadow-lg transform hover:scale-110 transition-transform">
                          🔥 HOT
                        </div>
                      </div>

                      {product.rating >= 4.5 && (
                        <div className="absolute top-3 left-3 animate-pulse">
                          <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-white px-3 py-1.5 rounded-full text-xs font-black shadow-lg flex items-center gap-1">
                            <span>⭐</span> BEST
                          </div>
                        </div>
                      )}

                      {/* New Badge for Animation */}
                      {index < 2 && (
                        <div className="absolute bottom-3 left-3 animate-bounce">
                          <div className="bg-gradient-to-r from-green-400 to-blue-500 text-white px-2 py-1 rounded-full text-xs font-bold shadow-lg">
                            NEW!
                          </div>
                        </div>
                      )}

                      {/* Hover Effect Particles */}
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-pink-400 rounded-full animate-ping" style={{ animationDelay: '0s' }}></div>
                        <div className="absolute top-1/3 right-1/3 w-1.5 h-1.5 bg-purple-400 rounded-full animate-ping" style={{ animationDelay: '0.2s' }}></div>
                        <div className="absolute bottom-1/3 left-1/3 w-2 h-2 bg-cyan-400 rounded-full animate-ping" style={{ animationDelay: '0.4s' }}></div>
                      </div>
                    </div>

                    {/* Enhanced Content */}
                    <div className="p-6 flex-1 flex flex-col group-hover:bg-gradient-to-br group-hover:from-purple-50/50 group-hover:to-pink-50/50 transition-all duration-300">
                      <h3 className="font-black text-lg mb-3 line-clamp-2 group-hover:text-purple-600 transition-colors duration-300 leading-tight" style={{ color: 'var(--color-text)' }}>
                        {product.name}
                      </h3>

                      {/* Enhanced Rating */}
                      <div className="flex items-center mb-4 animate-fade-in">
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              size={18}
                              className={`transition-all duration-300 ${
                                i < Math.floor(product.rating)
                                  ? 'text-yellow-400 fill-current animate-pulse'
                                  : 'text-gray-300'
                              }`}
                              style={{ animationDelay: `${i * 0.1}s` }}
                            />
                          ))}
                        </div>
                        <span className="ml-3 text-sm font-bold text-purple-600 bg-purple-100 px-2 py-1 rounded-full">
                          {product.rating} ⭐
                        </span>
                      </div>

                      {/* Enhanced Price */}
                      <div className="mb-4">
                        <p className="text-3xl font-black text-indigo-600 mb-1 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                          ₹{product.price}
                        </p>
                        <p className="text-sm text-gray-500 line-through">₹{Math.round(product.price * 1.3)}</p>
                      </div>

                      {/* Enhanced Button */}
                      <Link
                        to={`/product/${product.id}`}
                        className="group/btn relative w-full text-center px-6 py-3 rounded-2xl font-black text-white bg-gradient-to-r from-purple-600 to-pink-600 hover:from-pink-600 hover:to-purple-600 transition-all duration-500 transform hover:scale-105 shadow-lg hover:shadow-xl overflow-hidden"
                      >
                        <span className="relative z-10 flex items-center justify-center gap-2">
                          Buy Now 🛒
                          <span className="group-hover/btn:translate-x-1 transition-transform duration-300">→</span>
                        </span>
                        <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-pink-500 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"></div>
                      </Link>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>

            {/* Custom Navigation Buttons */}
            <div className="swiper-button-prev-custom absolute left-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full shadow-lg flex items-center justify-center text-purple-600 hover:bg-purple-600 hover:text-white transition-all duration-300 transform hover:scale-110">
              <span className="text-xl font-bold">‹</span>
            </div>
            <div className="swiper-button-next-custom absolute right-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full shadow-lg flex items-center justify-center text-purple-600 hover:bg-purple-600 hover:text-white transition-all duration-300 transform hover:scale-110">
              <span className="text-xl font-bold">›</span>
            </div>
          </div>

          {/* Enhanced CTA */}
          <div className="text-center mt-12 animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
            <Link
              to="/products"
              className="group relative inline-flex items-center gap-3 px-10 py-4 rounded-full font-black text-lg bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-purple-600 hover:to-indigo-600 text-white transition-all duration-500 transform hover:scale-110 shadow-2xl hover:shadow-purple-500/25 overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-3">
                <span className="text-2xl animate-bounce">🛍️</span>
                View All Products
                <span className="group-hover:translate-x-2 transition-transform duration-300">→</span>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </Link>

            <p className="mt-4 text-sm opacity-70 font-semibold animate-pulse">
              ✨ Over 10,000+ products waiting for you! ✨
            </p>
          </div>
        </div>
      </div>

      {/* Newsletter & CTA Section */}
      <div className="bg-gradient-to-br from-pink-500 via-purple-500 to-indigo-600 text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/20 to-pink-400/20 animate-pulse"></div>
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-black mb-4 animate-fade-in">✨ Get Exclusive Deals</h2>
          <p className="mb-8 opacity-95 font-semibold animate-fade-in text-lg">
            Subscribe to our newsletter and get 15% off your first order! Plus, stay updated with new product launches and special offers.
          </p>
          <div className="flex gap-2 max-w-md mx-auto mb-8 animate-fade-in">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-full text-black focus:outline-none focus:ring-2 focus:ring-pink-300 font-semibold transition-all duration-300 placeholder:text-gray-500"
            />
            <button
              className="px-6 py-3 rounded-full font-bold bg-gradient-to-r from-cyan-400 to-pink-500 hover:from-pink-500 hover:to-cyan-400 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl whitespace-nowrap"
            >
              Subscribe
            </button>
          </div>
          <p className="text-sm opacity-80 font-semibold">We respect your privacy. Unsubscribe at any time.</p>
        </div>
      </div>
    </div>
  );
}
