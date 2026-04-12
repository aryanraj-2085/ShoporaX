import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShoppingCart, Search, Menu, X, MessageCircle, Sparkles, Zap, Star, Heart } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { useCart } from '../hooks/useCart';

export default function NavBar({ theme, onToggleTheme }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    {
      text: '👋 Hey there! Welcome to ShoporaX! I\'m your shopping assistant. How can I help you today?',
      sender: 'bot',
      type: 'greeting'
    }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const { getTotalItems } = useCart();
  const location = useLocation();
  const navigate = useNavigate();
  const chatMessagesEndRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const isActive = (path) => location.pathname === path;

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      navigate('/products');
    }
  };

  const navItems = [
    { path: '/', label: 'Home', icon: '🏠' },
    { path: '/products', label: 'Products', icon: '🛍️' },
    { path: '/about', label: 'About', icon: 'ℹ️' },
    { path: '/contact', label: 'Contact', icon: '📞' },
  ];

  // Chatbot responses
  const chatResponses = [
    {
      keywords: ['shipping', 'delivery', 'deliver', 'dispatch', 'arrival'],
      text: '🚚 Great question! We offer:\n• Free shipping on orders over ₹500\n• Express delivery in 2-3 days (₹99)\n• Standard delivery in 5-7 days (FREE)\n• Track your order in real-time using your account order section',
      suggestions: ['Returns', 'Payment', 'Track Order']
    },
    {
      keywords: ['returns', 'refund', 'exchange', 'replacement'],
      text: '↩️ Our return policy is simple:\n• 30-day hassle-free returns\n• Free returns for damaged or incorrect items\n• Full refund within 7 business days after the item is received\n• We can also help you start the return process',
      suggestions: ['Shipping', 'Support', 'Refund']
    },
    {
      keywords: ['payment', 'pay', 'card', 'upi', 'paypal', 'wallet'],
      text: '💳 We accept multiple payment methods:\n• Credit/Debit Cards (Visa, Mastercard, Amex)\n• UPI & Digital Wallets\n• Bank Transfer\n• PayPal\n• EMI and BNPL options available on select products',
      suggestions: ['Shipping', 'Discount', 'Offers']
    },
    {
      keywords: ['offer', 'discount', 'deal', 'sale', 'coupon', 'code'],
      text: '🎉 Current offers include:\n• 15% OFF for first-time buyers with code WELCOME15\n• Weekend flash sales with up to 30% OFF\n• Bundle deals on accessories and electronics\n• Subscribe to get exclusive deals in your inbox',
      suggestions: ['Support', 'Payment', 'Shipping']
    },
    {
      keywords: ['product', 'item', 'recommend', 'suggest', 'best'],
      text: '🛍️ Need product recommendations?\n• Visit our Products page and filter by category, price, or rating\n• Check trending items for best sellers\n• I can help you find electronics, fashion, gifts, and accessories',
      suggestions: ['Products', 'Offers', 'Support']
    },
    {
      keywords: ['track', 'order', 'status', 'where is my', 'shipment'],
      text: '🔍 To track your order:\n• Open your account page\n• Go to Orders and select the order number\n• You will see real-time tracking updates\n• Need help finding your order? Just tell me the order number',
      suggestions: ['Shipping', 'Returns', 'Support']
    },
    {
      keywords: ['hello', 'hi', 'hey', 'greetings'],
      text: '👋 Hello! I am ShoporaX AI. I can help with orders, shipping, returns, payments, offers, and product recommendations. What would you like to do today?',
      suggestions: ['Shipping', 'Products', 'Offers']
    },
    {
      keywords: ['thank', 'thanks', 'thank you', 'thx'],
      text: '😊 You are welcome! I am here to help anytime. Ask me about shipping, orders, payments, products, or offers.',
      suggestions: ['Shipping', 'Orders', 'Offers']
    },
    {
      keywords: ['bye', 'goodbye', 'see you'],
      text: '👋 Thanks for chatting! If you need help again, just open the chatbot and ask. Have a great shopping day!',
      suggestions: ['Products', 'Offers', 'Support']
    },
    {
      keywords: ['support', 'help', 'assist', 'customer'],
      text: '📞 I can connect you to customer support. For immediate help, you can reach out at support@mycart.com or call +1 (800) 123-4567. What do you need help with?',
      suggestions: ['Shipping', 'Returns', 'Payment']
    }
  ];

  const defaultChatResponse = {
    text: '😊 I can help with shipping, orders, returns, payments, discounts, and product recommendations. Can you tell me what you are looking for?',
    suggestions: ['Shipping', 'Returns', 'Payment', 'Offers']
  };

  const getChatResponse = (userMessage) => {
    const lowerMessage = userMessage.toLowerCase();
    for (const response of chatResponses) {
      if (response.keywords.some((keyword) => lowerMessage.includes(keyword))) {
        return response;
      }
    }
    return defaultChatResponse;
  };

  const scrollToChatBottom = () => {
    chatMessagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToChatBottom();
  }, [chatMessages]);

  const handleChatSend = (message = null) => {
    const textToSend = message || chatInput;
    if (!textToSend.trim()) return;

    const userMessage = { text: textToSend, sender: 'user' };
    setChatMessages(prev => [...prev, userMessage]);
    setChatInput('');
    setIsTyping(true);

    setTimeout(() => {
      const botResponse = getChatResponse(textToSend);
      setChatMessages(prev => [...prev, {
        text: botResponse.text,
        sender: 'bot',
        suggestions: botResponse.suggestions
      }]);
      setIsTyping(false);
    }, 800);
  };

  const handleChatKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleChatSend();
    }
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50 backdrop-blur-xl border-b border-white/20 shadow-lg relative overflow-visible">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-2 left-10 w-20 h-20 bg-gradient-to-r from-purple-400/30 to-pink-500/30 rounded-full animate-float" style={{ animationDelay: '0s' }}></div>
        <div className="absolute top-4 right-20 w-16 h-16 bg-gradient-to-r from-blue-400/30 to-purple-500/30 rounded-full animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-6 left-1/3 w-12 h-12 bg-gradient-to-r from-pink-400/30 to-orange-500/30 rounded-full animate-float" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-3 right-1/3 w-8 h-8 bg-gradient-to-r from-cyan-400/30 to-blue-500/30 rounded-full animate-float" style={{ animationDelay: '3s' }}></div>

        {/* Floating Emojis */}
        <div className="absolute top-8 left-1/4 text-lg animate-float" style={{ animationDelay: '0.5s' }}>✨</div>
        <div className="absolute top-6 right-1/4 text-base animate-float" style={{ animationDelay: '1.5s' }}>💎</div>
        <div className="absolute top-4 left-2/3 text-sm animate-float" style={{ animationDelay: '2.5s' }}>⭐</div>
      </div>
        <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link
              to="/"
              className="flex items-center space-x-3 group transform hover:scale-105 transition-all duration-300 flex-shrink-0"
            >
              <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 p-3 rounded-2xl shadow-lg group-hover:shadow-purple-500/50 transition-all duration-300 animate-bounce-slow">
                <ShoppingCart className="text-white animate-pulse" size={28} />
              </div>
              <div className="flex flex-col">
                <span className="text-xl md:text-2xl lg:text-3xl font-black bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 bg-clip-text text-transparent animate-gradient-x">
                  ShoporaX
                </span>
                <span className="text-xs font-bold text-gray-600 tracking-wider uppercase">Premium Shopping</span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden custom:flex items-center space-x-2">
              {navItems.map((item, index) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`group relative px-5 py-2.5 rounded-xl font-bold text-sm uppercase tracking-wider transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 ${
                    isActive(item.path)
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-500/50'
                      : 'text-gray-700 hover:text-purple-600 hover:bg-white/80 backdrop-blur-sm'
                  }`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <span className="flex items-center gap-2">
                    <span className="text-base">{item.icon}</span>
                    {item.label}
                  </span>
                  {!isActive(item.path) && (
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-100 to-pink-100 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl -z-10"></div>
                  )}
                  {isActive(item.path) && (
                    <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-white rounded-full animate-bounce"></div>
                  )}
                </Link>
              ))}
            </div>

          {/* Center Section: Search Bar */}
          <div className="hidden custom:block flex-1 max-w-lg mx-4 custom:mx-8">
            <form onSubmit={handleSearch} className="w-full">
              <div className="relative w-full group">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 blur-md"></div>
                <input
                  type="text"
                  placeholder="🔍 Search amazing products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-4 md:px-6 py-2.5 md:py-3 pl-4 md:pl-6 pr-12 md:pr-14 rounded-2xl focus:outline-none focus:ring-4 focus:ring-purple-100 focus:border-purple-500 transition-all duration-300 bg-white/90 backdrop-blur-sm shadow-lg border-2 border-gray-200 focus:bg-white text-sm md:text-base font-medium placeholder:text-gray-500"
                />
                <button
                  type="submit"
                  title="Search"
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2.5 rounded-xl transition-all duration-300 bg-gradient-to-r from-purple-600 to-pink-600 hover:shadow-lg hover:shadow-purple-500/60 hover:scale-110 active:scale-95 flex items-center justify-center w-10 h-10"
                >
                  <Search size={18} className="text-white drop-shadow-sm" />
                </button>
              </div>
            </form>
          </div>

          {/* Right Section: Action Buttons */}
          <div className="flex items-center space-x-2 md:space-x-3 flex-shrink-0">
            {/* Theme Toggle */}
            <button
              onClick={onToggleTheme}
              title="Toggle Theme"
              className="px-3 md:px-4 py-3 rounded-2xl font-bold text-sm transition-all duration-300 hover:scale-110 shadow-lg hover:shadow-purple-500/40 active:scale-95 group flex items-center justify-center w-10 h-10 md:w-12 md:h-12 bg-white/90 backdrop-blur-sm border-2 border-gray-200 hover:border-purple-300"
            >
              <span className="group-hover:scale-125 inline-block transition-transform duration-300 text-base md:text-lg animate-pulse">
                {theme === 'dark' ? '☀️' : '🌙'}
              </span>
            </button>

            {/* AI Chatbot Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsChatOpen(!isChatOpen);
              }}
              title="AI Shopping Assistant"
              className="relative px-3 md:px-4 py-3 rounded-2xl font-bold text-sm transition-all duration-300 hover:scale-110 shadow-lg hover:shadow-purple-500/40 active:scale-95 group flex items-center justify-center bg-white/90 backdrop-blur-sm border-2 border-gray-200 hover:border-purple-300"
            >
              <Sparkles size={20} className="md:w-6 md:h-6 group-hover:scale-125 transition-transform duration-300 text-purple-600 animate-pulse" />
              {!isChatOpen && (
                <span className="absolute -top-2 -right-2 w-4 h-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full animate-bounce shadow-lg border-2 border-white"></span>
              )}
            </button>

            {/* Cart Icon */}
            <Link
              to="/cart"
              className="relative flex items-center space-x-2 px-4 md:px-5 py-2.5 rounded-xl shadow-lg hover:shadow-purple-500/60 text-white transition-all duration-300 group overflow-hidden hover:scale-105 active:scale-95 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-purple-600 hover:to-indigo-600"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-pink-700 to-purple-800 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
              <ShoppingCart size={18} className="md:w-5 md:h-5 group-hover:scale-125 transition-transform duration-300 drop-shadow-sm" />
              <span className="font-bold text-xs md:text-sm group-hover:scale-110 transition-transform duration-300">{getTotalItems()}</span>
              {getTotalItems() > 0 && (
                <span className="absolute -top-2 -right-2 rounded-full w-5 h-5 md:w-6 md:h-6 animate-bounce shadow-lg bg-gradient-to-r from-pink-500 to-red-600 text-white text-xs font-black flex items-center justify-center border-2 border-white drop-shadow-lg">
                  {getTotalItems()}
                </span>
              )}
            </Link>

            {/* Mobile Menu Button */}
            <button
              className="custom:hidden px-3 py-3 rounded-2xl font-bold text-sm transition-all duration-300 hover:scale-110 shadow-lg hover:shadow-purple-500/40 active:scale-95 group flex items-center justify-center w-10 h-10 bg-white/90 backdrop-blur-sm border-2 border-gray-200 hover:border-purple-300"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <span className="group-hover:scale-125 inline-block transition-transform duration-300 text-base">
                {isMenuOpen ? <X size={20} className="text-red-500" /> : <Menu size={20} className="text-purple-600" />}
              </span>
            </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <>
            <div className="fixed inset-0 z-30 bg-black/30 backdrop-blur-sm" onClick={() => setIsMenuOpen(false)} />
            <div className="absolute top-full left-0 right-0 z-40 w-full bg-white/97 backdrop-blur-xl border-t border-gray-200 shadow-2xl max-h-[calc(100vh-4rem)] overflow-y-auto animate-slide-down">
            <div className="px-4 py-4">
              {/* Mobile Search */}
              <form onSubmit={handleSearch} className="mb-4">
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 blur-md"></div>
                  <input
                    type="text"
                    placeholder="🔍 Search amazing products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full px-4 py-3 pl-6 pr-12 rounded-2xl focus:outline-none focus:ring-4 focus:ring-purple-100 focus:border-purple-500 transition-all duration-300 bg-white border-2 border-gray-200 focus:bg-white text-sm font-medium placeholder:text-gray-500"
                  />
                  <button
                    type="submit"
                    title="Search"
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-xl transition-all duration-300 bg-gradient-to-r from-purple-600 to-pink-600 hover:shadow-lg hover:shadow-purple-500/60 hover:scale-110 active:scale-95 flex items-center justify-center"
                  >
                    <Search size={16} className="text-white drop-shadow-sm" />
                  </button>
                </div>
              </form>

              {/* Mobile Nav Items */}
              <div className="space-y-3 mb-6">
                {navItems.map((item, index) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`group relative flex items-center gap-3 px-4 py-3 rounded-2xl font-bold text-sm uppercase tracking-wider transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 ${
                      isActive(item.path)
                        ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-500/50'
                        : 'text-gray-700 hover:text-purple-600 hover:bg-white/80 backdrop-blur-sm'
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                    style={{ animationDelay: `${index * 0.05}s` }}
                  >
                    <span className="text-lg">{item.icon}</span>
                    {item.label}
                  </Link>
                ))}
              </div>

              {/* Mobile Actions */}
              <div className="grid gap-3">
                <button
                  onClick={onToggleTheme}
                  title="Toggle Theme"
                  className="w-full px-4 py-3 rounded-2xl font-bold text-sm transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-purple-500/40 active:scale-95 bg-white border border-gray-200 text-gray-800"
                >
                  {theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                </button>

                <button
                  onClick={() => {
                    setIsChatOpen(!isChatOpen);
                    setIsMenuOpen(false);
                  }}
                  title="AI Shopping Assistant"
                  className="w-full px-4 py-3 rounded-2xl font-bold text-sm transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-purple-500/40 active:scale-95 bg-gradient-to-r from-purple-600 to-pink-600 text-white"
                >
                  Open ShoporaX AI Chat
                </button>

                <Link
                  to="/cart"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl font-bold text-sm transition-all duration-300 hover:scale-105 shadow-lg text-white bg-gradient-to-r from-indigo-600 to-purple-600"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <ShoppingCart size={18} />
                  View Cart ({getTotalItems()})
                </Link>
              </div>
            </div>
          </div>
        </>)}
      </div>
    </nav>

      {/* AI Chatbot Window */}
      {isChatOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/30 backdrop-blur-sm z-[60]"
            onClick={(e) => {
              e.stopPropagation();
              setIsChatOpen(false);
            }}
          />

          {/* Chat Window */}
          <div
            className="fixed top-20 md:top-24 right-4 left-4 md:right-4 md:left-auto mx-auto w-[min(95vw,26rem)] md:w-96 h-[min(72vh,500px)] z-[70] rounded-2xl shadow-2xl flex flex-col overflow-hidden border-2 bg-white border-gray-200"
            style={{
              maxHeight: 'calc(100vh - 100px)',
              maxWidth: 'calc(100vw - 2rem)'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="p-4 border-b flex items-center justify-between bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-t-2xl border-gray-200">
              <div className="flex items-center gap-2">
                <Sparkles size={20} className="animate-spin" style={{ animationDuration: '3s' }} />
                <div>
                  <h3 className="font-bold text-sm">ShoporaX AI</h3>
                  <p className="text-xs opacity-90">Always here to help 🚀</p>
                </div>
              </div>
              <button
                onClick={() => setIsChatOpen(false)}
                className="p-1 rounded-full hover:bg-white/20 transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 p-4 overflow-y-auto space-y-2">
              {chatMessages.map((message, index) => (
                <div key={index} className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-xs p-3 rounded-lg text-sm leading-relaxed ${
                      message.sender === 'user'
                        ? 'rounded-br-sm shadow-md bg-gradient-to-r from-indigo-600 to-purple-600 text-white'
                        : 'rounded-bl-sm shadow-md bg-gray-100 text-gray-800'
                    }`}
                  >
                    {message.text}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="p-3 rounded-lg rounded-bl-sm bg-gray-100">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 rounded-full animate-bounce bg-indigo-600" style={{ animationDelay: '0ms' }} />
                      <div className="w-2 h-2 rounded-full animate-bounce bg-indigo-600" style={{ animationDelay: '200ms' }} />
                      <div className="w-2 h-2 rounded-full animate-bounce bg-indigo-600" style={{ animationDelay: '400ms' }} />
                    </div>
                  </div>
                </div>
              )}

              {/* Quick Suggestions */}
              {chatMessages.length > 0 && !isTyping && chatMessages[chatMessages.length - 1].sender === 'bot' && chatMessages[chatMessages.length - 1].suggestions && (
                <div className="flex flex-wrap gap-2 mt-2">
                  {chatMessages[chatMessages.length - 1].suggestions.map((suggestion, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleChatSend(suggestion)}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all hover:scale-105 active:scale-95 border-2 hover:shadow-md bg-white/80 border-indigo-200 text-indigo-700 hover:bg-indigo-50"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              )}

              <div ref={chatMessagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-3 border-t flex-shrink-0 border-gray-200">
              <div className="flex gap-2 items-center">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyPress={handleChatKeyPress}
                  placeholder="Ask me anything..."
                  className="flex-1 px-3 py-2.5 rounded-full focus:outline-none font-medium text-sm transition-all border-2 bg-white border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />
                <button
                  onClick={() => handleChatSend()}
                  disabled={!chatInput.trim() || isTyping}
                  className="p-2.5 rounded-full transition-all duration-300 hover:scale-110 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center flex-shrink-0 bg-gradient-to-r from-indigo-600 to-purple-600 text-white"
                >
                  <MessageCircle size={16} />
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}
