"use client";

import {
  ShieldCheck,
  ArrowRight,
  Zap,
  ShieldAlert,
  QrCode,
  CheckCircle2,
  Lock,
  Menu,
  X,
  Phone,
  Clock,
  Star,
  ChevronRight,
  Smartphone,
  Shield,
  Heart,
  Award,
  Sparkles
} from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";
import { Car, Bell } from "lucide-react";
import { motion, AnimatePresence, useScroll, useTransform, Variants, Variant } from "framer-motion";
import AnimatedText from "@/components/admin/AnimatedText";

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeFeature, setActiveFeature] = useState(0);
  const icons = [ShieldCheck, Car, QrCode, Bell];
  const { scrollYProgress } = useScroll();
  
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0.8]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  const features = [
    {
      icon: <QrCode className="w-6 h-6" />,
      title: "Secure QR Identity",
      desc: "Every vehicle gets a unique encrypted QR identity for instant verification and secure communication.",
      color: "from-[#0F766E] to-[#14B8A6]",
      bgColor: "bg-[#0F766E]/10",
      iconColor: "text-[#0F766E]"
    },
    {
      icon: <ShieldAlert className="w-6 h-6" />,
      title: "Instant Emergency Access",
      desc: "Connect helpers, authorities, or family members with vehicle owners during emergencies in seconds.",
      color: "from-red-500 to-rose-600",
      bgColor: "bg-red-50",
      iconColor: "text-red-500"
    },
    {
      icon: <Lock className="w-6 h-6" />,
      title: "Private & Protected",
      desc: "Share critical information without exposing personal phone numbers or sensitive details.",
      color: "from-gray-700 to-gray-900",
      bgColor: "bg-gray-100",
      iconColor: "text-gray-700"
    }
  ];
const stats = [
{
label: "QR-Powered Security",
value: "24/7",
icon: <ShieldCheck className="w-5 h-5" />
},
{
label: "Instant Contact",
value: "<10s",
icon: <Zap className="w-5 h-5" />
},
{
label: "Privacy Protected",
value: "100%",
icon: <Lock className="w-5 h-5" />
},
{
label: "Emergency Access",
value: "Anytime",
icon: <Clock className="w-5 h-5" />
}
];



  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Car Enthusiast",
      content: "Qrrakshak gave me peace of mind. I love knowing my vehicle is protected without compromising my privacy.",
      avatar: "https://i.pravatar.cc/150?u=1"
    },
    {
      name: "Michael Chen",
      role: "Fleet Manager",
      content: "Managing 50+ vehicles has never been easier. The QR system is genius for fleet safety.",
      avatar: "https://i.pravatar.cc/150?u=2"
    },
    {
      name: "Emma Williams",
      role: "Daily Commuter",
      content: "The emergency response feature is a lifesaver. I feel so much safer on the road now.",
      avatar: "https://i.pravatar.cc/150?u=3"
    }
  ];

  const securityFeatures = [
    "End-to-end encryption for all communications",
    "Zero personal data storage on our servers",
    "GDPR and CCPA compliant",
    "Anonymous QR code generation",
    "Real-time security monitoring",
    "Advanced threat protection"
  ];

  // Animation variants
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

  const floatAnimation:Variant = {
    y: [0, -10, 0],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut"
    }
  };

  const pulseAnimation:Variant = {
    scale: [1, 1.05, 1],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: "easeInOut"
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50/30 overflow-x-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <motion.div 
          className="absolute top-0 -left-4 w-72 h-72 bg-[#14B8A6]/10 rounded-full blur-3xl"
          animate={floatAnimation}
        />
        <motion.div 
          className="absolute top-1/3 -right-4 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl"
          animate={{
            y: [0, 15, 0],
            transition: {
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1
            }
          }}
        />
        <motion.div 
          className="absolute bottom-0 left-1/2 w-80 h-80 bg-indigo-200/20 rounded-full blur-3xl"
          animate={{
            y: [0, -15, 0],
            transition: {
              duration: 4.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2
            }
          }}
        />
      </div>

      {/* Navigation */}
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        className={`fixed top-2 left-1/2 -translate-x-1/2 z-50 w-[99%] max-w-6xl transition-all duration-300 ${
          scrolled ? 'bg-white/90 backdrop-blur-xl shadow-2xl border border-white/20' : 'bg-white/70 backdrop-blur-md shadow-lg'
        } rounded-3xl px-6 py-3 flex items-center justify-between`}
      >
        <motion.div 
          className="flex items-center gap-3"
          whileHover={{ scale: 1.02 }}
          transition={{ type: "spring", stiffness: 400 }}
        >
          <div className="bg-gradient-to-br from-[#0F766E] to-[#14B8A6] p-2.5 rounded-2xl shadow-lg shadow-[#14B8A6]/20">
            <ShieldCheck className="text-white w-5 h-5" />
          </div>
          <span className="text-xl font-black tracking-tight bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
            Qrrakshak
          </span>
        </motion.div>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-8">
          {['Features', 'How It Works', 'Security', 'Testimonials'].map((item, index) => (
            <motion.button
              key={item}
              onClick={() => scrollToSection(item.toLowerCase().replace(/ /g, '-'))}
              className="text-sm font-semibold text-gray-600 hover:text-[#14B8A6] transition-all duration-300 relative group"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#14B8A6] transition-all duration-300 group-hover:w-full"></span>
            </motion.button>
          ))}
        </div>

        {/* Desktop CTA */}
        <motion.div 
          className="hidden lg:flex items-center gap-3"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
        >
          <Link 
            href="/login" 
            className="bg-gradient-to-r from-[#14B8A6] to-[#0F766E] text-white px-8 py-2.5 rounded-2xl font-bold text-sm hover:shadow-xl hover:shadow-[#14B8A6]/20 transition-all duration-300 transform hover:-translate-y-0.5"
          >
            Login
          </Link>
        </motion.div>

        {/* Mobile Menu Button */}
        <motion.button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-xl hover:bg-gray-100 transition-all duration-300"
          whileTap={{ scale: 0.9 }}
        >
          {mobileMenuOpen ? <X size={24} className="text-gray-700" /> : <Menu size={24} className="text-gray-700" />}
        </motion.button>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="absolute top-full left-0 right-0 mt-3 bg-white/95 backdrop-blur-xl rounded-xl shadow-2xl border border-gray-100 p-6 lg:hidden"
            >
              <div className="space-y-4">
                {['Features', 'How It Works', 'Security', 'Testimonials'].map((item, index) => (
                  <motion.button
                    key={item}
                    onClick={() => scrollToSection(item.toLowerCase().replace(/ /g, '-'))}
                    className="block w-full text-left text-gray-600 hover:text-[#14B8A6] font-semibold transition-all duration-300 px-3 py-2 rounded-xl hover:bg-[#14B8A6]/5"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    {item}
                  </motion.button>
                ))}
                <hr className="border-gray-100" />
                <Link 
                  href="/login" 
                  className="block bg-gradient-to-r from-[#14B8A6] to-[#0F766E] text-white px-6 py-3 rounded-xl font-bold text-center hover:shadow-xl transition-all duration-300"
                >
                  Login
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Hero Section */}
      <motion.section 
        style={{ opacity, scale }}
        className="relative pt-40 pb-20 px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center relative z-10">
          <motion.div 
            className="inline-flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-[#14B8A6]/10 to-blue-50 text-[#14B8A6] rounded-full text-xs font-black uppercase tracking-[0.2em] mb-8 border border-[#14B8A6]/20 shadow-sm"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            whileHover={{ scale: 1.05 }}
          >
            <motion.span
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              <Sparkles size={14} />
            </motion.span>
            Scan. Connect. Protect.
          </motion.div>

          <motion.h1 
            className="text-5xl md:text-7xl lg:text-8xl font-black text-gray-900 leading-[0.95] tracking-tighter mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8, type: "spring" }}
          >
            The Digital Identity
            <br />
            <span className="block mt-2 tracking-normal text-3xl md:text-5xl lg:text-6xl bg-gradient-to-r from-[#14B8A6] to-[#0F766E] bg-clip-text text-transparent">
    For <AnimatedText />
  </span>
          </motion.h1>

          <motion.p 
            className="max-w-2xl text-lg md:text-xl text-gray-500 font-medium leading-relaxed mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            QR-powered vehicle identification that enables secure communication,
            instant assistance, and smarter vehicle management.
          </motion.p>

          <motion.div 
            className="flex flex-col sm:flex-row items-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link 
                href="/login" 
                className="group flex items-center gap-3 bg-gradient-to-r from-[#14B8A6] to-[#0F766E] text-white px-10 py-4 rounded-2xl font-bold text-lg hover:shadow-2xl hover:shadow-[#14B8A6]/25 transition-all duration-300"
              >
                 Join Qrrakshak
                <motion.span
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <ArrowRight size={20} />
                </motion.span>
              </Link>
            </motion.div>
            
          </motion.div>

          <motion.div 
            className="flex items-center mt-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
          >
            <div className="flex -space-x-3">
              {icons.map((Icon, i) => (
                <motion.div
                  key={i}
                  className="w-12 h-12 rounded-full border-4 border-white bg-gradient-to-br from-teal-500 to-emerald-600 flex items-center justify-center shadow-lg"
                  initial={{ opacity: 0, scale: 0, rotate: -180 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={{ delay: 1 + i * 0.1, type: "spring", stiffness: 200 }}
                  whileHover={{ scale: 1.2, rotate: 360 }}
                >
                  <Icon className="w-5 h-5 text-white" />
                </motion.div>
              ))}
            </div>
            <motion.div 
              className="ml-6 text-left"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.4 }}
            >
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map(i => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1.5 + i * 0.05 }}
                    whileHover={{ scale: 1.2, rotate: 15 }}
                  >
                    <Star size={16} className="fill-yellow-400 text-yellow-400" />
                  </motion.div>
                ))}
              </div>
              <p className="text-sm font-semibold text-gray-500">Trusted by 10,000+ users</p>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* Quick Stats */}
      <motion.section 
        className="max-w-6xl mx-auto px-6 mb-20"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <motion.div 
              key={i} 
              className="group bg-white/80 backdrop-blur-sm p-6 rounded-2xl text-center hover:shadow-2xl transition-all duration-300 border border-white/50 hover:-translate-y-1"
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <div className="flex items-center justify-center gap-2 text-[#14B8A6] mb-2">
                <motion.div
                  animate={pulseAnimation}
                >
                  {stat.icon}
                </motion.div>
                <motion.p 
                  className="text-2xl font-black text-gray-900"
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                >
                  {stat.value}
                </motion.p>
              </div>
              <p className="text-xs font-semibold uppercase text-gray-500 tracking-wider">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Features Section */}
      <motion.section 
        id="features" 
        className="max-w-7xl mx-auto px-6 py-20"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        <div className="text-center mb-16">
          <motion.div 
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#14B8A6]/10 rounded-full text-[#14B8A6] text-xs font-bold uppercase tracking-wider mb-4"
            variants={itemVariants}
          >
            <Zap size={14} /> Key Features
          </motion.div>
          <motion.h2 
            className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight mb-4"
            variants={itemVariants}
          >
            Protect More Than A Vehicle. <br />
            Protect Peace Of Mind.
          </motion.h2>
          <motion.p 
            className="text-gray-500 font-medium max-w-xl mx-auto text-lg"
            variants={itemVariants}
          >
            A secure QR-powered platform that connects people, vehicles,
            and emergency contacts when it matters most.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feat, i) => (
            <motion.div 
              key={i} 
              className="group bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 cursor-pointer"
              variants={itemVariants}
              whileHover={{ y: -10, transition: { type: "spring", stiffness: 300 } }}
              onMouseEnter={() => setActiveFeature(i)}
              onMouseLeave={() => setActiveFeature(0)}
            >
              <motion.div 
                className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-all duration-500 ${feat.bgColor}`}
                animate={{ scale: activeFeature === i ? 1.1 : 1 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <div className={`${feat.iconColor}`}>{feat.icon}</div>
              </motion.div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{feat.title}</h3>
              <p className="text-gray-600 font-medium leading-relaxed">{feat.desc}</p>
              <motion.div 
                className={`mt-6 h-1 rounded-full bg-gradient-to-r ${feat.color}`}
                initial={{ width: "3rem" }}
                whileHover={{ width: "100%" }}
                transition={{ duration: 0.3 }}
              />
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* How It Works */}
      <motion.section 
        id="how-it-works" 
        className="bg-gradient-to-br from-gray-50 to-blue-50/50 py-24"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <motion.div 
              className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#14B8A6]/10 rounded-full text-[#14B8A6] text-xs font-bold uppercase tracking-wider mb-4"
              variants={itemVariants}
            >
              <Smartphone size={14} /> Simple Process
            </motion.div>
            <motion.h2 
              className="text-4xl font-black text-gray-900"
              variants={itemVariants}
            >
              How Qrrakshak Works
            </motion.h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Connecting Line */}
            <motion.div 
              className="hidden md:block absolute top-16 left-1/3 right-1/3 h-1 bg-gradient-to-r from-[#14B8A6]/20 via-[#14B8A6] to-[#14B8A6]/20"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.5 }}
            />
            
            {[
              { 
                step: "1", 
                title: "Create Digital Identity",
                desc: "Assign a secure QR-powered identity to your vehicle.",
                icon: <QrCode className="w-6 h-6" />
              },
              { 
                step: "2", 
                title: "Enable Smart Communication", 
                desc: "Anyone can securely reach you without seeing your personal details.",
                icon: <Phone className="w-6 h-6" />
              },
              { 
                step: "3", 
                title: "Stay Protected 24/7", 
                desc: "Receive alerts, emergency requests, and vehicle-related notifications in real time.",
                icon: <Shield className="w-6 h-6" />
              }
            ].map((item, i) => (
              <motion.div 
                key={i} 
                className="relative z-10 space-y-4 text-center group"
                variants={itemVariants}
                whileHover={{ y: -5 }}
              >
                <motion.div 
                  className="w-20 h-20 bg-gradient-to-br from-[#14B8A6] to-[#0F766E] text-white rounded-2xl flex items-center justify-center mx-auto shadow-xl shadow-[#14B8A6]/20 group-hover:shadow-2xl group-hover:shadow-[#14B8A6]/30 transition-all duration-300"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  {item.icon}
                </motion.div>
                <motion.div 
                  className="absolute -top-2 left-1/2 -translate-x-1/2 w-8 h-8 bg-white rounded-full flex items-center justify-center text-sm font-black text-[#14B8A6] shadow-lg"
                  whileHover={{ scale: 1.2 }}
                >
                  {item.step}
                </motion.div>
                <h3 className="text-xl font-bold text-gray-900 mt-4">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Security Section */}
      <motion.section 
        id="security" 
        className="py-24"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <motion.div 
              className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#14B8A6]/10 rounded-full text-[#14B8A6] text-xs font-bold uppercase tracking-wider mb-4"
              variants={itemVariants}
            >
              <Lock size={14} /> Bank-Level Security
            </motion.div>
            <motion.h2 
              className="text-4xl font-black text-gray-900"
              variants={itemVariants}
            >
              Your Data is Safe With Us
            </motion.h2>
          </div>
          <motion.div 
            className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-2xl border border-white/50"
            variants={itemVariants}
            whileHover={{ boxShadow: "0 25px 50px -12px rgba(20, 184, 166, 0.25)" }}
          >
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {securityFeatures.map((item, i) => (
                    <motion.div 
                      key={i} 
                      className="flex items-start gap-3 p-3 rounded-xl hover:bg-[#14B8A6]/5 transition-all duration-300"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.05 }}
                      whileHover={{ x: 5 }}
                    >
                      <motion.div
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.5 }}
                      >
                        <CheckCircle2 className="text-[#14B8A6] flex-shrink-0 mt-0.5" size={20} />
                      </motion.div>
                      <span className="font-medium text-gray-700 text-sm">{item}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
              <div className="relative">
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-br from-[#14B8A6]/10 to-blue-100/20 rounded-3xl blur-2xl"
                  animate={floatAnimation}
                />
                <motion.div 
                  className="relative bg-gradient-to-br from-[#14B8A6]/5 to-blue-100/30 rounded-3xl p-8 flex items-center justify-center"
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className="text-center">
                    <motion.div
                      animate={pulseAnimation}
                    >
                      <ShieldCheck size={100} className="text-[#14B8A6] mx-auto mb-4" />
                    </motion.div>
                    <p className="text-sm font-bold text-gray-600">99.9% Privacy Rating</p>
                    <div className="w-48 h-2 bg-gray-200 rounded-full mx-auto mt-2 overflow-hidden">
                      <motion.div 
                        className="h-full bg-gradient-to-r from-[#14B8A6] to-[#0F766E] rounded-full"
                        initial={{ width: 0 }}
                        whileInView={{ width: "99.9%" }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, delay: 0.5 }}
                      />
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Testimonials Section */}
      <motion.section 
        id="testimonials" 
        className="py-24 bg-gradient-to-br from-blue-50/50 to-indigo-50/50"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <motion.div 
              className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#14B8A6]/10 rounded-full text-[#14B8A6] text-xs font-bold uppercase tracking-wider mb-4"
              variants={itemVariants}
            >
              <Heart size={14} /> What Users Say
            </motion.div>
            <motion.h2 
              className="text-4xl font-black text-gray-900"
              variants={itemVariants}
            >
              Trusted by Thousands
            </motion.h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, i) => (
              <motion.div 
                key={i} 
                className="bg-white/80 backdrop-blur-sm p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border border-white/50"
                variants={itemVariants}
                whileHover={{ y: -10, transition: { type: "spring", stiffness: 300 } }}
              >
                <motion.div 
                  className="flex items-center gap-4 mb-4"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <motion.img 
                    src={testimonial.avatar} 
                    alt={testimonial.name} 
                    className="w-14 h-14 rounded-full object-cover border-2 border-[#14B8A6]/20"
                    whileHover={{ scale: 1.1, rotate: 10 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  />
                  <div>
                    <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                </motion.div>
                <p className="text-gray-600 leading-relaxed">"{testimonial.content}"</p>
                <div className="flex items-center gap-1 mt-4">
                  {[1, 2, 3, 4, 5].map(i => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.8 + i * 0.05 }}
                    >
                      <Star size={16} className="fill-yellow-400 text-yellow-400" />
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Final CTA */}
      <motion.section 
        className="py-24 px-6 text-center relative overflow-hidden"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-[#14B8A6]/5 via-transparent to-blue-100/10"></div>
        <motion.div 
          className="absolute -top-40 -right-40 w-80 h-80 bg-[#14B8A6]/10 rounded-full blur-3xl"
          animate={floatAnimation}
        />
        <motion.div 
          className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-200/10 rounded-full blur-3xl"
          animate={{
            y: [0, -15, 0],
            transition: {
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1
            }
          }}
        />
        
        <div className="max-w-4xl mx-auto relative z-10">
          <motion.div 
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/80 backdrop-blur-sm rounded-full text-[#14B8A6] text-xs font-bold uppercase tracking-wider mb-6 shadow-lg"
            variants={itemVariants}
            whileHover={{ scale: 1.05 }}
          >
            <Award size={14} /> Get Started Today
          </motion.div>
          <motion.h2 
            className="text-4xl md:text-6xl font-black text-gray-900 tracking-tight leading-tight mb-6"
            variants={itemVariants}
          >
            Give Your Vehicle A <br /> Digital Identity
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-500 font-medium max-w-2xl mx-auto mb-8"
            variants={itemVariants}
          >
            Enable secure communication, emergency assistance, and privacy-first vehicle protection.
          </motion.p>
          <motion.div
            variants={itemVariants}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link 
              href="/login" 
              className="inline-flex items-center gap-3 bg-gradient-to-r from-[#14B8A6] to-[#0F766E] text-white px-12 py-5 rounded-2xl font-bold text-lg hover:shadow-2xl hover:shadow-[#14B8A6]/25 transition-all duration-300"
            >
              Join Qrrakshak
              <motion.span
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <ArrowRight size={20} />
              </motion.span>
            </Link>
          </motion.div>
        </div>
      </motion.section>

      {/* Footer */}
      <footer className="py-16 px-6 bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <motion.div 
              className="flex items-center gap-3"
              whileHover={{ scale: 1.02 }}
            >
              <div className="bg-gradient-to-br from-[#14B8A6] to-[#0F766E] p-2 rounded-xl">
                <ShieldCheck className="text-white w-5 h-5" />
              </div>
              <span className="font-black text-xl tracking-tight text-white">Qrrakshak</span>
            </motion.div>
            
            <div className="flex flex-wrap justify-center gap-6 text-sm font-medium">
              {['Privacy', 'Terms', 'Support'].map((item, i) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link 
                    href={`/${item.toLowerCase()}`} 
                    className="text-gray-400 hover:text-[#14B8A6] transition-all duration-300"
                  >
                    {item}
                  </Link>
                </motion.div>
              ))}
            </div>
            
            <div className="flex items-center gap-4">
              {['twitter', 'linkedin', 'github'].map((social, i) => (
                <motion.div
                  key={social}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.05 }}
                  whileHover={{ y: -5, scale: 1.1 }}
                >
                  <Link 
                    href="#" 
                    className="text-gray-400 hover:text-[#14B8A6] transition-all duration-300"
                  >
                    <div className="w-10 h-10 bg-gray-800 rounded-xl flex items-center justify-center hover:bg-gray-700 transition-all duration-300">
                      <span className="text-sm font-bold">{social[0].toUpperCase()}</span>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
          
          <div className="mt-8 pt-8 border-t border-gray-800 text-center">
            <p className="text-sm text-gray-500">
              © {new Date().getFullYear()} Qrrakshak. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.6s ease-out forwards;
        }
        
        .animate-slideDown {
          animation: slideDown 0.3s ease-out forwards;
        }
        
        .delay-1000 {
          animation-delay: 1s;
        }
        
        .delay-2000 {
          animation-delay: 2s;
        }
      `}</style>
    </div>
  );
}