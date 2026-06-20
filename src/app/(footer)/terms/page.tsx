"use client";

import Link from "next/link";
import { motion, Variants } from "framer-motion";
import {
  ShieldCheck,
  FileText,
  CheckCircle,
  AlertTriangle,
  Users,
  Scale,
  Clock,
  ArrowLeft,
  Globe,
  Lock,
  UserCheck,
  Mail,
  Phone,
  Calendar,
  Heart,
} from "lucide-react";
import { useState, useEffect } from "react";

export default function TermsPage() {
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

  const termsSections = [
    {
      icon: <Scale className="w-6 h-6" />,
      title: "Agreement to Terms",
      content: "By using Qrrakshak, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our platform. We may update these terms periodically, and continued use constitutes acceptance of the updated terms."
    },
    {
      icon: <UserCheck className="w-6 h-6" />,
      title: "User Accounts",
      content: "To use Qrrakshak, you must:",
      bulletPoints: [
        "Be at least 18 years of age",
        "Provide accurate and complete registration information",
        "Maintain the security of your account credentials",
        "Promptly update any changes to your information",
        "Be solely responsible for all activities under your account"
      ]
    },
    {
      icon: <ShieldCheck className="w-6 h-6" />,
      title: "Platform Usage",
      content: "Qrrakshak provides vehicle identity and communication services. You agree to:",
      bulletPoints: [
        "Use the platform only for its intended purposes",
        "Not misuse or abuse the QR code system",
        "Respect the privacy and rights of other users",
        "Not use the platform for any illegal or unauthorized purpose",
        "Not attempt to bypass or circumvent any security measures"
      ]
    },
    {
      icon: <Lock className="w-6 h-6" />,
      title: "Privacy & Data Protection",
      content: "Your privacy is paramount. We protect your data through:",
      bulletPoints: [
        "End-to-end encryption for all communications",
        "Minimum data collection - only what's necessary",
        "No sale of personal information to third parties",
        "GDPR and CCPA compliance",
        "Right to access, modify, or delete your data"
      ]
    },
    {
      icon: <AlertTriangle className="w-6 h-6" />,
      title: "Emergency Services Disclaimer",
      content: "While Qrrakshak facilitates emergency communication:",
      bulletPoints: [
        "We are not an emergency response service",
        "Always call your local emergency number in life-threatening situations",
        "We cannot guarantee response times from third parties",
        "Emergency features are provided 'as is' without warranties",
        "You acknowledge that delays or failures may occur"
      ]
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: "Intellectual Property",
      content: "All content on Qrrakshak, including:",
      bulletPoints: [
        "The QR code generation system",
        "Platform design and user interface",
        "Trademarks and logos",
        "Software code and algorithms",
        "Documentation and materials"
      ],
      note: "are the exclusive property of Qrrakshak and protected by intellectual property laws."
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "User-Generated Content",
      content: "You retain ownership of content you upload, but grant us:",
      bulletPoints: [
        "A non-exclusive, worldwide license to use your content",
        "The right to display and distribute your content",
        "The ability to use content for service improvement",
        "You are responsible for any content you upload",
        "We reserve the right to remove inappropriate content"
      ]
    },
    {
      icon: <Heart className="w-6 h-6" />,
      title: "Community Standards",
      content: "We foster a safe community. You agree to:",
      bulletPoints: [
        "Treat all users with respect and courtesy",
        "Not harass, abuse, or threaten other users",
        "Not share offensive or harmful content",
        "Report any violations you encounter",
        "Help maintain a positive environment"
      ]
    },
    {
      icon: <Scale className="w-6 h-6" />,
      title: "Limitation of Liability",
      content: "To the maximum extent permitted by law:",
      bulletPoints: [
        "Qrrakshak is provided 'as is' without warranties",
        "We are not liable for indirect or consequential damages",
        "Our total liability is limited to fees paid (if any)",
        "We are not responsible for third-party services or content",
        "Emergency services are provided without guarantee"
      ]
    },
    {
      icon: <FileText className="w-6 h-6" />,
      title: "Termination",
      content: "We reserve the right to terminate or suspend accounts:",
      bulletPoints: [
        "For violation of these terms",
        "For illegal or harmful behavior",
        "For non-payment of fees (if applicable)",
        "At our discretion with reasonable notice",
        "You may terminate your account at any time"
      ]
    },
    {
      icon: <Calendar className="w-6 h-6" />,
      title: "Changes to Terms",
      content: "We may update these terms:",
      bulletPoints: [
        "With notice via email or platform notification",
        "Changes become effective immediately upon posting",
        "Continued use constitutes acceptance",
        "You are responsible for reviewing updates",
        "Significant changes will be highlighted"
      ]
    }
  ];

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
          className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-200/20 rounded-full blur-3xl"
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
              <FileText size={14} /> Terms of Service
            </div>
            <h1 className="text-5xl md:text-6xl font-black text-gray-900 tracking-tight mb-4">
              Terms & Conditions
            </h1>
            <p className="text-xl text-gray-500 max-w-2xl mx-auto">
              Please read these terms carefully before using Qrrakshak.
            </p>
            
            <motion.div 
              className="flex items-center justify-center gap-6 mt-8 flex-wrap"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <div className="flex items-center gap-2 bg-white/60 backdrop-blur-sm px-4 py-2 rounded-full border border-gray-100">
                <CheckCircle className="text-[#14B8A6] w-5 h-5" />
                <span className="text-sm font-semibold text-gray-600">Last Updated: June 2026</span>
              </div>
              <div className="flex items-center gap-2 bg-white/60 backdrop-blur-sm px-4 py-2 rounded-full border border-gray-100">
                <Users className="text-[#14B8A6] w-5 h-5" />
                <span className="text-sm font-semibold text-gray-600">Version 2.1</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Terms Sections */}
      <motion.section 
        className="max-w-4xl mx-auto px-6 pb-20"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="space-y-6">
          {termsSections.map((section, index) => (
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
                    <>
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
                            <CheckCircle size={18} className="text-[#14B8A6] flex-shrink-0 mt-0.5" />
                            <span>{point}</span>
                          </motion.li>
                        ))}
                      </ul>
                      {section.note && (
                        <p className="mt-4 text-sm text-gray-500 italic bg-gray-50 p-4 rounded-xl border border-gray-100">
                          {section.note}
                        </p>
                      )}
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Important Notice */}
        <motion.div 
          className="mt-12 bg-gradient-to-r from-amber-50 to-orange-50/50 rounded-3xl p-8 border border-amber-200/50"
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0">
              <div className="w-12 h-12 bg-amber-100 rounded-2xl flex items-center justify-center text-amber-600">
                <AlertTriangle size={24} />
              </div>
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Important Legal Notice</h3>
              <p className="text-gray-600 leading-relaxed">
                These Terms of Service constitute a legally binding agreement between you and Qrrakshak. 
                By using our platform, you acknowledge that you have read, understood, and agree to be bound by these terms.
                If you are using Qrrakshak on behalf of an organization, you represent that you have the authority to bind that organization.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Contact Section */}
        <motion.div 
          className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {[
            { icon: <Mail className="w-5 h-5" />, label: "Email", value: "legal@qrrakshak.com" },
            { icon: <Phone className="w-5 h-5" />, label: "Support", value: "+1 (555) 123-4567" },
            { icon: <Clock className="w-5 h-5" />, label: "Response Time", value: "24-48 hours" }
          ].map((contact, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              className="bg-white/80 backdrop-blur-sm p-4 rounded-2xl text-center border border-white/50 hover:shadow-lg transition-all duration-300"
            >
              <div className="text-[#14B8A6] flex justify-center mb-2">{contact.icon}</div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{contact.label}</p>
              <p className="text-sm font-bold text-gray-700">{contact.value}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Accept Button */}
        <motion.div 
          className="mt-12 text-center"
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <Link 
            href="/"
            className="inline-flex items-center gap-3 bg-gradient-to-r from-[#14B8A6] to-[#0F766E] text-white px-8 py-4 rounded-2xl font-bold hover:shadow-2xl hover:shadow-[#14B8A6]/20 transition-all duration-300"
          >
            <CheckCircle size={20} />
            I Accept the Terms
          </Link>
          <p className="mt-4 text-sm text-gray-500">
            By continuing, you agree to our Terms of Service and Privacy Policy
          </p>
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