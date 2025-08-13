// "use client";

// import { motion, Variants } from 'framer-motion';
// import { GiPlantSeed, GiHandSaw, GiMedal } from 'react-icons/gi';

// export default function Features() {
//   const features = [
//     {
//       icon: <GiPlantSeed className="w-full h-full" />,
//       title: "Sustainable Farming",
//       description: "We work with local farmers using eco-friendly practices that protect the environment while maximizing yield.",
//       direction: 'left' // Slide from left
//     },
//     {
//       icon: <GiHandSaw className="w-full h-full" />,
//       title: "Fair Trade",
//       description: "Our direct partnerships ensure farmers receive fair compensation while delivering premium products to you.",
//       direction: 'right' // Slide from right
//     },
//     {
//       icon: <GiMedal className="w-full h-full" />,
//       title: "Premium Quality",
//       description: "From farm to table, we maintain rigorous quality standards at every stage of production.",
//       direction: 'left' // Slide from left
//     }
//   ];

//   const container: Variants = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: {
//         staggerChildren: 0.3,
//         delayChildren: 0.2
//       }
//     }
//   };

//   const itemFromLeft: Variants = {
//     hidden: { x: -100, opacity: 0 },
//     visible: {
//       x: 0,
//       opacity: 1,
//       transition: {
//         type: "spring",
//         stiffness: 80,
//         damping: 10
//       }
//     }
//   };

//   const itemFromRight: Variants = {
//     hidden: { x: 100, opacity: 0 },
//     visible: {
//       x: 0,
//       opacity: 1,
//       transition: {
//         type: "spring",
//         stiffness: 80,
//         damping: 10
//       }
//     }
//   };

//   return (
//     <section id="about" className="py-20 bg-white">
//       <div className="container mx-auto px-4">
//         <motion.div 
//           className="text-center mb-16"
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6 }}
//           viewport={{ once: false, margin: "-100px" }}
//         >
//           <h2 className="text-4xl font-bold text-gray-800 mb-4">
//             Why Choose <span className="text-primary">Nyangorora</span>
//           </h2>
//           <p className="text-lg text-gray-600 max-w-3xl mx-auto">
//             Our commitment to excellence transforms every banana into a premium product while uplifting our community.
//           </p>
//         </motion.div>
        
//         <motion.div 
//           className="grid grid-cols-1 md:grid-cols-3 gap-8"
//           variants={container}
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: false, margin: "-100px" }}
//         >
//           {features.map((feature, index) => (
//             <motion.div 
//               key={index}
//               variants={feature.direction === 'left' ? itemFromLeft : itemFromRight}
//               initial="hidden"
//               whileInView="visible"
//               whileHover={{ 
//                 y: -10,
//                 boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)"
//               }}
//               className="group"
//               viewport={{ once: false }}
//               transition={{ type: "spring", stiffness: 300 }}
//             >
//               <div className="h-full bg-gradient-to-br from-green-50 to-white p-8 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100">
//                 <div className="relative w-20 h-20 mx-auto mb-6">
//                   <div className="absolute inset-0 bg-primary/10 rounded-full scale-0 group-hover:scale-100 transition-all duration-500" />
//                   <motion.div 
//                     className="relative w-full h-full text-primary flex items-center justify-center"
//                     whileHover={{ scale: 1.1 }}
//                     transition={{ type: "spring", stiffness: 400 }}
//                   >
//                     <div className="text-4xl">
//                       {feature.icon}
//                     </div>
//                   </motion.div>
//                 </div>
//                 <h3 className="text-xl font-semibold text-gray-800 mb-3 text-center">
//                   {feature.title}
//                 </h3>
//                 <p className="text-gray-600 text-center">
//                   {feature.description}
//                 </p>
//               </div>
//             </motion.div>
//           ))}
//         </motion.div>
//       </div>
//     </section>
//   );
// }

"use client";

import { motion, Variants } from 'framer-motion';
import { GiPlantSeed, GiHandSaw, GiMedal, GiEarthAmerica, GiGrowth } from 'react-icons/gi';

export default function Features() {
  const features = [
    {
      icon: <GiGrowth className="w-full h-full" />,
      title: "Employment",
      description: "Providing professional growth and income opportunities for underemployed youth and women in Kisii County.",
      direction: 'left'
    },
    {
      icon: <GiEarthAmerica className="w-full h-full" />,
      title: "Honesty",
      description: "Demands openness and transparency, which enhances accountability and paves the way for growth.",
      direction: 'left'
    },
     {
      icon: <GiHandSaw className="w-full h-full" />,
      title: "Fair Trade",
      description: "Our direct partnerships ensure farmers receive fair compensation while delivering premium products to you.",
      direction: 'right'
    },
    {
      icon: <GiPlantSeed className="w-full h-full" />,
      title: "Stewardship",
      description: "Believes that caring for the environment means efficient and mindful use of natural resources to include waste management and the creation of useful byproducts from water and material waste streams.",
      direction: 'left'
    },
   
    {
      icon: <GiMedal className="w-full h-full" />,
      title: "Premium Quality",
      description: "From farm to table, we maintain rigorous quality standards at every stage of production.",
      direction: 'left'
    }
    
  ];

  const container: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2
      }
    }
  };

  const itemFromLeft: Variants = {
    hidden: { x: -100, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 80,
        damping: 10
      }
    }
  };

  const itemFromRight: Variants = {
    hidden: { x: 100, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 80,
        damping: 10
      }
    }
  };

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: false, margin: "-100px" }}
        >
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Our <span className="text-primary">Mission & Values</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Achieving economic growth for Kenya's banana value chain through commercialization and fair trade.
          </p>
        </motion.div>
        
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, margin: "-100px" }}
        >
          {features.map((feature, index) => (
            <motion.div 
              key={index}
              variants={feature.direction === 'left' ? itemFromLeft : itemFromRight}
              initial="hidden"
              whileInView="visible"
              whileHover={{ 
                y: -10,
                boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)"
              }}
              className="group"
              viewport={{ once: false }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="h-full bg-gradient-to-br from-green-50 to-white p-6 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100">
                <div className="relative w-16 h-16 mx-auto mb-4">
                  <div className="absolute inset-0 bg-primary/10 rounded-full scale-0 group-hover:scale-100 transition-all duration-500" />
                  <motion.div 
                    className="relative w-full h-full text-primary flex items-center justify-center"
                    whileHover={{ scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    <div className="text-3xl">
                      {feature.icon}
                    </div>
                  </motion.div>
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2 text-center">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm text-center">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}