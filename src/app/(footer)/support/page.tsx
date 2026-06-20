"use client";

import Link from "next/link";
import { motion, Variants } from "framer-motion";
import { useState, useEffect } from "react";
import {
  ShieldCheck,
  ArrowLeft,
  Mail,
  Phone,
  MessageCircle,
  Send,
  User,
  CheckCircle2,
  Clock,
  Headphones,

} from "lucide-react";

export default function ContactSupportPage() {
  const [scrolled, setScrolled] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    priority: "normal"
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const containerVariants:Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants:Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50/30">
      {/* Animated Background */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <motion.div 
          className="absolute top-0 -right-4 w-80 h-80 bg-[#14B8A6]/10 rounded-full blur-3xl"
          animate={{
            y: [0, -10, 0],
            transition: { duration: 4, repeat: Infinity, ease: "easeInOut" }
          }}
        />
        <motion.div 
          className="absolute bottom-0 left-0 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl"
          animate={{
            y: [0, 15, 0],
            transition: { duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }
          }}
        />
      </div>

      {/* Navigation */}
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-6xl transition-all duration-300 ${
          scrolled ? 'bg-white/90 backdrop-blur-xl shadow-2xl border border-white/20' : 'bg-white/70 backdrop-blur-md shadow-lg'
        } rounded-3xl px-6 py-3 flex items-center justify-between`}
      >
        <Link href="/" className="flex items-center gap-3">
          <div className="bg-gradient-to-br from-[#0F766E] to-[#14B8A6] p-2.5 rounded-2xl shadow-lg shadow-[#14B8A6]/20">
            <ShieldCheck className="text-white w-5 h-5" />
          </div>
          <span className="text-xl font-black tracking-tight bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
            Qrrakshak
          </span>
        </Link>

        <Link 
          href="/support"
          className="flex items-center gap-2 text-gray-600 hover:text-[#14B8A6] transition-all duration-300 font-semibold"
        >
          <ArrowLeft size={20} />
          <span>Back to Support</span>
        </Link>
      </motion.nav>

      {/* Contact Form Section */}
      <section className="relative pt-40 pb-20 px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-[#14B8A6]/10 to-blue-50 text-[#14B8A6] rounded-full text-xs font-black uppercase tracking-[0.2em] mb-6 border border-[#14B8A6]/20 shadow-sm">
              <Headphones size={14} /> Contact Support
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight mb-4">
              Get in Touch
            </h1>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              Fill out the form below and our support team will get back to you within 24 hours.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Contact Form */}
            <motion.div 
              className="md:col-span-2"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <div className="bg-white/80 backdrop-blur-sm p-8 rounded-3xl shadow-xl border border-white/50">
                <form onSubmit={handleSubmit}>
                  <div className="space-y-6">
                    <motion.div variants={itemVariants}>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#14B8A6]/20 focus:border-[#14B8A6] transition-all duration-300 text-gray-900"
                          placeholder="John Doe"
                        />
                      </div>
                    </motion.div>

                    <motion.div variants={itemVariants}>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#14B8A6]/20 focus:border-[#14B8A6] transition-all duration-300 text-gray-900"
                          placeholder="john@example.com"
                        />
                      </div>
                    </motion.div>

                    <motion.div variants={itemVariants}>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Subject <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#14B8A6]/20 focus:border-[#14B8A6] transition-all duration-300 text-gray-900"
                        placeholder="Brief description of your issue"
                      />
                    </motion.div>

                    <motion.div variants={itemVariants}>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Priority Level
                      </label>
                      <select
                        name="priority"
                        value={formData.priority}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#14B8A6]/20 focus:border-[#14B8A6] transition-all duration-300 text-gray-900"
                      >
                        <option value="low">Low - General Question</option>
                        <option value="normal">Normal - Need Assistance</option>
                        <option value="high">High - Urgent Issue</option>
                        <option value="critical">Critical - Emergency</option>
                      </select>
                    </motion.div>

                    <motion.div variants={itemVariants}>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Message <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={6}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#14B8A6]/20 focus:border-[#14B8A6] transition-all duration-300 text-gray-900 resize-none"
                        placeholder="Describe your issue in detail..."
                      />
                    </motion.div>

                    <motion.button
                      variants={itemVariants}
                      type="submit"
                      className="w-full bg-gradient-to-r from-[#14B8A6] to-[#0F766E] text-white py-4 rounded-xl font-bold hover:shadow-xl hover:shadow-[#14B8A6]/20 transition-all duration-300 flex items-center justify-center gap-3 group"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {isSubmitted ? (
                        <>
                          <CheckCircle2 size={20} />
                          Sent Successfully!
                        </>
                      ) : (
                        <>
                          <Send size={20} className="group-hover:translate-x-1 transition-transform duration-300" />
                          Send Message
                        </>
                      )}
                    </motion.button>
                  </div>
                </form>
              </div>
            </motion.div>

            {/* Contact Info Sidebar */}
            <motion.div 
              className="space-y-6"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <motion.div 
                variants={itemVariants}
                className="bg-white/80 backdrop-blur-sm p-6 rounded-3xl shadow-lg border border-white/50"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-[#14B8A6] to-[#0F766E] rounded-2xl flex items-center justify-center text-white mb-4">
                  <Mail className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Email Support</h3>
                <p className="text-sm text-gray-500 mb-3">Send us an email anytime</p>
                <a href="mailto:support@qrrakshak.com" className="text-[#14B8A6] font-semibold hover:underline">
                  support@qrrakshak.com
                </a>
              </motion.div>

              <motion.div 
                variants={itemVariants}
                className="bg-white/80 backdrop-blur-sm p-6 rounded-3xl shadow-lg border border-white/50"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center text-white mb-4">
                  <Phone className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Phone Support</h3>
                <p className="text-sm text-gray-500 mb-3">Available Mon-Fri, 9AM-6PM EST</p>
                <a href="tel:+15551234567" className="text-[#14B8A6] font-semibold hover:underline">
                  +1 (555) 123-4567
                </a>
              </motion.div>

              <motion.div 
                variants={itemVariants}
                className="bg-white/80 backdrop-blur-sm p-6 rounded-3xl shadow-lg border border-white/50"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center text-white mb-4">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Live Chat</h3>
                <p className="text-sm text-gray-500 mb-3">Chat with our team in real-time</p>
                <button className="text-[#14B8A6] font-semibold hover:underline">
                  Start Chat Now →
                </button>
              </motion.div>

              <motion.div 
                variants={itemVariants}
                className="bg-gradient-to-br from-[#14B8A6]/5 to-blue-50/50 p-6 rounded-3xl border border-[#14B8A6]/10"
              >
                <div className="flex items-center gap-3 mb-4">
                  <Clock className="text-[#14B8A6] w-5 h-5" />
                  <h3 className="font-bold text-gray-900">Response Times</h3>
                </div>
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex justify-between">
                    <span>Email Support</span>
                    <span className="font-semibold text-gray-900">&lt; 24h</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Phone Support</span>
                    <span className="font-semibold text-gray-900">Immediate</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Live Chat</span>
                    <span className="font-semibold text-gray-900">&lt; 5 min</span>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 bg-gray-900">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} Qrrakshak. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}