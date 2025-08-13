"use client";

import { motion } from "framer-motion";
import { ArrowRight, Code, Smartphone, Zap, MessageCircle } from "lucide-react";
import { COMPANY_INFO } from "@/lib/constants";
import { generateWhatsAppUrl } from "@/lib/utils";

const floatingElements = [
  { icon: Code, text: "Modern Code", delay: 0 },
  { icon: Smartphone, text: "Responsive", delay: 0.3 },
  { icon: Zap, text: "Fast Loading", delay: 0.6 },
];

export default function Hero() {
  const whatsappMessage = `Hi! I'm interested in your web development services. Can you tell me more about your offerings?`;
  const whatsappUrl = generateWhatsAppUrl(
    COMPANY_INFO.whatsapp,
    whatsappMessage
  );

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500 via-indigo-600 to-purple-700">
        <div className="absolute inset-0 bg-white/5" />{" "}
        {/* tipis saja biar warna tetap terlihat */}
      </div>

      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            backgroundPosition: ["0% 0%", "100% 100%"],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: "reverse",
          }}
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-screen py-20">
          {/* Content */}
          <div className="text-white">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.h1
                className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.2 }}
              >
                Transform Your Business with{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-white">
                  Professional Websites
                </span>
              </motion.h1>

              <motion.p
                className="text-xl md:text-2xl text-blue-100 mb-8 leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                We create modern, responsive, and SEO-optimized websites that
                help your business grow and succeed in the digital world.
              </motion.p>

              <motion.div
                className="flex flex-col sm:flex-row gap-4 mb-12"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                <motion.a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-8 py-4 bg-white text-blue-700 font-semibold rounded-full hover:bg-blue-50 transition-all duration-300 group"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <MessageCircle
                    className="mr-2 group-hover:animate-bounce"
                    size={20}
                  />
                  Get Free Consultation
                  <ArrowRight
                    className="ml-2 group-hover:translate-x-1 transition-transform"
                    size={20}
                  />
                </motion.a>

                <motion.button
                  onClick={() =>
                    document
                      .getElementById("portfolio")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="inline-flex items-center justify-center px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-full hover:bg-white hover:text-blue-700 transition-all duration-300"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  View Our Work
                </motion.button>
              </motion.div>

              {/* Stats */}
              <motion.div
                className="grid grid-cols-3 gap-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
              >
                {[
                  { number: "100+", label: "Projects Completed" },
                  { number: "50+", label: "Happy Clients" },
                  { number: "3+", label: "Years Experience" },
                ].map((stat, index) => (
                  <div key={index} className="text-center">
                    <motion.div
                      className="text-2xl md:text-3xl font-bold text-white mb-1"
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.6, delay: 1 + index * 0.1 }}
                    >
                      {stat.number}
                    </motion.div>
                    <div className="text-blue-200 text-sm">{stat.label}</div>
                  </div>
                ))}
              </motion.div>
            </motion.div>
          </div>

          {/* Floating Elements */}
          <div className="relative hidden lg:block">
            <motion.div
              className="relative w-full h-96"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
            >
              {floatingElements.map((element, index) => {
                const Icon = element.icon;
                const positions = [
                  { top: "10%", left: "20%" },
                  { top: "50%", right: "10%" },
                  { bottom: "20%", left: "30%" },
                ];

                return (
                  <motion.div
                    key={index}
                    className="absolute bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 text-white text-center shadow-2xl"
                    style={positions[index]}
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.8,
                      delay: element.delay + 1,
                      type: "spring",
                      stiffness: 100,
                    }}
                    whileHover={{ scale: 1.1, y: -10 }}
                  >
                    <motion.div
                      animate={{ y: [0, -10, 0] }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: element.delay,
                      }}
                    >
                      <Icon size={32} className="mx-auto mb-2" />
                      <p className="font-medium">{element.text}</p>
                    </motion.div>
                  </motion.div>
                );
              })}

              {/* Central Glow */}
              <motion.div
                className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-white/10 rounded-full"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.6, 0.3],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <motion.div
            className="w-1 h-3 bg-white rounded-full mt-2"
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
}
