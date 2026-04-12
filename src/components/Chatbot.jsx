import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Sparkles } from 'lucide-react';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { 
      text: '👋 Hey there! Welcome to ShoporaX! I\'m your shopping assistant. How can I help you today?',
      sender: 'bot',
      type: 'greeting'
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const responses = {
    'shipping': { 
      text: '🚚 Great question! We offer:\n• Free shipping on orders over ₹500\n• Express delivery in 2-3 days (₹99)\n• Standard delivery in 5-7 days (FREE)\n• Track your order in real-time',
      suggestions: ['Returns', 'Payment Options']
    },
    'delivery': { 
      text: '📦 Delivery Details:\n• Metro cities: 2-3 days\n• Other areas: 5-7 days\n• Same-day delivery available in select areas\n• All orders come with free tracking',
      suggestions: ['Shipping Cost', 'Returns']
    },
    'returns': { 
      text: '↩️ Our Return Policy:\n• 30 days money-back guarantee\n• Free returns on defective items\n• No questions asked returns\n• Full refund within 7 business days',
      suggestions: ['Shipping', 'Support']
    },
    'refund': { 
      text: '💰 Refund Information:\n• Processed within 7 business days\n• Original payment method refunded\n• Track refund status anytime\n• Need help? Contact support@mycart.com',
      suggestions: ['Returns', 'Support']
    },
    'payment': { 
      text: '💳 Accepted Payment Methods:\n• Credit/Debit Cards (Visa, Mastercard, Amex)\n• UPI & Digital Wallets\n• Bank Transfers\n• PayPal\n• Buy Now Pay Later (BNPL)',
      suggestions: ['Shipping', 'Offers']
    },
    'discount': { 
      text: '🎉 Current Offers:\n• First-time buyers: 15% OFF with code WELCOME15\n• Weekend sale: 20% OFF on selected items\n• Bundle deals: Buy 2+ items, get 10% extra OFF\n• Loyalty rewards: Earn points on every purchase!',
      suggestions: ['Payment', 'Support']
    },
    'product': { 
      text: '🛍️ Looking for specific products?\n• Use our search bar to find items\n• Browse by categories\n• Check bestsellers & trending items\n• Filter by price, rating & reviews',
      suggestions: ['Discount', 'Shipping']
    },
    'support': { 
      text: '📞 Customer Support:\n• Email: support@mycart.com\n• 24/7 Live Chat Support\n• Call: 1-800-MYCART-1\n• Response time: Usually under 2 hours',
      suggestions: ['Shipping', 'Returns']
    },
    'track': { 
      text: '🔍 Track Your Order:\n• Order number visible in your account\n• Real-time tracking from warehouse\n• Email notifications for each step\n• Estimated delivery date provided',
      suggestions: ['Shipping', 'Support']
    },
    'hello': { 
      text: '👋 Hello! Welcome to ShoporaX! What can I help you with? Browse products, check orders, or learn about our services!',
      suggestions: ['Shipping', 'Returns', 'Offers']
    },
    'help': { 
      text: '💡 I can help you with:\n✅ Shipping & Delivery\n✅ Returns & Refunds\n✅ Payment Methods\n✅ Discounts & Offers\n✅ Order Tracking\n✅ General Support\n\nWhat would you like to know?',
      suggestions: ['Shipping', 'Payment', 'Offers']
    },
  };

  const defaultResponse = {
    text: '😊 Thanks for reaching out! I can help with shipping, returns, payments, discounts, and more. What would you like to know?',
    suggestions: ['Shipping', 'Returns', 'Payment', 'Offers']
  };

  const getResponse = (userMessage) => {
    const lowerMessage = userMessage.toLowerCase();
    for (const [key, response] of Object.entries(responses)) {
      if (lowerMessage.includes(key)) {
        return response;
      }
    }
    return defaultResponse;
  };

  const handleSend = (message = null) => {
    const textToSend = message || input;
    if (!textToSend.trim()) return;

    const userMessage = { text: textToSend, sender: 'user' };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const botResponse = getResponse(textToSend);
      setMessages(prev => [...prev, { 
        text: botResponse.text, 
        sender: 'bot',
        suggestions: botResponse.suggestions 
      }]);
      setIsTyping(false);
    }, 800);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* Chatbot Button - Enhanced */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="chatbot-button fixed bottom-6 right-4 md:right-6 z-50 rounded-full shadow-xl transition-all hover:scale-110 active:scale-95 flex items-center justify-center group"
        style={{
          backgroundColor: 'var(--color-cta)',
          width: '56px',
          height: '56px',
          boxShadow: isOpen ? '0 4px 12px rgba(0, 0, 0, 0.15)' : '0 8px 20px rgba(168, 85, 247, 0.4)',
          right: '1rem'
        }}
      >
        {!isOpen && (
          <>
            <Sparkles size={24} className="text-white absolute group-hover:scale-0 transition-transform duration-300" />
            <MessageCircle size={24} className="text-white group-hover:scale-110 transition-transform duration-300" />
          </>
        )}
        {isOpen && <X size={24} className="text-white" />}
      </button>

      {/* Chat Window - Enhanced */}
      {isOpen && (
        <div 
          className="chatbot-window fixed bottom-24 right-4 md:right-6 w-96 max-w-[calc(100vw-2rem)] h-[480px] z-50 rounded-2xl shadow-2xl flex flex-col overflow-hidden border-2 backdrop-blur-sm animate-slideUp"
          style={{ 
            backgroundColor: 'var(--color-primary)',
            borderColor: 'var(--color-border)',
            animation: 'slideUp 0.3s ease-out',
            maxHeight: 'calc(100vh - 200px)',
            right: '1rem'
          }}
        >
          {/* Header - Enhanced */}
          <div 
            className="p-4 border-b sticky top-0 flex items-center justify-between"
            style={{ 
              background: 'linear-gradient(135deg, var(--color-cta) 0%, var(--color-accent) 100%)',
              borderColor: 'var(--color-border)',
              color: '#fff'
            }}
          >
            <div className="flex items-center gap-2">
              <Sparkles size={20} className="animate-spin" style={{ animationDuration: '3s' }} />
              <div>
                <h3 className="font-bold text-sm">ShoporaX AI</h3>
                <p className="text-xs opacity-90">Always here to help 🚀</p>
              </div>
            </div>
          </div>

          {/* Messages - Enhanced */}
          <div className="flex-1 p-4 overflow-y-auto space-y-2 flex flex-col justify-end">
            {messages.map((message, index) => (
              <div key={index} className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-xs p-3 rounded-lg text-sm leading-relaxed animate-fadeIn ${
                    message.sender === 'user' 
                      ? 'rounded-br-sm shadow-md' 
                      : 'rounded-bl-sm shadow-md'
                  }`}
                  style={{
                    backgroundColor: message.sender === 'user' 
                      ? 'var(--color-cta)' 
                      : 'var(--color-secondary)',
                    color: message.sender === 'user' 
                      ? '#fff' 
                      : 'var(--color-text)',
                    whiteSpace: 'pre-wrap',
                    wordBreak: 'break-word'
                  }}
                >
                  {message.text}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start">
                <div 
                  className="p-3 rounded-lg rounded-bl-sm animate-fadeIn"
                  style={{ backgroundColor: 'var(--color-secondary)' }}
                >
                  <div className="flex gap-1">
                    <div 
                      className="w-2 h-2 rounded-full animate-bounce"
                      style={{ backgroundColor: 'var(--color-cta)', animationDelay: '0ms' }}
                    />
                    <div 
                      className="w-2 h-2 rounded-full animate-bounce"
                      style={{ backgroundColor: 'var(--color-cta)', animationDelay: '200ms' }}
                    />
                    <div 
                      className="w-2 h-2 rounded-full animate-bounce"
                      style={{ backgroundColor: 'var(--color-cta)', animationDelay: '400ms' }}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Quick Suggestions */}
            {messages.length > 0 && !isTyping && messages[messages.length - 1].sender === 'bot' && messages[messages.length - 1].suggestions && (
              <div className="flex flex-wrap gap-2 mt-2">
                {messages[messages.length - 1].suggestions.map((suggestion, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSend(suggestion)}
                    className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all hover:scale-105 active:scale-95 border-2 hover:shadow-md"
                    style={{
                      backgroundColor: 'var(--color-primary)',
                      color: 'var(--color-cta)',
                      borderColor: 'var(--color-cta)'
                    }}
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input - Enhanced */}
          <div 
            className="p-3 border-t flex-shrink-0"
            style={{ borderColor: 'var(--color-border)' }}
          >
            <div className="flex gap-2 items-center">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me anything..."
                className="flex-1 px-3 py-2.5 rounded-full focus:outline-none font-medium text-sm transition-all border-2"
                style={{
                  backgroundColor: 'var(--color-secondary)',
                  color: 'var(--color-text)',
                  borderColor: input ? 'var(--color-cta)' : 'var(--color-border)',
                  boxShadow: input ? 'inset 0 0 8px rgba(168, 85, 247, 0.2)' : 'none'
                }}
              />
              <button
                onClick={() => handleSend()}
                disabled={!input.trim() || isTyping}
                className="p-2.5 rounded-full transition-all duration-300 hover:scale-110 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center flex-shrink-0"
                style={{ 
                  backgroundColor: 'var(--color-cta)',
                  color: '#fff'
                }}
              >
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Animations */}
      <style>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        
        .animate-slideUp {
          animation: slideUp 0.3s ease-out;
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.4s ease-in;
        }

        /* Ensure chatbot window stays visible and responsive */
        .chatbot-window {
          position: fixed !important;
          bottom: 6rem !important;
          right: 1rem !important;
          z-index: 9998 !important;
          max-width: calc(100vw - 2rem) !important;
        }

        /* Responsive adjustments */
        @media (max-width: 768px) {
          .chatbot-button, .chatbot-window {
            right: 1rem !important;
          }
          
          .chatbot-window {
            width: calc(100vw - 2rem) !important;
            max-width: none !important;
          }
        }
      `}</style>
    </>
  );
};

export default Chatbot;
