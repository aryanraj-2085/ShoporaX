import { useState, useEffect } from 'react';
import { Users, Target, Award, TrendingUp, Heart, Shield, Sparkles, Star, Zap, Globe, CheckCircle, ArrowRight } from 'lucide-react';

export default function About() {
  const [statsAnimated, setStatsAnimated] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setStatsAnimated(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 text-[var(--color-text)] relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-pink-400/20 to-purple-500/20 rounded-full animate-float" style={{ animationDelay: '0s' }}></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-gradient-to-r from-cyan-400/20 to-blue-500/20 rounded-full animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-40 left-20 w-40 h-40 bg-gradient-to-r from-yellow-400/20 to-orange-500/20 rounded-full animate-float" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-20 right-32 w-28 h-28 bg-gradient-to-r from-green-400/20 to-teal-500/20 rounded-full animate-float" style={{ animationDelay: '3s' }}></div>

        {/* Floating Icons */}
        <div className="absolute top-1/4 left-1/4 text-3xl animate-float" style={{ animationDelay: '0s' }}>🛍️</div>
        <div className="absolute top-1/3 right-1/3 text-2xl animate-float" style={{ animationDelay: '1s' }}>⭐</div>
        <div className="absolute bottom-1/3 left-1/3 text-3xl animate-float" style={{ animationDelay: '2s' }}>💎</div>
        <div className="absolute bottom-1/4 right-1/4 text-2xl animate-float" style={{ animationDelay: '0.5s' }}>✨</div>
        <div className="absolute top-1/2 left-1/2 text-xl animate-float" style={{ animationDelay: '1.5s' }}>🚀</div>
      </div>

      <div className="relative z-10 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Enhanced Header */}
          <div className="text-center mb-20">
            <div className="inline-block mb-6 animate-bounce-slow">
              <div className="bg-gradient-to-r from-purple-500 via-pink-500 to-indigo-500 p-6 rounded-full shadow-2xl">
                <Sparkles className="text-white animate-spin" size={40} />
              </div>
            </div>

            <h1 className="text-6xl md:text-8xl font-black mb-6 leading-tight animate-fade-in-up">
              <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 bg-clip-text text-transparent animate-gradient-x">
                🛍️ ShoporaX
              </span>
            </h1>

            <p className="text-2xl md:text-3xl font-bold mb-4 animate-fade-in">
              <span className="bg-gradient-to-r from-orange-400 via-red-500 to-pink-500 bg-clip-text text-transparent">
                Premium Shopping Platform
              </span>
            </p>

            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed font-semibold animate-fade-in" style={{ animationDelay: '0.3s' }}>
              Your trusted partner in online shopping, delivering quality products with exceptional service
              <span className="text-purple-600 font-black"> since 2020</span>
            </p>

            {/* Animated Badge */}
            <div className="inline-flex items-center gap-3 bg-gradient-to-r from-purple-100 to-pink-100 px-6 py-3 rounded-full mt-8 animate-fade-in" style={{ animationDelay: '0.5s' }}>
              <Star className="text-yellow-500 animate-pulse" size={20} />
              <span className="font-bold text-purple-800">Trusted by 50,000+ Happy Customers</span>
              <Star className="text-yellow-500 animate-pulse" size={20} />
            </div>
          </div>

          {/* Enhanced Company Story */}
          <div className="grid lg:grid-cols-2 gap-16 mb-24 items-center">
            <div className="space-y-8 animate-fade-in-left">
              <div className="inline-flex items-center gap-3 bg-gradient-to-r from-purple-100 to-pink-100 px-4 py-2 rounded-full">
                <Zap className="text-purple-600 animate-pulse" size={20} />
                <span className="font-bold text-purple-800">Our Story</span>
              </div>

              <h2 className="text-4xl md:text-5xl font-black leading-tight">
                From Vision to
                <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent"> Reality</span>
              </h2>

              <div className="space-y-6 text-lg leading-relaxed">
                <p className="text-gray-700">
                  ShoporaX was founded in 2020 with a simple yet powerful mission: to make
                  <span className="font-bold text-purple-600"> quality electronics and accessories</span>
                  accessible to everyone, everywhere.
                </p>

                <p className="text-gray-700">
                  What started as a small online store has evolved into a
                  <span className="font-bold text-pink-600"> trusted platform</span> serving
                  thousands of satisfied customers across the globe.
                </p>

                <p className="text-gray-700">
                  We believe in <span className="font-bold text-indigo-600">transparency, quality, and exceptional customer service</span>.
                  Every product on our platform is carefully curated to ensure maximum customer satisfaction.
                </p>
              </div>

              {/* Enhanced Value Props */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-3 p-4 bg-white/80 backdrop-blur-sm rounded-2xl border border-purple-200 hover:shadow-lg transition-all duration-300">
                  <Heart className="text-red-500 animate-pulse" size={24} />
                  <div>
                    <div className="font-bold text-purple-800">Customer First</div>
                    <div className="text-sm text-gray-600">Always putting you first</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-white/80 backdrop-blur-sm rounded-2xl border border-pink-200 hover:shadow-lg transition-all duration-300">
                  <Shield className="text-blue-500 animate-bounce" size={24} />
                  <div>
                    <div className="font-bold text-pink-800">Quality Assured</div>
                    <div className="text-sm text-gray-600">Premium products only</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Enhanced Visual Element */}
            <div className="text-center animate-fade-in-right">
              <div className="relative">
                <div className="bg-gradient-to-br from-purple-400 via-pink-500 to-indigo-600 rounded-3xl p-12 shadow-2xl transform hover:scale-105 transition-all duration-500 animate-float relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/20 to-pink-400/20 animate-pulse"></div>

                  <div className="relative z-10">
                    <div className="text-8xl md:text-9xl font-bold animate-bounce-slow mb-6">🛍️</div>

                    <div className="text-white space-y-2">
                      <p className="text-2xl md:text-3xl font-bold animate-fade-in">Trusted by</p>
                      <p className="text-5xl md:text-6xl font-black animate-count-up" style={{ animationDelay: '0.5s' }}>
                        {statsAnimated ? '50,000+' : '0'}
                      </p>
                      <p className="text-xl md:text-2xl font-semibold animate-fade-in" style={{ animationDelay: '0.7s' }}>
                        Happy Customers
                      </p>
                    </div>

                    {/* Floating Elements */}
                    <div className="absolute -top-4 -right-4 w-8 h-8 bg-yellow-400 rounded-full animate-ping"></div>
                    <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-pink-400 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
                  </div>
                </div>

                {/* Orbiting Elements */}
                <div className="absolute inset-0 animate-spin-slow" style={{ animationDuration: '20s' }}>
                  <div className="absolute top-4 left-4 w-4 h-4 bg-white rounded-full shadow-lg"></div>
                  <div className="absolute top-8 right-8 w-3 h-3 bg-purple-300 rounded-full shadow-lg"></div>
                  <div className="absolute bottom-8 left-8 w-5 h-5 bg-pink-300 rounded-full shadow-lg"></div>
                  <div className="absolute bottom-4 right-4 w-3 h-3 bg-cyan-300 rounded-full shadow-lg"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced Core Values */}
          <div className="mb-24">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-black mb-6 animate-fade-in-up">
                Our <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Core Values</span>
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto font-semibold animate-fade-in">
                The principles that guide everything we do, ensuring the best experience for our customers
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="group bg-white/90 backdrop-blur-sm p-8 rounded-3xl shadow-xl text-center transform hover:scale-105 hover:-translate-y-2 transition-all duration-500 border border-gray-100 animate-fade-in-up relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-50 to-pink-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                <div className="relative z-10">
                  <div className="bg-gradient-to-br from-purple-500 to-pink-600 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <Target className="text-white animate-pulse" size={36} />
                  </div>

                  <h3 className="text-2xl font-black mb-4 text-gray-900 group-hover:text-purple-600 transition-colors">
                    Customer-Focused
                  </h3>

                  <p className="text-gray-600 leading-relaxed mb-6">
                    We put our customers first in every decision we make, ensuring the best shopping experience
                    possible for everyone.
                  </p>

                  <div className="flex justify-center">
                    <ArrowRight className="text-purple-600 group-hover:translate-x-2 transition-transform duration-300" size={24} />
                  </div>
                </div>
              </div>

              <div className="group bg-white/90 backdrop-blur-sm p-8 rounded-3xl shadow-xl text-center transform hover:scale-105 hover:-translate-y-2 transition-all duration-500 border border-gray-100 animate-fade-in-up relative overflow-hidden" style={{ animationDelay: '0.2s' }}>
                <div className="absolute inset-0 bg-gradient-to-br from-pink-50 to-purple-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                <div className="relative z-10">
                  <div className="bg-gradient-to-br from-pink-500 to-purple-600 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <Award className="text-white animate-bounce" size={36} />
                  </div>

                  <h3 className="text-2xl font-black mb-4 text-gray-900 group-hover:text-pink-600 transition-colors">
                    Quality First
                  </h3>

                  <p className="text-gray-600 leading-relaxed mb-6">
                    Only the best products make it to our platform, carefully selected and verified
                    for excellence and reliability.
                  </p>

                  <div className="flex justify-center">
                    <ArrowRight className="text-pink-600 group-hover:translate-x-2 transition-transform duration-300" size={24} />
                  </div>
                </div>
              </div>

              <div className="group bg-white/90 backdrop-blur-sm p-8 rounded-3xl shadow-xl text-center transform hover:scale-105 hover:-translate-y-2 transition-all duration-500 border border-gray-100 animate-fade-in-up relative overflow-hidden" style={{ animationDelay: '0.4s' }}>
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 to-purple-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                <div className="relative z-10">
                  <div className="bg-gradient-to-br from-indigo-500 to-purple-600 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <Users className="text-white animate-pulse" size={36} />
                  </div>

                  <h3 className="text-2xl font-black mb-4 text-gray-900 group-hover:text-indigo-600 transition-colors">
                    Community
                  </h3>

                  <p className="text-gray-600 leading-relaxed mb-6">
                    We build a community around trust and support, connecting customers worldwide
                    through shared experiences.
                  </p>

                  <div className="flex justify-center">
                    <ArrowRight className="text-indigo-600 group-hover:translate-x-2 transition-transform duration-300" size={24} />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced Statistics */}
          <div className="py-20 rounded-3xl mb-24 relative overflow-hidden bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 text-white shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/20 to-pink-400/20 animate-pulse"></div>
            <div className="absolute inset-0 bg-gradient-to-br from-transparent via-purple-500/10 to-pink-500/10 animate-gradient-shift"></div>

            <div className="grid md:grid-cols-4 gap-8 text-center relative z-10">
              <div className="animate-fade-in-up">
                <div className="text-6xl font-black mb-4 animate-count-up">
                  {statsAnimated ? '50K+' : '0'}
                </div>
                <p className="text-xl opacity-90 font-semibold">Happy Customers</p>
                <div className="flex justify-center mt-2">
                  <Users className="animate-bounce" size={24} />
                </div>
              </div>

              <div className="animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                <div className="text-6xl font-black mb-4 animate-count-up">
                  {statsAnimated ? '10K+' : '0'}
                </div>
                <p className="text-xl opacity-90 font-semibold">Products Available</p>
                <div className="flex justify-center mt-2">
                  <Sparkles className="animate-pulse" size={24} />
                </div>
              </div>

              <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                <div className="text-6xl font-black mb-4 animate-count-up">
                  {statsAnimated ? '100%' : '0'}
                </div>
                <p className="text-xl opacity-90 font-semibold">Secure Transactions</p>
                <div className="flex justify-center mt-2">
                  <Shield className="animate-pulse" size={24} />
                </div>
              </div>

              <div className="animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                <div className="text-6xl font-black mb-4">24/7</div>
                <p className="text-xl opacity-90 font-semibold">Customer Support</p>
                <div className="flex justify-center mt-2">
                  <Zap className="animate-bounce" size={24} />
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced Team/Commitment Section */}
          <div className="text-center animate-fade-in-up">
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-12 shadow-2xl border border-white/20">
              <div className="inline-block mb-8">
                <div className="bg-gradient-to-r from-purple-500 via-pink-500 to-indigo-500 p-4 rounded-2xl shadow-lg">
                  <Globe className="text-white animate-spin" size={32} />
                </div>
              </div>

              <h2 className="text-4xl md:text-5xl font-black mb-8 text-gray-900">
                Our <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Commitment</span>
              </h2>

              <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed mb-12 font-semibold">
                We're committed to providing you with the best shopping experience. From product selection to customer support,
                we're here to make your journey smooth and enjoyable. Thank you for choosing ShoporaX!
              </p>

              <div className="flex justify-center gap-8">
                <div className="group bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-3xl shadow-lg transform hover:scale-110 transition-all duration-500 border border-green-200">
                  <TrendingUp className="mx-auto mb-4 text-green-600 animate-bounce group-hover:animate-pulse" size={40} />
                  <p className="font-black text-green-800 text-lg">Growing</p>
                  <p className="text-sm text-green-600 mt-1">Every day</p>
                </div>

                <div className="group bg-gradient-to-br from-red-50 to-pink-50 p-8 rounded-3xl shadow-lg transform hover:scale-110 transition-all duration-500 border border-red-200">
                  <Heart className="mx-auto mb-4 text-red-600 animate-pulse group-hover:animate-bounce" size={40} />
                  <p className="font-black text-red-800 text-lg">Caring</p>
                  <p className="text-sm text-red-600 mt-1">About you</p>
                </div>

                <div className="group bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-3xl shadow-lg transform hover:scale-110 transition-all duration-500 border border-blue-200">
                  <Shield className="mx-auto mb-4 text-blue-600 animate-pulse group-hover:animate-bounce" size={40} />
                  <p className="font-black text-blue-800 text-lg">Trusted</p>
                  <p className="text-sm text-blue-600 mt-1">Always</p>
                </div>
              </div>

              {/* Call to Action */}
              <div className="mt-12">
                <div className="inline-flex items-center gap-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:from-purple-700 hover:to-pink-700 transition-all duration-300 transform hover:scale-105 shadow-xl">
                  <CheckCircle size={24} className="animate-pulse" />
                  Start Shopping Today
                  <ArrowRight size={24} className="animate-bounce" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
