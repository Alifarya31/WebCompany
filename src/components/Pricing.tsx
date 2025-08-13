"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Check, Star, MessageCircle, ArrowRight } from "lucide-react";
import { PACKAGES, COMPANY_INFO } from "@/lib/constants";
import { generateWhatsAppUrl } from "@/lib/utils";

export default function Pricing() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const handleGetStarted = (packageName: string) => {
    const message = `Hi! I am interested in the ${packageName}. Can you provide more details about this package?`;
    const whatsappUrl = generateWhatsAppUrl(COMPANY_INFO.whatsapp, message);
    window.open(whatsappUrl, "_blank");
  };

  return (
    <section id="pricing" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Transparent <span className="text-gradient">Pricing</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Choose the package that best fits your business needs. All packages
            include professional design, responsive development, and ongoing
            support.
          </p>
        </motion.div>

        {/* Add extra top margin for the pricing cards to accommodate the Most Popular badge */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16 pt-8">
          {PACKAGES.map((pkg, index) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`
                relative bg-white rounded-2xl shadow-soft p-8 transition-all duration-300
                hover:shadow-strong hover:-translate-y-2 border border-gray-100
                ${
                  pkg.popular
                    ? "ring-2 ring-blue-500 ring-opacity-50 scale-105"
                    : ""
                }                
              `}
            >
              {pkg.popular && (
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 z-20">
                  <div className="flex items-center bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg whitespace-nowrap">
                    <Star className="mr-1 fill-current" size={16} />
                    Most Popular
                  </div>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {pkg.name}
                </h3>
                <p className="text-gray-600 mb-4">{pkg.description}</p>
                <div className="mb-4">
                  <span className="text-4xl font-bold text-blue-600">
                    {pkg.price}
                  </span>
                </div>
                <div className="text-sm text-gray-500">
                  Duration: {pkg.duration}
                </div>
              </div>

              <div className="space-y-4 mb-8">
                {pkg.features.map((feature, featureIndex) => (
                  <div
                    key={featureIndex}
                    className="flex items-center space-x-3"
                  >
                    <div className="flex-shrink-0">
                      <Check
                        className="text-blue-600 bg-blue-50 rounded-full p-1"
                        size={20}
                      />
                    </div>
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>

              <motion.button
                className={`
                  w-full py-4 px-6 rounded-xl font-medium transition-all duration-300 
                  flex items-center justify-center group
                  ${
                    pkg.popular
                      ? "bg-blue-600 text-white hover:bg-blue-700 shadow-lg"
                      : "bg-blue-600 text-white hover:bg-blue-700 shadow-md"
                  }
                `}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleGetStarted(pkg.name)}
              >
                <MessageCircle className="mr-2" size={18} />
                Get Started
                <ArrowRight
                  className="ml-2 group-hover:translate-x-1 transition-transform"
                  size={16}
                />
              </motion.button>
            </motion.div>
          ))}
        </div>

        {/* Custom Package */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="bg-white rounded-2xl shadow-soft p-8 md:p-12 text-center mb-16"
        >
          <h3 className="text-3xl font-bold text-gray-900 mb-4">
            Need Something Different?
          </h3>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Every business is unique. If our standard packages don't quite fit
            your needs, we are happy to create a custom solution tailored
            specifically for your requirements.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              className="px-8 py-4 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors inline-flex items-center justify-center shadow-md hover:shadow-lg"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                const message =
                  "Hi! I am interested in a custom web development package. Can we discuss my specific requirements?";
                const whatsappUrl = generateWhatsAppUrl(
                  COMPANY_INFO.whatsapp,
                  message
                );
                window.open(whatsappUrl, "_blank");
              }}
            >
              <MessageCircle className="mr-2" size={18} />
              Request Custom Quote
            </motion.button>
            <motion.button
              className="px-8 py-4 bg-transparent border-2 border-blue-600 text-blue-600 rounded-xl font-medium hover:bg-blue-600 hover:text-white transition-colors shadow-md hover:shadow-lg"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Contact Us
            </motion.button>
          </div>
        </motion.div>

        {/* FAQ Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Have questions about our packages? Here are the most common
              questions and answers to help you make the right decision.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                question: "What is included in the support period?",
                answer:
                  "Our support includes bug fixes, content updates, security monitoring, and technical assistance. We are here to help ensure your website runs smoothly.",
              },
              {
                question: "Can I upgrade my package later?",
                answer:
                  "Absolutely! You can upgrade your package at any time. We will work with you to add new features and functionality as your business grows.",
              },
              {
                question: "Do you provide hosting and domain services?",
                answer:
                  "Yes, we can help you with domain registration and provide hosting recommendations. We work with reliable hosting providers to ensure optimal performance.",
              },
              {
                question: "How long does it take to complete a project?",
                answer:
                  "Project timelines vary by package complexity. Starter packages typically take 2-3 weeks, while Enterprise packages may take 4-6 weeks to ensure quality delivery.",
              },
              {
                question: "What if I need changes after the website is live?",
                answer:
                  "Minor changes are included in your support period. Major changes or new features can be added through our maintenance packages or as separate projects.",
              },
              {
                question: "Do you offer payment plans?",
                answer:
                  "Yes, we offer flexible payment plans for larger projects. Contact us to discuss payment options that work best for your budget and timeline.",
              },
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-soft"
              >
                <h4 className="font-semibold text-gray-900 mb-3">
                  {faq.question}
                </h4>
                <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Value Proposition */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-16 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 rounded-2xl p-8 md:p-12"
        >
          <div className="text-center mb-10">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Why Our Pricing is Worth It
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We believe in providing exceptional value. Here is what you get
              with every package:
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Professional Design",
                description: "Custom designs that reflect your brand",
                icon: "🎨",
              },
              {
                title: "Modern Technology",
                description: "Built with the latest web technologies",
                icon: "⚡",
              },
              {
                title: "SEO Ready",
                description: "Optimized for search engines from day one",
                icon: "🚀",
              },
              {
                title: "Ongoing Support",
                description: "We are here to help long after launch",
                icon: "🛠️",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: 1.2 + index * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-soft text-center"
              >
                <div className="text-3xl mb-3">{item.icon}</div>
                <h4 className="font-semibold text-gray-900 mb-2">
                  {item.title}
                </h4>
                <p className="text-gray-600 text-sm">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
