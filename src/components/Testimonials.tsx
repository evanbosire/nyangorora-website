// "use client";

// import { motion, useAnimation, useInView } from 'framer-motion';
// import { FaQuoteLeft, FaStar } from 'react-icons/fa';
// import { useEffect, useRef, useState } from 'react';

// function AnimatedCounter({ value }: { value: string }) {
//   const [displayValue, setDisplayValue] = useState('0');
//   const controls = useAnimation();
//   const ref = useRef<HTMLSpanElement>(null);
//   const isInView = useInView(ref, { once: true });
//   const suffix = value.replace(/[0-9.]/g, '');
//   const numericValue = parseFloat(value.replace(/[^0-9.]/g, ''));

//   useEffect(() => {
//     if (isInView) {
//       const duration = 2000; // 2 seconds
//       const startTime = Date.now();
      
//       const animate = () => {
//         const elapsed = Date.now() - startTime;
//         const progress = Math.min(elapsed / duration, 1);
//         const currentValue = progress * numericValue;
        
//         if (value.includes('.')) {
//           setDisplayValue(`${currentValue.toFixed(1)}${suffix}`);
//         } else {
//           setDisplayValue(`${Math.floor(currentValue)}${suffix}`);
//         }

//         if (progress < 1) {
//           requestAnimationFrame(animate);
//         }
//       };

//       requestAnimationFrame(animate);
//     }
//   }, [isInView, numericValue, suffix, value]);

//   return (
//     <span ref={ref} className="text-3xl font-bold text-primary mb-2 inline-block">
//       {displayValue}
//     </span>
//   );
// }

// export default function Testimonials() {
//   const testimonials = [
//     {
//       quote: "NBP's banana flour has revolutionized our bakery. The consistent quality and fair pricing have helped us grow our business by 40% this year alone.",
//       author: "Jane Muthoni",
//       role: "Head Baker, Artisan Bread Co.",
//       location: "Nairobi",
//       rating: 5
//     },
//     {
//       quote: "As a smallholder farmer, partnering with Nyangorora Banana Processors has tripled my income. Their sustainable practices ensure my land remains fertile for future generations.",
//       author: "Samuel Ochieng",
//       role: "Banana Farmer",
//       location: "Kisii",
//       rating: 5
//     },
//     {
//       quote: "Our customers can't get enough of NBP's products. The premium quality and unique flavor profile keep them coming back week after week.",
//       author: "Amina Hassan",
//       role: "Owner, Coastal Grocers",
//       location: "Mombasa",
//       rating: 4
//     }
//   ];

//   const container = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: {
//         staggerChildren: 0.2,
//         delayChildren: 0.3
//       }
//     }
//   };

//   const item = {
//     hidden: { y: 50, opacity: 0 },
//     visible: {
//       y: 0,
//       opacity: 1,
//       transition: {
//         type: "spring",
//         stiffness: 100,
//         damping: 10
//       }
//     }
//   };

//   return (
//     <section className="py-20 bg-gradient-to-b from-white to-green-50 overflow-hidden">
//       <div className="container mx-auto px-4">
//         <motion.div 
//           className="text-center mb-16"
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6 }}
//           viewport={{ once: true, margin: "-100px" }}
//         >
//           <h2 className="text-4xl font-bold text-gray-800 mb-4">
//             Voices of <span className="text-primary">Satisfaction</span>
//           </h2>
//           <p className="text-lg text-gray-600 max-w-3xl mx-auto">
//             Discover how Nyangorora Banana Processors is transforming businesses and lives across Kenya
//           </p>
//         </motion.div>
        
//         <motion.div 
//           className="grid grid-cols-1 md:grid-cols-3 gap-8"
//           variants={container}
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true, margin: "-100px" }}
//         >
//           {testimonials.map((testimonial, index) => (
//             <motion.div 
//               key={index}
//               variants={container}
//               whileHover={{ y: -10 }}
//               className="group"
//             >
//               <div className="h-full bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 relative overflow-hidden">
//                 <div className="absolute top-0 right-0 text-green-100 text-7xl -mt-2 -mr-1">
//                   <FaQuoteLeft />
//                 </div>
                
//                 <div className="flex mb-4">
//                   {[...Array(5)].map((_, i) => (
//                     <FaStar 
//                       key={i}
//                       className={`w-5 h-5 ${i < testimonial.rating ? 'text-yellow-400' : 'text-gray-300'}`}
//                     />
//                   ))}
//                 </div>
                
//                 <p className="text-gray-700 text-lg italic mb-6 relative z-10">
//                   "{testimonial.quote}"
//                 </p>
                
//                 <div className="border-t border-gray-100 pt-4">
//                   <p className="font-semibold text-gray-800">{testimonial.author}</p>
//                   <p className="text-gray-600 text-sm">{testimonial.role}</p>
//                   <p className="text-primary text-sm font-medium mt-1">
//                     {testimonial.location}
//                   </p>
//                 </div>
                
//                 <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-0" />
//               </div>
//             </motion.div>
//           ))}
//         </motion.div>

//         {/* Stats section with animated counters */}
//         <motion.div 
//           className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16"
//           initial={{ opacity: 0 }}
//           whileInView={{ opacity: 1 }}
//           transition={{ duration: 0.6 }}
//           viewport={{ once: true }}
//         >
//           {[
//             { value: "100+", label: "Farmers Empowered" },
//             { value: "98%", label: "Customer Satisfaction" },
//             { value: "5000+", label: "Products Daily" },
//             { value: "4.9", label: "Average Rating" }
//           ].map((stat, index) => (
//             <motion.div
//               key={index}
//               whileHover={{ scale: 1.05 }}
//               className="bg-white p-6 rounded-xl shadow-md text-center"
//             >
//               <AnimatedCounter value={stat.value} />
//               <p className="text-gray-600">{stat.label}</p>
//             </motion.div>
//           ))}
//         </motion.div>
//       </div>
//     </section>
//   );
// }


"use client";

import { motion, useAnimation, useInView } from 'framer-motion';
import { FaQuoteLeft, FaStar } from 'react-icons/fa';
import { useEffect, useRef, useState } from 'react';

function AnimatedCounter({ value }: { value: string }) {
  const [displayValue, setDisplayValue] = useState('0');
  const controls = useAnimation();
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref);
  const suffix = value.replace(/[0-9.]/g, '');
  const numericValue = parseFloat(value.replace(/[^0-9.]/g, ''));

  useEffect(() => {
    if (isInView) {
      const duration = 2000; // 2 seconds
      const startTime = Date.now();
      
      const animate = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const currentValue = progress * numericValue;
        
        if (value.includes('.')) {
          setDisplayValue(`${currentValue.toFixed(1)}${suffix}`);
        } else {
          setDisplayValue(`${Math.floor(currentValue)}${suffix}`);
        }

        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };

      requestAnimationFrame(animate);
    } else {
      // Reset the counter when out of view
      setDisplayValue('0');
    }
  }, [isInView, numericValue, suffix, value]);

  return (
    <span ref={ref} className="text-3xl font-bold text-primary mb-2 inline-block">
      {displayValue}
    </span>
  );
}

export default function Testimonials() {
  const testimonials = [
    {
      quote: "NBP's banana flour has revolutionized our bakery. The consistent quality and fair pricing have helped us grow our business by 40% this year alone.",
      author: "Jane Muthoni",
      role: "Head Baker, Artisan Bread Co.",
      location: "Nairobi",
      rating: 5
    },
    {
      quote: "As a smallholder farmer, partnering with Nyangorora Banana Processors has tripled my income. Their sustainable practices ensure my land remains fertile for future generations.",
      author: "Samuel Ochieng",
      role: "Banana Farmer",
      location: "Kisii",
      rating: 5
    },
    {
      quote: "Our customers can't get enough of NBP's products. The premium quality and unique flavor profile keep them coming back week after week.",
      author: "Amina Hassan",
      role: "Owner, Coastal Grocers",
      location: "Mombasa",
      rating: 4
    }
  ];

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const item = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 10
      }
    }
  };

  return (
    <section className="py-20 bg-gradient-to-b from-white to-green-50 overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: false }}
        >
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Voices of <span className="text-primary">Satisfaction</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Discover how Nyangorora Banana Processors is transforming businesses and lives across Kenya
          </p>
        </motion.div>
        
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false }}
        >
          {testimonials.map((testimonial, index) => (
            <motion.div 
              key={index}
              variants={container}
              initial="hidden"
              whileInView="visible"
              whileHover={{ y: -10 }}
              className="group"
              viewport={{ once: false }}
            >
              <div className="h-full bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 relative overflow-hidden">
                <div className="absolute top-0 right-0 text-green-100 text-7xl -mt-2 -mr-1">
                  <FaQuoteLeft />
                </div>
                
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <FaStar 
                      key={i}
                      className={`w-5 h-5 ${i < testimonial.rating ? 'text-yellow-400' : 'text-gray-300'}`}
                    />
                  ))}
                </div>
                
                <p className="text-gray-700 text-lg italic mb-6 relative z-10">
                  "{testimonial.quote}"
                </p>
                
                <div className="border-t border-gray-100 pt-4">
                  <p className="font-semibold text-gray-800">{testimonial.author}</p>
                  <p className="text-gray-600 text-sm">{testimonial.role}</p>
                  <p className="text-primary text-sm font-medium mt-1">
                    {testimonial.location}
                  </p>
                </div>
                
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-0" />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats section with animated counters */}
        <motion.div 
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: false }}
        >
          {[
            { value: "100+", label: "Farmers Empowered" },
            { value: "98%", label: "Customer Satisfaction" },
            { value: "5000+", label: "Products Daily" },
            { value: "4.9", label: "Average Rating" }
          ].map((stat, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-6 rounded-xl shadow-md text-center"
              viewport={{ once: false }}
            >
              <AnimatedCounter value={stat.value} />
              <p className="text-gray-600">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}