"use client";

import Link from "next/link";
import { motion, Variants } from "framer-motion";
import {
  ShieldCheck,
  Lock,
  Eye,
  Database,
  Users,
  Mail,
  Clock,
  CheckCircle2,
  ArrowLeft,
  Globe,
  Server,
  Smartphone,
  Shield,
  UserCheck,
} from "lucide-react";
import { useState, useEffect } from "react";

export default function PrivacyPage() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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

  const sections = [
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Our Commitment to Privacy",
      content: "At Qrrakshak, we take your privacy seriously. We are committed to protecting your personal information and being transparent about how we collect, use, and safeguard your data. Our platform is designed with privacy-first principles, ensuring you have full control over your information."
    },
    {
      icon: <Database className="w-6 h-6" />,
      title: "Information We Collect",
      content: "We collect minimal information necessary to provide our services:",
      bulletPoints: [
        "Vehicle identification details (VIN, make, model, year)",
        "Contact information (email address, phone number)",
        "Emergency contact preferences",
        "QR code scan data (timestamp, location if provided)",
        "Usage analytics to improve our service"
      ]
    },
    {
      icon: <Eye className="w-6 h-6" />,
      title: "How We Use Your Information",
      content: "Your information is used exclusively to:",
      bulletPoints: [
        "Generate and manage your vehicle's digital identity",
        "Enable secure emergency communications",
        "Send important notifications and alerts",
        "Improve our platform's functionality and user experience",
        "Comply with legal obligations and security requirements"
      ]
    },
    {
      icon: <Lock className="w-6 h-6" />,
      title: "Data Protection Measures",
      content: "We implement industry-standard security measures:",
      bulletPoints: [
        "End-to-end encryption for all communications",
        "Zero-knowledge architecture - we never store sensitive personal data",
        "Regular security audits and penetration testing",
        "GDPR and CCPA compliance",
        "Access controls and authentication protocols"
      ]
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Data Sharing & Third Parties",
      content: "We do not sell your personal data. We share information only:",
      bulletPoints: [
        "With your explicit consent",
        "As required by law or legal proceedings",
        "With service providers who assist our operations (under strict confidentiality)",
        "To protect the rights and safety of Qrrakshak users"
      ]
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Data Retention",
      content: "We retain your data only as long as necessary:",
      bulletPoints: [
        "Active user data: Until you delete your account",
        "QR scan history: Up to 12 months for security purposes",
        "Encrypted backups: Retained for up to 6 months",
        "You may request deletion at any time"
      ]
    },
    {
      icon: <UserCheck className="w-6 h-6" />,
      title: "Your Rights",
      content: "You have the following rights regarding your data:",
      bulletPoints: [
        "Right to access your personal data",
        "Right to rectify inaccurate information",
        "Right to delete your account and data",
        "Right to restrict or object to processing",
        "Right to data portability",
        "Right to withdraw consent at any time"
      ]
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Contact Our Privacy Team",
      content: "For privacy-related questions or concerns:",
      bulletPoints: [
        "Email: privacy@qrrakshak.com",
        "Response time: Within 48 hours",
        "Address: Qrrakshak Privacy Office, 123 Digital Lane, Tech City"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50/30">
      {/* Animated Background */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <motion.div 
          className="absolute top-0 -left-4 w-72 h-72 bg-[#14B8A6]/10 rounded-full blur-3xl"
          animate={{
            y: [0, -10, 0],
            transition: { duration: 4, repeat: Infinity, ease: "easeInOut" }
          }}
        />
        <motion.div 
          className="absolute bottom-0 right-0 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl"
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
          href="/"
          className="flex items-center gap-2 text-gray-600 hover:text-[#14B8A6] transition-all duration-300 font-semibold"
        >
          <ArrowLeft size={20} />
          <span>Back to Home</span>
        </Link>
      </motion.nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-[#14B8A6]/10 to-blue-50 text-[#14B8A6] rounded-full text-xs font-black uppercase tracking-[0.2em] mb-6 border border-[#14B8A6]/20 shadow-sm">
              <Lock size={14} /> Privacy Policy
            </div>
            <h1 className="text-5xl md:text-6xl font-black text-gray-900 tracking-tight mb-4">
              Your Privacy Matters
            </h1>
            <p className="text-xl text-gray-500 max-w-2xl mx-auto">
              Learn how we protect your data and ensure your privacy when using Qrrakshak.
            </p>
            
            <motion.div 
              className="flex items-center justify-center gap-6 mt-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <div className="flex items-center gap-2">
                <CheckCircle2 className="text-[#14B8A6] w-5 h-5" />
                <span className="text-sm font-semibold text-gray-600">GDPR Compliant</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="text-[#14B8A6] w-5 h-5" />
                <span className="text-sm font-semibold text-gray-600">CCPA Compliant</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="text-[#14B8A6] w-5 h-5" />
                <span className="text-sm font-semibold text-gray-600">Encrypted</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Last Updated */}
          <motion.div 
            className="text-center mt-12 p-4 bg-white/60 backdrop-blur-sm rounded-2xl border border-gray-100"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <p className="text-sm text-gray-500">
              <Clock size={16} className="inline mr-2" />
              Last Updated: June 18, 2026
            </p>
          </motion.div>
        </div>
      </section>

      {/* Privacy Sections */}
      <motion.section 
        className="max-w-4xl mx-auto px-6 pb-20"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="space-y-8">
          {sections.map((section, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-white/80 backdrop-blur-sm p-8 rounded-3xl shadow-lg border border-white/50 hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#14B8A6]/10 to-[#0F766E]/10 rounded-2xl flex items-center justify-center text-[#14B8A6]">
                    {section.icon}
                  </div>
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-gray-900 mb-3">{section.title}</h2>
                  <p className="text-gray-600 leading-relaxed mb-4">{section.content}</p>
                  {section.bulletPoints && (
                    <ul className="space-y-2">
                      {section.bulletPoints.map((point, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.05 }}
                          className="flex items-start gap-3 text-gray-600"
                        >
                          <CheckCircle2 size={18} className="text-[#14B8A6] flex-shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </motion.li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Compliance Badges */}
        <motion.div 
          className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {[
            { icon: <Globe className="w-5 h-5" />, label: "GDPR Compliant" },
            { icon: <Shield className="w-5 h-5" />, label: "CCPA Compliant" },
            { icon: <Server className="w-5 h-5" />, label: "ISO 27001" },
            { icon: <Smartphone className="w-5 h-5" />, label: "App Store Safe" }
          ].map((badge, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              className="bg-white/80 backdrop-blur-sm p-4 rounded-2xl text-center border border-white/50 hover:shadow-lg transition-all duration-300"
            >
              <div className="text-[#14B8A6] flex justify-center mb-2">{badge.icon}</div>
              <p className="text-sm font-bold text-gray-700">{badge.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Contact Section */}
        <motion.div 
          className="mt-12 bg-gradient-to-r from-[#14B8A6]/5 to-blue-50/50 rounded-3xl p-8 border border-[#14B8A6]/10"
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="text-center">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Questions About Privacy?</h3>
            <p className="text-gray-600 mb-4">
              We&apos;re here to help. Contact our privacy team for any concerns.
            </p>
            <Link 
              href="mailto:privacy@qrrakshak.com"
              className="inline-flex items-center gap-2 bg-[#14B8A6] text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg hover:shadow-[#14B8A6]/20 transition-all duration-300"
            >
              <Mail size={20} />
              privacy@qrrakshak.com
            </Link>
          </div>
        </motion.div>
      </motion.section>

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