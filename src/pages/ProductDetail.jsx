import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Star, Heart, Truck, Shield, RotateCcw, Check, Sparkles, Award, Users, Zap, ShoppingCart, CreditCard, Gift } from 'lucide-react';
import { products } from '../utils/products';
import { useCart } from '../hooks/useCart';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);
  const [isImageLoading, setIsImageLoading] = useState(true);
  const [showAddedToCart, setShowAddedToCart] = useState(false);

  const product = products.find((p) => p.id === parseInt(id));

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="text-center animate-fade-in">
          <div className="text-6xl mb-4">😔</div>
          <h1 className="text-4xl font-bold mb-4 text-gray-800">Product Not Found</h1>
          <p className="text-gray-600 mb-6">The product you're looking for doesn't exist.</p>
          <Link
            to="/products"
            className="inline-block px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full font-bold hover:from-purple-700 hover:to-pink-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            Back to Products 🛍️
          </Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    setShowAddedToCart(true);
    setTimeout(() => setShowAddedToCart(false), 3000);
  };

  const handleBuyNow = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    navigate('/cart');
  };

  // Mock additional product images
  const productImages = [product.image, product.image, product.image, product.image];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-cyan-50 text-[var(--color-text)]">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-pink-400/20 to-purple-500/20 rounded-full animate-float" style={{ animationDelay: '0s' }}></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-gradient-to-r from-cyan-400/20 to-blue-500/20 rounded-full animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-40 left-20 w-40 h-40 bg-gradient-to-r from-yellow-400/20 to-orange-500/20 rounded-full animate-float" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-20 right-32 w-28 h-28 bg-gradient-to-r from-green-400/20 to-teal-500/20 rounded-full animate-float" style={{ animationDelay: '3s' }}></div>
      </div>

      <div className="relative z-10 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Enhanced Breadcrumb */}
          <div className="mb-8 animate-fade-in">
            <nav className="flex items-center space-x-2 text-sm">
              <Link
                to="/"
                className="text-purple-600 hover:text-purple-800 font-semibold transition-colors hover:scale-105 inline-block"
              >
                Home
              </Link>
              <span className="text-gray-400">/</span>
              <Link
                to="/products"
                className="text-purple-600 hover:text-purple-800 font-semibold transition-colors hover:scale-105 inline-block"
              >
                Products
              </Link>
              <span className="text-gray-400">/</span>
              <span className="text-gray-600 font-medium">{product.name}</span>
            </nav>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            {/* Enhanced Product Image Gallery */}
            <div className="space-y-6 animate-fade-in-left">
              {/* Main Image */}
              <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden group">
                <div className="aspect-square relative overflow-hidden">
                  {isImageLoading && (
                    <div className="absolute inset-0 bg-gradient-to-r from-gray-200 to-gray-300 animate-pulse flex items-center justify-center">
                      <div className="text-6xl animate-spin">⏳</div>
                    </div>
                  )}
                  <img
                    src={productImages[selectedImage]}
                    alt={product.name}
                    className={`w-full h-full object-cover transition-all duration-700 group-hover:scale-110 ${
                      isImageLoading ? 'opacity-0' : 'opacity-100'
                    }`}
                    onLoad={() => setIsImageLoading(false)}
                  />

                  {/* Floating Badges */}
                  <div className="absolute top-4 left-4 space-y-2">
                    <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg animate-bounce-slow">
                      ✓ In Stock
                    </div>
                    {product.rating >= 4.5 && (
                      <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg flex items-center gap-1 animate-pulse">
                        <Award size={12} />
                        Best Seller
                      </div>
                    )}
                  </div>

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300 flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
                      <div className="bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold text-gray-800">
                        Click to zoom
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Thumbnail Gallery */}
              <div className="flex space-x-4 overflow-x-auto pb-2">
                {productImages.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setSelectedImage(index);
                      setIsImageLoading(true);
                    }}
                    className={`flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden border-2 transition-all duration-300 ${
                      selectedImage === index
                        ? 'border-purple-500 shadow-lg scale-110'
                        : 'border-gray-200 hover:border-purple-300'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Enhanced Product Info */}
            <div className="space-y-8 animate-fade-in-right">
              {/* Header Section */}
              <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-white/20">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <Sparkles className="text-purple-600 animate-pulse" size={24} />
                      <span className="text-sm font-bold text-purple-600 bg-purple-100 px-3 py-1 rounded-full">
                        Premium Product
                      </span>
                    </div>

                    <h1 className="text-4xl lg:text-5xl font-black mb-4 leading-tight bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 bg-clip-text text-transparent">
                      {product.name}
                    </h1>

                    {/* Enhanced Rating */}
                    <div className="flex items-center gap-4 mb-6">
                      <div className="flex items-center gap-1">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            size={24}
                            className={`transition-all duration-300 ${
                              i < Math.floor(product.rating)
                                ? 'text-yellow-400 fill-current animate-pulse'
                                : 'text-gray-300'
                            }`}
                            style={{ animationDelay: `${i * 0.1}s` }}
                          />
                        ))}
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-2xl font-bold text-gray-800">{product.rating}</span>
                        <span className="text-gray-600">(128 reviews)</span>
                        <Users size={16} className="text-gray-400" />
                      </div>
                    </div>
                  </div>

                  {/* Enhanced Wishlist Button */}
                  <button
                    onClick={() => setIsWishlisted(!isWishlisted)}
                    className={`group p-4 rounded-2xl transition-all duration-300 transform hover:scale-110 ${
                      isWishlisted
                        ? 'bg-red-500 text-white shadow-lg shadow-red-500/30'
                        : 'bg-white/80 text-gray-400 hover:text-red-500 border border-gray-200 hover:border-red-200'
                    }`}
                  >
                    <Heart
                      size={28}
                      fill={isWishlisted ? 'currentColor' : 'none'}
                      className="transition-transform duration-300 group-hover:scale-110"
                    />
                  </button>
                </div>

                {/* Enhanced Price Section */}
                <div className="mb-8 p-6 bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl border border-green-200">
                  <div className="flex items-baseline gap-4 mb-2">
                    <span className="text-5xl font-black text-green-600 animate-count-up">
                      ₹{product.price.toLocaleString()}
                    </span>
                    <span className="text-lg text-gray-500 line-through">
                      ₹{Math.round(product.price * 1.3).toLocaleString()}
                    </span>
                    <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-bold animate-pulse">
                      30% OFF
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-green-700 font-semibold">
                    <Check size={20} />
                    <span>In Stock - Ships within 24 hours</span>
                  </div>
                </div>

                {/* Enhanced Description */}
                <div className="mb-8">
                  <h3 className="text-xl font-bold mb-4 text-gray-800">Product Description</h3>
                  <p className="text-gray-700 leading-relaxed text-lg">{product.description}</p>
                </div>

                {/* Key Features */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                  <div className="flex items-center gap-3 p-4 bg-blue-50 rounded-xl border border-blue-200">
                    <Truck className="text-blue-600 animate-bounce" size={24} />
                    <div>
                      <div className="font-bold text-blue-800">Free Shipping</div>
                      <div className="text-sm text-blue-600">Over ₹4150</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 bg-green-50 rounded-xl border border-green-200">
                    <Shield className="text-green-600 animate-pulse" size={24} />
                    <div>
                      <div className="font-bold text-green-800">Secure Payment</div>
                      <div className="text-sm text-green-600">100% Protected</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 bg-purple-50 rounded-xl border border-purple-200">
                    <RotateCcw className="text-purple-600 animate-spin-slow" size={24} />
                    <div>
                      <div className="font-bold text-purple-800">Easy Returns</div>
                      <div className="text-sm text-purple-600">30 Days</div>
                    </div>
                  </div>
                </div>

                {/* Quantity and Total */}
                <div className="bg-gray-50 rounded-2xl p-6 mb-8">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-lg font-bold text-gray-800">Quantity</span>
                    <div className="flex items-center bg-white rounded-xl border-2 border-gray-200 overflow-hidden">
                      <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="px-4 py-3 hover:bg-red-50 hover:text-red-600 transition-colors font-bold text-xl"
                      >
                        −
                      </button>
                      <span className="px-6 py-3 border-l border-r border-gray-200 font-bold text-lg min-w-[60px] text-center">
                        {quantity}
                      </span>
                      <button
                        onClick={() => setQuantity(quantity + 1)}
                        className="px-4 py-3 hover:bg-green-50 hover:text-green-600 transition-colors font-bold text-xl"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="flex justify-between items-center text-xl">
                    <span className="font-bold text-gray-800">Total Price:</span>
                    <span className="text-3xl font-black text-purple-600 animate-fade-in">
                      ₹{(product.price * quantity).toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Enhanced Action Buttons */}
                <div className="space-y-4">
                  <button
                    onClick={handleAddToCart}
                    className="group w-full relative bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white py-4 rounded-2xl font-black text-lg transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-purple-500/30 overflow-hidden"
                  >
                    <span className="relative z-10 flex items-center justify-center gap-3">
                      <ShoppingCart size={24} className="group-hover:animate-bounce" />
                      Add to Cart
                      <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </button>

                  <button
                    onClick={handleBuyNow}
                    className="group w-full relative border-2 border-purple-600 text-purple-600 hover:bg-purple-600 hover:text-white py-4 rounded-2xl font-black text-lg transition-all duration-300 transform hover:scale-105 shadow-lg overflow-hidden"
                  >
                    <span className="relative z-10 flex items-center justify-center gap-3">
                      <Zap size={24} className="group-hover:animate-pulse" />
                      Buy Now - Instant Checkout
                      <span className="group-hover:translate-x-1 transition-transform duration-300">⚡</span>
                    </span>
                  </button>
                </div>

                {/* Trust Badges */}
                <div className="flex justify-center gap-6 mt-6 pt-6 border-t border-gray-200">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <CreditCard size={16} />
                    <span>Secure SSL</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Shield size={16} />
                    <span>Money Back</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Gift size={16} />
                    <span>Free Gift Wrap</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Success Message */}
          {showAddedToCart && (
            <div className="fixed top-4 right-4 bg-green-500 text-white px-6 py-4 rounded-2xl shadow-xl animate-fade-in z-50 flex items-center gap-3">
              <Check size={24} className="animate-bounce" />
              <div>
                <div className="font-bold">Added to Cart!</div>
                <div className="text-sm opacity-90">{product.name} × {quantity}</div>
              </div>
            </div>
          )}

          {/* Enhanced Related Products */}
          <div className="animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <div className="text-center mb-12">
              <h2 className="text-4xl font-black mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                You Might Also Like
              </h2>
              <p className="text-xl text-gray-600">Discover more amazing products</p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {products
                .filter((p) => p.category === product.category && p.id !== product.id)
                .slice(0, 4)
                .map((relatedProduct, index) => (
                  <Link
                    key={relatedProduct.id}
                    to={`/product/${relatedProduct.id}`}
                    className="group bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 overflow-hidden animate-fade-in-up border border-gray-100"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="relative overflow-hidden">
                      <div className="aspect-square">
                        <img
                          src={relatedProduct.image}
                          alt={relatedProduct.name}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                      </div>

                      {/* Related Product Badges */}
                      <div className="absolute top-3 right-3">
                        <div className="bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-bold text-gray-800 shadow-md">
                          {relatedProduct.rating >= 4.5 ? '⭐ Top Rated' : 'New'}
                        </div>
                      </div>

                      {/* Hover Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-purple-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>

                    <div className="p-6">
                      <h3 className="font-bold text-lg mb-3 line-clamp-2 group-hover:text-purple-600 transition-colors leading-tight">
                        {relatedProduct.name}
                      </h3>

                      <div className="flex items-center gap-2 mb-3">
                        <div className="flex items-center">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              size={14}
                              className={i < Math.floor(relatedProduct.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}
                            />
                          ))}
                        </div>
                        <span className="text-sm text-gray-600">({relatedProduct.rating})</span>
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="text-2xl font-black text-purple-600">
                          ₹{relatedProduct.price.toLocaleString()}
                        </span>
                        <span className="text-sm text-gray-500 line-through">
                          ₹{Math.round(relatedProduct.price * 1.2).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
