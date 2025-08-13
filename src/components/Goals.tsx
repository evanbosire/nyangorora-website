"use client";

import { motion } from 'framer-motion';
import { FaChartLine, FaGlobeAfrica, FaIndustry, FaRecycle } from 'react-icons/fa';

export default function Goals() {
  const goals = [
    {
      icon: <FaChartLine className="text-3xl text-primary" />,
      title: "Sustainable Income",
      description: "Improve and sustain income while maintaining low cost production",
      delay: 0.1
    },
    {
      icon: <FaGlobeAfrica className="text-3xl text-primary" />,
      title: "Market Expansion",
      description: "Increase distribution to East Africa and Middle East markets",
      delay: 0.2
    },
    {
      icon: <FaIndustry className="text-3xl text-primary" />,
      title: "Production Growth",
      description: "Expand production capacity with new facilities and equipment",
      delay: 0.3
    },
    {
      icon: <FaRecycle className="text-3xl text-primary" />,
      title: "Circular Economy",
      description: "Minimize waste and create valuable byproducts from banana production",
      delay: 0.4
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: false }}
        >
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Our <span className="text-primary">Strategic Goals</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Driving sustainable growth in Kenya's banana value chain
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {goals.map((goal, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: goal.delay }}
              viewport={{ once: false }}
              className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-all"
            >
              <div className="flex justify-center mb-4">
                {goal.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3 text-center">
                {goal.title}
              </h3>
              <p className="text-gray-600 text-center">
                {goal.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}