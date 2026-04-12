import { useState, useEffect } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import { Star, Heart, Filter, SortAsc, Sparkles, Zap, Flame, ShoppingBag, TrendingUp, Award, Smile, Truck } from 'lucide-react';
import { products } from '../utils/products';
import { useCart } from '../hooks/useCart';

export default function Products() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('name');
  const { addToCart } = useCart();
  const [wishlist, setWishlist] = useState([]);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const searchQuery = searchParams.get('search') || '';

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const categories = ['All', 'Electronics', 'Clothing', 'Accessories'];

  const filteredProducts = products.filter(
    (product) =>
      (selectedCategory === 'All' || product.category === selectedCategory) &&
      (searchQuery === '' || product.name.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    return a.name.localeCompare(b.name);
  });

  const toggleWishlist = (productId) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 text-[var(--color-text)] relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-40 h-40 bg-gradient-to-r from-purple-400/20 to-pink-500/20 rounded-full animate-float" style={{ animationDelay: '0s' }}></div>
        <div className="absolute top-1/3 right-1/4 w-32 h-32 bg-gradient-to-r from-blue-400/20 to-purple-500/20 rounded-full animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-1/3 left-1/3 w-48 h-48 bg-gradient-to-r from-pink-400/20 to-orange-500/20 rounded-full animate-float" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-0 right-1/4 w-36 h-36 bg-gradient-to-r from-cyan-400/20 to-blue-500/20 rounded-full animate-float" style={{ animationDelay: '3s' }}></div>

        {/* Floating Shop Icons */}
        <div className="absolute top-1/4 left-1/2 text-4xl animate-float" style={{ animationDelay: '0.5s' }}>🛍️</div>
        <div className="absolute top-1/2 right-1/3 text-3xl animate-float" style={{ animationDelay: '1.5s' }}>✨</div>
        <div className="absolute bottom-1/4 left-1/4 text-3xl animate-float" style={{ animationDelay: '2.5s' }}>💎</div>
        <div className="absolute top-2/3 right-1/2 text-2xl animate-float" style={{ animationDelay: '0s' }}>⭐</div>
      </div>

      <div className="relative z-10 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Enhanced Header */}
          <div className="text-center mb-16">
            <div className="inline-block mb-6 animate-bounce-slow">
              <div className="bg-gradient-to-r from-purple-500 via-pink-500 to-indigo-500 p-4 rounded-full shadow-2xl">
                <ShoppingBag className="text-white animate-pulse" size={40} />
              </div>
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-8xl font-black mb-6 leading-tight animate-fade-in-up">
              <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 bg-clip-text text-transparent animate-gradient-x">
                🛍️ Our Products
              </span>
            </h1>

            <p className="text-lg md:text-xl lg:text-2xl font-bold mb-4 animate-fade-in">
              <span className="bg-gradient-to-r from-orange-400 via-red-500 to-pink-500 bg-clip-text text-transparent">
                Find Your Perfect Deal
              </span>
            </p>

            <p className="text-base md:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed font-semibold animate-fade-in" style={{ animationDelay: '0.2s' }}>
              Browse our premium collection of quality
              <span className="text-purple-600 font-black"> electronics, clothing & accessories</span>
            </p>

            {/* Product Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mt-12 animate-fade-in" style={{ animationDelay: '0.3s' }}>
              <div className="bg-white/90 backdrop-blur-sm p-4 rounded-2xl shadow-lg border border-gray-100 hover:scale-105 transition-transform duration-300">
                <div className="text-3xl mb-2">📦</div>
                <p className="font-black text-purple-600 text-2xl">{products.length}+</p>
                <p className="text-sm font-semibold text-gray-600">Products</p>
              </div>
              <div className="bg-white/90 backdrop-blur-sm p-4 rounded-2xl shadow-lg border border-gray-100 hover:scale-105 transition-transform duration-300">
                <div className="text-3xl mb-2">⭐</div>
                <p className="font-black text-yellow-500 text-2xl">4.8+</p>
                <p className="text-sm font-semibold text-gray-600">Avg Rating</p>
              </div>
              <div className="bg-white/90 backdrop-blur-sm p-4 rounded-2xl shadow-lg border border-gray-100 hover:scale-105 transition-transform duration-300">
                <div className="text-3xl mb-2">😊</div>
                <p className="font-black text-green-500 text-2xl">100%</p>
                <p className="text-sm font-semibold text-gray-600">Satisfied</p>
              </div>
              <div className="bg-white/90 backdrop-blur-sm p-4 rounded-2xl shadow-lg border border-gray-100 hover:scale-105 transition-transform duration-300">
                <div className="text-3xl mb-2">🚚</div>
                <p className="font-black text-blue-500 text-2xl">2-4</p>
                <p className="text-sm font-semibold text-gray-600">Days Delivery</p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {/* Animated Sidebar */}
            <div className="hidden md:block md:col-span-1">
              <div className="sticky top-24 space-y-6 max-h-[calc(100vh-120px)] overflow-y-auto pr-2 animate-fade-in-left">
                {/* Category Filter */}
                <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl p-6 border border-gray-100 hover:shadow-2xl transition-all duration-300 transform hover:translate-y-1 relative overflow-hidden group"
                  style={{
                    backgroundColor: 'var(--color-primary)',
                    borderColor: 'var(--color-border)',
                  }}>
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-50 to-pink-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center">
                        <div className="bg-gradient-to-r from-purple-500 to-pink-600 p-2 rounded-xl mr-3">
                          <Filter className="text-white" size={24} />
                        </div>
                        <h2 className="text-xl font-black" style={{ color: 'var(--color-text)' }}>Categories</h2>
                      </div>
                      {selectedCategory !== 'All' && (
                        <button
                          onClick={() => setSelectedCategory('All')}
                          className="text-xs bg-gradient-to-r from-purple-500 to-pink-500 text-white px-3 py-1 rounded-full font-bold hover:scale-110 transition-transform shadow-md"
                        >
                          Reset
                        </button>
                      )}
                    </div>
                    <div className="space-y-2">
                      {categories.map((category, index) => {
                        const count = category === 'All' 
                          ? products.length 
                          : products.filter(p => p.category === category).length;
                        return (
                          <button
                            key={category}
                            onClick={() => setSelectedCategory(category)}
                            className={`w-full text-left px-4 py-3 rounded-2xl font-bold transition-all duration-300 transform hover:scale-105 flex justify-between items-center shadow-md hover:shadow-lg ${
                              selectedCategory === category
                                ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white scale-105'
                                : 'hover:translate-x-2'
                            }`}
                            style={{
                              backgroundColor: selectedCategory === category ? undefined : 'var(--color-secondary)',
                              color: selectedCategory === category ? undefined : 'var(--color-text)',
                              animationDelay: `${index * 0.1}s`
                            }}
                          >
                            <span>{category}</span>
                            <span className={`text-sm font-black ml-2 px-3 py-1 rounded-full ${
                              selectedCategory === category 
                                ? 'bg-white/30' 
                                : 'bg-purple-200 text-purple-700'
                            }`}>
                              {count}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Sort Options */}
                <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl p-6 border border-gray-100 hover:shadow-2xl transition-all duration-300 transform hover:translate-y-1 relative overflow-hidden group"
                  style={{
                    backgroundColor: 'var(--color-primary)',
                    borderColor: 'var(--color-border)',
                  }}>
                  <div className="absolute inset-0 bg-gradient-to-br from-pink-50 to-purple-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center">
                        <div className="bg-gradient-to-r from-pink-500 to-purple-600 p-2 rounded-xl mr-3">
                          <SortAsc className="text-white" size={24} />
                        </div>
                        <h2 className="text-xl font-black" style={{ color: 'var(--color-text)' }}>Sort By</h2>
                      </div>
                      {sortBy !== 'name' && (
                        <button
                          onClick={() => setSortBy('name')}
                          className="text-xs bg-gradient-to-r from-pink-500 to-purple-600 text-white px-3 py-1 rounded-full font-bold hover:scale-110 transition-transform shadow-md"
                        >
                          Reset
                        </button>
                      )}
                    </div>
                    <div className="space-y-3">
                      {[
                        { value: 'name', label: '📝 Name (A-Z)' },
                        { value: 'price-low', label: '💰 Price: Low to High' },
                        { value: 'price-high', label: '🔥 Price: High to Low' },
                        { value: 'rating', label: '⭐ Highest Rated' },
                      ].map((option, index) => (
                        <label
                          key={option.value}
                          className="flex items-center cursor-pointer font-bold p-3 rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-sm hover:shadow-md"
                          style={{
                            backgroundColor: sortBy === option.value ? 'rgba(168, 85, 247, 0.2)' : 'transparent',
                            animationDelay: `${index * 0.1}s`
                          }}
                        >
                          <input
                            type="radio"
                            name="sort"
                            value={option.value}
                            checked={sortBy === option.value}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="mr-3 cursor-pointer accent-purple-600 w-4 h-4"
                          />
                          <span style={{ color: 'var(--color-text)' }}>{option.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Active Filters Summary */}
                {(selectedCategory !== 'All' || searchQuery) && (
                  <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-3xl shadow-lg p-6 border-l-4 border-blue-600 transform hover:scale-105 transition-all duration-300 animate-fade-in-up relative overflow-hidden group"
                    style={{
                      backgroundColor: 'rgba(59, 130, 246, 0.1)',
                      borderColor: 'var(--color-cta)',
                    }}>
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-100/30 to-cyan-100/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                    <div className="relative z-10">
                      <h3 className="font-black mb-3 text-sm flex items-center gap-2" style={{ color: 'var(--color-cta)' }}>
                        <Zap size={18} className="animate-pulse" />
                        Active Filters
                      </h3>
                      <div className="space-y-2">
                        {selectedCategory !== 'All' && (
                          <div className="flex items-center justify-between bg-white/80 backdrop-blur-sm px-4 py-2 rounded-xl border border-blue-200 shadow-md hover:shadow-lg transition-all"
                            style={{
                              backgroundColor: 'var(--color-primary)',
                            }}>
                            <span className="text-sm font-bold" style={{ color: 'var(--color-text)' }}>📁 {selectedCategory}</span>
                            <button
                              onClick={() => setSelectedCategory('All')}
                              className="text-xs text-red-600 hover:text-red-700 font-black hover:scale-125 transition-transform"
                            >
                              ✕
                            </button>
                          </div>
                        )}
                        {searchQuery && (
                          <div className="flex items-center justify-between bg-white/80 backdrop-blur-sm px-4 py-2 rounded-xl border border-blue-200 shadow-md hover:shadow-lg transition-all"
                            style={{
                              backgroundColor: 'var(--color-primary)',
                            }}>
                            <span className="text-sm font-bold" style={{ color: 'var(--color-text)' }}>🔍 "{searchQuery}"</span>
                            <button
                              onClick={() => navigate('/products')}
                              className="text-xs text-red-600 hover:text-red-700 font-black hover:scale-125 transition-transform"
                            >
                              ✕
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Products Grid */}
            <div className="md:col-span-3 animate-fade-in-right">
              <div className="mb-8 p-8 rounded-3xl bg-gradient-to-r from-purple-100 to-pink-100 border-l-4 border-purple-600 transform hover:scale-105 transition-all duration-300 shadow-lg relative overflow-hidden group"
                style={{
                  backgroundColor: 'rgba(168, 85, 247, 0.05)',
                  borderColor: 'var(--color-border)',
                }}>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-50 to-pink-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between">
                  <div>
                    <h3 className="text-3xl font-black text-purple-600 mb-3 flex items-center gap-2">
                      <TrendingUp className="animate-bounce" size={32} />
                      Results Found
                    </h3>
                    <p className="font-bold text-lg" style={{ color: 'var(--color-text)' }}>
                      Showing <span className="text-purple-600 font-black text-xl">{sortedProducts.length}</span> of <span className="font-black text-xl">{filteredProducts.length}</span> products
                    </p>
                  </div>
                  {sortedProducts.length === 0 && (
                    <button
                      onClick={() => {
                        setSelectedCategory('All');
                        navigate('/products');
                      }}
                      className="mt-4 md:mt-0 px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-pink-600 hover:to-purple-600 text-white rounded-2xl font-black text-lg hover:shadow-xl transition-all transform hover:scale-110 shadow-lg"
                    >
                      🔄 Clear All Filters
                    </button>
                  )}
                </div>
              </div>

              {sortedProducts.length === 0 ? (
                <div className="text-center py-20 animate-fade-in">
                  <div className="text-8xl mb-6 animate-bounce">🔍</div>
                  <h3 className="text-3xl font-black mb-4" style={{ color: 'var(--color-text)' }}>No Products Found</h3>
                  <p className="text-gray-600 mb-8 text-lg font-semibold">Try adjusting your filters or search query</p>
                  <button
                    onClick={() => {
                      setSelectedCategory('All');
                      navigate('/products');
                    }}
                    className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-pink-600 hover:to-purple-600 text-white rounded-2xl font-black text-lg hover:shadow-xl transition-all transform hover:scale-110 shadow-lg"
                  >
                    Show All Products
                  </button>
                </div>
              ) : (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {sortedProducts.map((product, index) => (
                    <div
                      key={product.id}
                      className="group rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-3 overflow-hidden flex flex-col border animate-fade-in-up relative"
                      style={{
                        backgroundColor: 'var(--color-primary)',
                        borderColor: 'var(--color-border)',
                        animationDelay: `${index * 0.08}s`
                      }}
                    >
                      {/* Product Image Container */}
                      <div className="relative h-56 overflow-hidden bg-gradient-to-br from-gray-300 to-gray-400">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-700"
                        />

                        {/* Gradient Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                        {/* Wishlist Button */}
                        <button
                          onClick={() => toggleWishlist(product.id)}
                          className={`absolute top-4 right-4 p-3 rounded-full transition-all duration-300 transform hover:scale-125 shadow-xl backdrop-blur-sm ${
                            wishlist.includes(product.id)
                              ? 'bg-red-500 text-white scale-110 animate-bounce'
                              : 'bg-white/90 text-gray-600 hover:bg-white hover:scale-110'
                          }`}
                        >
                          <Heart size={24} fill={wishlist.includes(product.id) ? 'currentColor' : 'none'} />
                        </button>

                        {/* Category Badge */}
                        <div className="absolute top-4 left-4 bg-gradient-to-r from-pink-500 to-purple-600 text-white px-4 py-2 rounded-full text-xs font-black shadow-lg transform group-hover:scale-110 transition-transform duration-300 flex items-center gap-1">
                          <Sparkles size={14} />
                          {product.category}
                        </div>

                        {/* Best Seller Badge */}
                        {product.rating >= 4.5 && (
                          <div className="absolute bottom-4 left-4 bg-gradient-to-r from-yellow-400 to-yellow-500 text-white px-4 py-2 rounded-full text-xs font-black shadow-lg transform group-hover:scale-110 transition-transform duration-300 flex items-center gap-1 animate-bounce">
                            <Award size={14} />
                            Best Seller
                          </div>
                        )}

                        {/* Hot Badge */}
                        <div className="absolute bottom-4 right-4 bg-gradient-to-r from-red-500 to-orange-500 text-white px-4 py-2 rounded-full text-xs font-black shadow-lg transform group-hover:scale-110 transition-transform duration-300 flex items-center gap-1 animate-pulse">
                          <Flame size={14} />
                          Hot Deal
                        </div>
                      </div>

                      {/* Product Info */}
                      <div className="p-6 flex-1 flex flex-col relative z-10">
                        <h3 className="font-black text-lg mb-2 line-clamp-2 group-hover:text-purple-600 transition-colors duration-300"
                          style={{ color: 'var(--color-text)' }}>
                          {product.name}
                        </h3>

                        <p className="text-sm mb-4 flex-1 line-clamp-2 text-gray-600 font-semibold">
                          {product.description}
                        </p>

                        {/* Rating */}
                        <div className="flex items-center mb-4 bg-gradient-to-r from-yellow-50 to-orange-50 px-3 py-2 rounded-xl w-fit">
                          <div className="flex items-center text-yellow-400 gap-1">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star
                                key={i}
                                size={18}
                                fill={i < Math.floor(product.rating) ? 'currentColor' : 'none'}
                                className="drop-shadow-sm"
                              />
                            ))}
                          </div>
                          <span className="ml-2 text-sm font-black text-gray-700">
                            {product.rating}
                          </span>
                        </div>

                        {/* Price and Stock */}
                        <div className="flex items-center justify-between mb-6 bg-gradient-to-r from-indigo-50 to-purple-50 px-4 py-3 rounded-2xl border-l-4 border-indigo-600">
                          <div>
                            <p className="text-xs text-gray-600 font-bold">Price</p>
                            <span className="text-3xl font-black bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                              ₹{product.price}
                            </span>
                          </div>
                          <div className="text-right">
                            <p className="text-xs text-gray-600 font-bold">Status</p>
                            <span className="text-xs font-black bg-gradient-to-r from-green-400 to-emerald-400 text-white px-3 py-1 rounded-full inline-flex items-center gap-1">
                              <Smile size={12} />
                              In Stock
                            </span>
                          </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-3">
                          <Link
                            to={`/product/${product.id}`}
                            className="flex-1 px-4 py-3 rounded-2xl text-center font-bold transition-all duration-300 transform hover:scale-105 border-2 flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
                            style={{
                              borderColor: 'var(--color-cta)',
                              color: 'var(--color-cta)',
                              backgroundColor: 'var(--color-secondary)',
                            }}
                          >
                            👁️ View
                          </Link>
                          <button
                            onClick={() => addToCart(product)}
                            className="flex-1 px-4 py-3 rounded-2xl font-black transition-all duration-300 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-pink-600 hover:to-purple-600 text-white transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
                          >
                            <ShoppingBag size={18} /> Add
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
