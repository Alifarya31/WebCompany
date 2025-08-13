'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Users, Zap, Smartphone, Search, MessageCircle, DollarSign } from 'lucide-react';
import { WHY_CHOOSE_US } from '@/lib/constants';

const iconMap = {
  Users,
  Zap,
  Smartphone,
  Search,
  MessageCircle,
  DollarSign,
};

export default function WhyChooseUs() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Why Choose <span className="text-gradient">PT. Inti Aryatama Mandiri</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We combine technical expertise with creative design to deliver exceptional 
            web solutions that help your business grow and succeed in the digital landscape.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {WHY_CHOOSE_US.map((item, index) => {
            const Icon = iconMap[item.icon as keyof typeof iconMap];
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group bg-white rounded-2xl shadow-soft p-8 hover:shadow-strong transition-all duration-300 hover:-translate-y-2 border border-gray-100"
              >
                <div className="flex items-center justify-center w-16 h-16 bg-primary-100 rounded-2xl mb-6 group-hover:bg-primary-600 transition-colors duration-300">
                  <Icon className="text-primary-600 group-hover:text-white transition-colors duration-300" size={32} />
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {item.title}
                </h3>

                <p className="text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Additional Benefits */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="bg-gradient-to-br from-primary-50 via-blue-50 to-indigo-50 rounded-2xl p-8 md:p-12 mb-16"
        >
          <div className="text-center mb-10">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              What Makes Us Different
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our approach goes beyond just building websites. We create digital experiences 
              that engage your audience and drive business growth.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Custom Solutions',
                description: 'Every project is tailored to your specific business needs and goals',
                icon: '🎯',
              },
              {
                title: 'Latest Technology',
                description: 'We use cutting-edge tools and frameworks for optimal performance',
                icon: '💻',
              },
              {
                title: 'Agile Development',
                description: 'Fast, iterative development with regular updates and feedback',
                icon: '🚀',
              },
              {
                title: 'Quality Assurance',
                description: 'Rigorous testing ensures bug-free, high-quality deliverables',
                icon: '✅',
              },
              {
                title: 'Ongoing Support',
                description: 'Continuous maintenance and support even after project completion',
                icon: '🛠️',
              },
              {
                title: 'Transparent Process',
                description: 'Clear communication and regular progress updates throughout',
                icon: '📊',
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: 1 + index * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-soft hover:shadow-medium transition-all duration-300 text-center"
              >
                <div className="text-3xl mb-3">{item.icon}</div>
                <h4 className="font-semibold text-gray-900 mb-2">{item.title}</h4>
                <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Technologies */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.4 }}
        >
          <div className="text-center mb-10">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Technologies We Master
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We stay current with the latest technologies and frameworks to deliver 
              modern, efficient, and scalable web solutions.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {[
              { name: 'Next.js', icon: '⚛️' },
              { name: 'React', icon: '⚛️' },
              { name: 'TypeScript', icon: '📝' },
              { name: 'Tailwind CSS', icon: '🎨' },
              { name: 'Node.js', icon: '🟢' },
              { name: 'WordPress', icon: '📝' },
              { name: 'MongoDB', icon: '🍃' },
              { name: 'PostgreSQL', icon: '🐘' },
              { name: 'AWS', icon: '☁️' },
              { name: 'Vercel', icon: '▲' },
              { name: 'Docker', icon: '🐳' },
              { name: 'Git', icon: '📦' },
            ].map((tech, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 1.6 + index * 0.05 }}
                className="bg-white rounded-xl p-4 shadow-soft hover:shadow-medium transition-all duration-300 text-center group hover:-translate-y-1"
              >
                <div className="text-2xl mb-2 group-hover:scale-110 transition-transform duration-300">
                  {tech.icon}
                </div>
                <div className="font-medium text-gray-900 text-sm">{tech.name}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Testimonial Preview */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.8 }}
          className="mt-16 bg-white rounded-2xl shadow-soft p-8 md:p-12 text-center"
        >
          <div className="flex justify-center mb-6">
            <div className="flex space-x-1">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-yellow-400 text-xl">⭐</span>
              ))}
            </div>
          </div>
          <blockquote className="text-xl text-gray-700 mb-6 italic max-w-3xl mx-auto">
            "PT. Inti Aryatama Mandiri delivered exactly what we needed - a professional, 
            fast-loading website that perfectly represents our brand. Their attention to 
            detail and ongoing support has been exceptional."
          </blockquote>
          <div className="text-gray-500">
            <div className="font-medium">Sarah Johnson</div>
            <div className="text-sm">CEO, Digital Solutions Inc.</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}