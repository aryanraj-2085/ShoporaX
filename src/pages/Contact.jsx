import { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Clock, Send, MessageCircle, Headphones, HelpCircle, Sparkles, Star, Zap, CheckCircle, ArrowRight, Globe } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      setSubmitted(true);
      setIsSubmitting(false);
      setTimeout(() => {
        setFormData({ name: '', email: '', subject: '', message: '' });
        setSubmitted(false);
      }, 4000);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 text-[var(--color-text)] relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-pink-400/20 to-purple-500/20 rounded-full animate-float" style={{ animationDelay: '0s' }}></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-gradient-to-r from-cyan-400/20 to-blue-500/20 rounded-full animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-40 left-20 w-40 h-40 bg-gradient-to-r from-yellow-400/20 to-orange-500/20 rounded-full animate-float" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-20 right-32 w-28 h-28 bg-gradient-to-r from-green-400/20 to-teal-500/20 rounded-full animate-float" style={{ animationDelay: '3s' }}></div>

        {/* Floating Contact Icons */}
        <div className="absolute top-1/4 left-1/4 text-3xl animate-float" style={{ animationDelay: '0s' }}>📧</div>
        <div className="absolute top-1/3 right-1/3 text-2xl animate-float" style={{ animationDelay: '1s' }}>📞</div>
        <div className="absolute bottom-1/3 left-1/3 text-3xl animate-float" style={{ animationDelay: '2s' }}>📍</div>
        <div className="absolute bottom-1/4 right-1/4 text-2xl animate-float" style={{ animationDelay: '0.5s' }}>💬</div>
        <div className="absolute top-1/2 left-1/2 text-xl animate-float" style={{ animationDelay: '1.5s' }}>✨</div>
      </div>

      <div className="relative z-10 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Enhanced Header */}
          <div className="text-center mb-20">
            <div className="inline-block mb-6 animate-bounce-slow">
              <div className="bg-gradient-to-r from-purple-500 via-pink-500 to-indigo-500 p-6 rounded-full shadow-2xl">
                <MessageCircle className="text-white animate-pulse" size={40} />
              </div>
            </div>

            <h1 className="text-6xl md:text-8xl font-black mb-6 leading-tight animate-fade-in-up">
              <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 bg-clip-text text-transparent animate-gradient-x">
                📞 Contact ShoporaX
              </span>
            </h1>

            <p className="text-2xl md:text-3xl font-bold mb-4 animate-fade-in">
              <span className="bg-gradient-to-r from-orange-400 via-red-500 to-pink-500 bg-clip-text text-transparent">
                We'd love to hear from you
              </span>
            </p>

            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed font-semibold animate-fade-in" style={{ animationDelay: '0.3s' }}>
              Get in touch with our team and let us help you with your shopping needs.
              <span className="text-purple-600 font-black"> We're here to help! 💬</span>
            </p>

            {/* Animated Response Time Badge */}
            <div className="inline-flex items-center gap-3 bg-gradient-to-r from-green-100 to-emerald-100 px-6 py-3 rounded-full mt-8 animate-fade-in" style={{ animationDelay: '0.5s' }}>
              <Clock className="text-green-600 animate-pulse" size={20} />
              <span className="font-bold text-green-800">Average response time: 2 hours</span>
              <Zap className="text-green-600 animate-bounce" size={20} />
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {/* Enhanced Contact Info Cards */}
            <div className="group bg-white/90 backdrop-blur-sm p-8 rounded-3xl shadow-xl text-center transform hover:scale-105 hover:-translate-y-2 transition-all duration-500 border border-gray-100 animate-fade-in-up relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-50 to-pink-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

              <div className="relative z-10">
                <div className="bg-gradient-to-br from-purple-500 to-pink-600 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <Mail className="text-white animate-pulse" size={36} />
                </div>

                <h3 className="font-black mb-4 text-gray-900 text-xl group-hover:text-purple-600 transition-colors">
                  Email Support
                </h3>

                <p className="text-gray-600 mb-3 font-semibold">aryan9990raj@gmail.com</p>
                <p className="text-sm text-gray-500 mb-4">We respond within 24 hours</p>

                <div className="flex justify-center">
                  <ArrowRight className="text-purple-600 group-hover:translate-x-2 transition-transform duration-300" size={24} />
                </div>
              </div>
            </div>

            <div className="group bg-white/90 backdrop-blur-sm p-8 rounded-3xl shadow-xl text-center transform hover:scale-105 hover:-translate-y-2 transition-all duration-500 border border-gray-100 animate-fade-in-up relative overflow-hidden" style={{ animationDelay: '0.1s' }}>
              <div className="absolute inset-0 bg-gradient-to-br from-pink-50 to-purple-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

              <div className="relative z-10">
                <div className="bg-gradient-to-br from-pink-500 to-purple-600 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <Phone className="text-white animate-bounce" size={36} />
                </div>

                <h3 className="font-black mb-4 text-gray-900 text-xl group-hover:text-pink-600 transition-colors">
                  Phone Support
                </h3>

                <p className="text-gray-600 mb-1 font-semibold">Aryan Raj</p>
                <p className="text-gray-600 mb-3 font-semibold">+91 9229208001</p>
                <p className="text-sm text-gray-500 mb-4">Mon-Fri, 9AM-6PM IST</p>

                <div className="flex justify-center">
                  <ArrowRight className="text-pink-600 group-hover:translate-x-2 transition-transform duration-300" size={24} />
                </div>
              </div>
            </div>

            <div className="group bg-white/90 backdrop-blur-sm p-8 rounded-3xl shadow-xl text-center transform hover:scale-105 hover:-translate-y-2 transition-all duration-500 border border-gray-100 animate-fade-in-up relative overflow-hidden" style={{ animationDelay: '0.2s' }}>
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 to-purple-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

              <div className="relative z-10">
                <div className="bg-gradient-to-br from-indigo-500 to-purple-600 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <MapPin className="text-white animate-pulse" size={36} />
                </div>

                <h3 className="font-black mb-4 text-gray-900 text-xl group-hover:text-indigo-600 transition-colors">
                  Our Location
                </h3>

                <p className="text-gray-600 mb-1 font-semibold">Swastik Vihar Dhurwa</p>
                <p className="text-gray-600 mb-3 font-semibold">Ranchi (Jharkhand) 834004</p>
                <p className="text-sm text-gray-500 mb-4">India</p>

                <div className="flex justify-center">
                  <ArrowRight className="text-indigo-600 group-hover:translate-x-2 transition-transform duration-300" size={24} />
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced Contact Form and Info */}
          <div className="grid md:grid-cols-2 gap-12">
            {/* Enhanced Form */}
            <div className="bg-white/90 backdrop-blur-sm p-8 rounded-3xl shadow-xl transform hover:scale-105 transition-all duration-300 border border-gray-100 animate-fade-in-left relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-50/50 to-pink-50/50 opacity-0 hover:opacity-100 transition-opacity duration-300"></div>

              <div className="relative z-10">
                <div className="flex items-center mb-8">
                  <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-3 rounded-2xl mr-4">
                    <MessageCircle className="text-white animate-pulse" size={28} />
                  </div>
                  <div>
                    <h2 className="text-3xl font-black text-gray-900">Send us a Message</h2>
                    <p className="text-gray-600 font-semibold">We'd love to hear from you!</p>
                  </div>
                </div>

                {submitted ? (
                  <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-3xl p-8 text-center animate-fade-in">
                    <div className="text-7xl mb-6 animate-bounce">✅</div>
                    <h3 className="text-2xl font-black mb-4 text-green-600">Message Sent Successfully!</h3>
                    <p className="text-gray-700 text-lg leading-relaxed">
                      Thank you for contacting us. Our team will get back to you within 24 hours.
                      We appreciate your patience and look forward to helping you!
                    </p>
                    <div className="mt-6 flex justify-center gap-2">
                      <div className="w-3 h-3 bg-green-400 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
                      <div className="w-3 h-3 bg-green-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      <div className="w-3 h-3 bg-green-600 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="group">
                      <label className="block text-sm font-bold mb-3 text-gray-700 group-focus-within:text-purple-600 transition-colors">
                        Your Name *
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          placeholder="Enter your full name"
                          className="w-full px-6 py-4 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-purple-100 focus:border-purple-500 transition-all duration-300 bg-gray-50 focus:bg-white text-lg shadow-sm"
                        />
                        <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-purple-500 transition-colors">
                          <Star size={20} />
                        </div>
                      </div>
                    </div>

                    <div className="group">
                      <label className="block text-sm font-bold mb-3 text-gray-700 group-focus-within:text-purple-600 transition-colors">
                        Email Address *
                      </label>
                      <div className="relative">
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          placeholder="your@email.com"
                          className="w-full px-6 py-4 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-purple-100 focus:border-purple-500 transition-all duration-300 bg-gray-50 focus:bg-white text-lg shadow-sm"
                        />
                        <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-purple-500 transition-colors">
                          <Mail size={20} />
                        </div>
                      </div>
                    </div>

                    <div className="group">
                      <label className="block text-sm font-bold mb-3 text-gray-700 group-focus-within:text-purple-600 transition-colors">
                        Subject *
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          name="subject"
                          value={formData.subject}
                          onChange={handleChange}
                          required
                          placeholder="What's this about?"
                          className="w-full px-6 py-4 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-purple-100 focus:border-purple-500 transition-all duration-300 bg-gray-50 focus:bg-white text-lg shadow-sm"
                        />
                        <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-purple-500 transition-colors">
                          <HelpCircle size={20} />
                        </div>
                      </div>
                    </div>

                    <div className="group">
                      <label className="block text-sm font-bold mb-3 text-gray-700 group-focus-within:text-purple-600 transition-colors">
                        Your Message *
                      </label>
                      <div className="relative">
                        <textarea
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          required
                          rows="6"
                          placeholder="Tell us how we can help you..."
                          className="w-full px-6 py-4 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-purple-100 focus:border-purple-500 transition-all duration-300 resize-none bg-gray-50 focus:bg-white text-lg shadow-sm"
                        ></textarea>
                        <div className="absolute right-4 top-6 text-gray-400 group-focus-within:text-purple-500 transition-colors">
                          <MessageCircle size={20} />
                        </div>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="group w-full relative bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white py-5 rounded-2xl font-black text-xl transition-all duration-500 transform hover:scale-105 shadow-2xl hover:shadow-purple-500/30 overflow-hidden disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      <span className="relative z-10 flex items-center justify-center gap-3">
                        {isSubmitting ? (
                          <>
                            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
                            Sending...
                          </>
                        ) : (
                          <>
                            <Send size={24} className="group-hover:translate-x-1 transition-transform duration-300" />
                            Send Message
                            <Zap size={24} className="group-hover:animate-pulse" />
                          </>
                        )}
                      </span>
                      <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Enhanced Additional Info */}
            <div className="space-y-8 animate-fade-in-right">
              {/* Business Hours */}
              <div className="bg-white/90 backdrop-blur-sm p-8 rounded-3xl shadow-xl border border-gray-100 transform hover:scale-105 transition-all duration-300 relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 to-purple-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                <div className="relative z-10">
                  <div className="flex items-center mb-6">
                    <div className="bg-gradient-to-r from-indigo-500 to-purple-500 p-3 rounded-2xl mr-4">
                      <Clock className="text-white animate-pulse" size={28} />
                    </div>
                    <h2 className="text-2xl font-black text-gray-900">Business Hours</h2>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center p-4 rounded-2xl bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 group/item hover:shadow-lg transition-all duration-300">
                      <Clock size={24} className="mr-4 text-purple-600 animate-bounce" />
                      <div>
                        <p className="font-bold text-purple-800 text-lg">Monday - Friday</p>
                        <p className="text-purple-600 font-semibold">9:00 AM - 6:00 PM IST</p>
                      </div>
                    </div>

                    <div className="flex items-center p-4 rounded-2xl bg-gradient-to-r from-pink-50 to-purple-50 border border-pink-200 group/item hover:shadow-lg transition-all duration-300">
                      <Clock size={24} className="mr-4 text-pink-600 animate-pulse" />
                      <div>
                        <p className="font-bold text-pink-800 text-lg">Saturday - Sunday</p>
                        <p className="text-pink-600 font-semibold">10:00 AM - 4:00 PM IST</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* FAQ & Support */}
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-3xl border-l-4 border-green-600 transform hover:scale-105 transition-all duration-300 relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-green-100/50 to-emerald-100/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                <div className="relative z-10">
                  <div className="flex items-center mb-6">
                    <div className="bg-gradient-to-r from-green-500 to-emerald-500 p-3 rounded-2xl mr-4">
                      <HelpCircle className="text-white animate-bounce" size={28} />
                    </div>
                    <h3 className="font-black text-gray-900 text-xl">FAQ & Support</h3>
                  </div>

                  <p className="text-gray-700 mb-6 text-lg leading-relaxed">
                    Have questions? Check out our frequently asked questions section or browse our
                    help center for quick answers to common queries.
                  </p>

                  <button className="group/btn inline-flex items-center gap-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white px-6 py-3 rounded-2xl font-bold hover:from-green-600 hover:to-emerald-600 transition-all duration-300 transform hover:scale-105 shadow-lg">
                    <Headphones size={20} className="animate-pulse" />
                    Visit Help Center
                    <ArrowRight size={20} className="group-hover/btn:translate-x-1 transition-transform duration-300" />
                  </button>
                </div>
              </div>

              {/* Newsletter */}
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-3xl border-l-4 border-blue-600 transform hover:scale-105 transition-all duration-300 relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-100/50 to-indigo-100/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                <div className="relative z-10">
                  <div className="flex items-center mb-6">
                    <div className="bg-gradient-to-r from-blue-500 to-indigo-500 p-3 rounded-2xl mr-4">
                      <Globe className="text-white animate-spin" size={28} />
                    </div>
                    <h3 className="font-black text-gray-900 text-xl">Stay Updated</h3>
                  </div>

                  <p className="text-gray-700 mb-6 text-lg leading-relaxed">
                    Subscribe to our newsletter and stay updated on new products, special offers,
                    and company news. Join our community!
                  </p>

                  <div className="flex gap-3">
                    <input
                      type="email"
                      placeholder="Enter your email"
                      className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all duration-300 bg-white/80 backdrop-blur-sm shadow-sm"
                    />
                    <button className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-2xl font-bold hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center gap-2">
                      <Send size={20} className="animate-pulse" />
                      Join
                    </button>
                  </div>

                  <p className="text-sm text-gray-600 mt-3 flex items-center gap-2">
                    <CheckCircle size={16} className="text-green-600" />
                    No spam, unsubscribe anytime
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
