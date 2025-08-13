"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  ArrowUp,
  ExternalLink,
  Heart,
} from "lucide-react";
import { COMPANY_INFO, NAVIGATION, SOCIAL_LINKS } from "@/lib/constants";
import { generateWhatsAppUrl, scrollToElement } from "@/lib/utils";

export default function Footer() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const services = [
    "Company Profile Website",
    "E-commerce Development",
    "Landing Pages",
    "Web Applications",
    "Website Maintenance",
    "Domain & Hosting",
  ];

  const quickLinks = [
    { name: "About Us", href: "#about" },
    { name: "Our Services", href: "#services" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "Pricing", href: "#pricing" },
    { name: "Contact", href: "#contact" },
    { name: "Free Consultation", href: "#contact" },
  ];

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer */}
      <div className="py-16 border-b border-gray-800">
        <div className="container mx-auto px-4">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="grid lg:grid-cols-4 md:grid-cols-2 gap-12"
          >
            {/* Company Info */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <h3 className="text-2xl font-bold mb-4">
                  <span className="text-gradient">
                    PT. Inti Aryatama Mandiri
                  </span>
                </h3>
                <p className="text-gray-300 mb-6 leading-relaxed">
                  Professional web development and IT solutions company
                  dedicated to helping businesses establish a strong digital
                  presence through modern, responsive, and high-performing
                  websites.
                </p>

                <div className="space-y-3 mb-6">
                  <div className="flex items-start space-x-3">
                    <MapPin
                      className="text-primary-400 mt-1 flex-shrink-0"
                      size={18}
                    />
                    <span className="text-gray-300 text-sm">
                      {COMPANY_INFO.address}
                    </span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Phone
                      className="text-primary-400 flex-shrink-0"
                      size={18}
                    />
                    <a
                      href={`tel:${COMPANY_INFO.phone}`}
                      className="text-gray-300 hover:text-primary-400 transition-colors text-sm"
                    >
                      {COMPANY_INFO.phone}
                    </a>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Mail
                      className="text-primary-400 flex-shrink-0"
                      size={18}
                    />
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="text-gray-300 hover:text-primary-400 transition-colors text-sm"
                    >
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </div>

                {/* Social Links */}
                <div className="flex space-x-4">
                  {[
                    {
                      name: "WhatsApp",
                      action: () => {
                        const message =
                          "Hi! I found your website and I'm interested in your web development services.";
                        window.open(
                          generateWhatsAppUrl(COMPANY_INFO.whatsapp, message),
                          "_blank"
                        );
                      },
                      icon: MessageCircle,
                      bgColor: "bg-green-600 hover:bg-green-700",
                    },
                    {
                      name: "Email",
                      action: () =>
                        window.open(`mailto:${COMPANY_INFO.email}`, "_blank"),
                      icon: Mail,
                      bgColor: "bg-blue-600 hover:bg-blue-700",
                    },
                    {
                      name: "Phone",
                      action: () =>
                        window.open(`tel:${COMPANY_INFO.phone}`, "_blank"),
                      icon: Phone,
                      bgColor: "bg-primary-600 hover:bg-primary-700",
                    },
                  ].map((social, index) => {
                    const Icon = social.icon;
                    return (
                      <motion.button
                        key={social.name}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                        onClick={social.action}
                        className={`
                          w-10 h-10 ${social.bgColor} rounded-full flex items-center justify-center 
                          transition-all duration-300 hover:scale-110
                        `}
                        whileHover={{ y: -2 }}
                      >
                        <Icon size={18} />
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>
            </div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
              <ul className="space-y-3">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <button
                      onClick={() => scrollToElement(link.href, 80)}
                      className="text-gray-300 hover:text-primary-400 transition-colors text-sm hover:translate-x-1 transform duration-200 inline-block"
                    >
                      {link.name}
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Services */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <h4 className="text-lg font-semibold mb-6">Our Services</h4>
              <ul className="space-y-3">
                {services.map((service, index) => (
                  <li key={index}>
                    <button
                      onClick={() => scrollToElement("#services", 80)}
                      className="text-gray-300 hover:text-primary-400 transition-colors text-sm hover:translate-x-1 transform duration-200 inline-block"
                    >
                      {service}
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* CTA Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="py-12 bg-primary-600"
      >
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Ready to Transform Your Digital Presence?
            </h3>
            <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
              Let's create something amazing together. Contact us today for a
              free consultation and discover how we can help your business grow
              online.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                className="px-8 py-4 bg-white text-blue-600 rounded-xl font-medium hover:bg-gray-100 transition-colors inline-flex items-center justify-center"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  const message =
                    "Hi! I'm interested in transforming my digital presence. Can we schedule a free consultation?";
                  window.open(
                    generateWhatsAppUrl(COMPANY_INFO.whatsapp, message),
                    "_blank"
                  );
                }}
              >
                <MessageCircle className="mr-2" size={18} />
                Free Consultation
              </motion.button>
              <motion.button
                className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-xl font-medium hover:bg-white hover:text-blue-600 transition-colors"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToElement("#portfolio", 80)}
              >
                View Portfolio
              </motion.button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Bottom Footer */}
      <div className="py-8 bg-gray-800">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0"
          >
            <div className="text-gray-400 text-sm text-center md:text-left">
              <p>
                © {new Date().getFullYear()} PT. Inti Aryatama Mandiri. All
                rights reserved.
              </p>
              <p className="mt-1">
                NPWP: {COMPANY_INFO.npwp} | Made with{" "}
                <Heart className="inline text-red-500" size={14} /> in Indonesia
              </p>
            </div>

            <div className="flex items-center space-x-6">
              <button
                onClick={() => scrollToElement("#about", 80)}
                className="text-gray-400 hover:text-primary-400 transition-colors text-sm"
              >
                Privacy Policy
              </button>
              <button
                onClick={() => scrollToElement("#services", 80)}
                className="text-gray-400 hover:text-primary-400 transition-colors text-sm"
              >
                Terms of Service
              </button>
              <motion.button
                onClick={scrollToTop}
                className="bg-primary-600 hover:bg-primary-700 text-white p-2 rounded-full transition-colors"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <ArrowUp size={18} />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>
    </footer>
  );
}
