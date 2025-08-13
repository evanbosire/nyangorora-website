
// "use client";

// import { motion } from 'framer-motion';
// import Image from 'next/image';
// import Link from 'next/link';
// import logo from '@/assets/images/logo.jpg';

// export default function Hero() {
//   // Animation variants
//   const container = {
//     hidden: { opacity: 0 },
//     show: {
//       opacity: 1,
//       transition: {
//         staggerChildren: 0.1,
//         delayChildren: 0.3
//       }
//     }
//   };

//   const item = {
//     hidden: { y: 20, opacity: 0 },
//     show: { y: 0, opacity: 1 }
//   };

//   return (
//     <section id="home" className="bg-green-50 py-16 md:py-24 overflow-hidden">
//       <div className="container mx-auto px-4 flex flex-col md:flex-row items-center">
//         <motion.div 
//           className="md:w-1/2 mb-10 md:mb-0"
//           variants={container}
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: false, margin: "-100px" }}
//         >
//           <motion.h1 
//             className="text-4xl md:text-5xl font-bold text-gray-800 mb-4"
//             variants={item}
//           >
//             Premium Quality <span className="text-primary">Kisii Bananas</span>
//           </motion.h1>
          
//           <motion.p 
//             className="text-lg text-gray-600 mb-8"
//             variants={item}
//           >
//             Transforming livelihoods through fair trade and sustainable banana processing.
//           </motion.p>
          
//           <motion.div 
//             className="flex flex-col sm:flex-row gap-4"
//             variants={item}
//           >
//             <motion.button 
//               className="bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-green-700 transition"
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//             >
//               Explore Products
//             </motion.button>
            
//             <Link href="#about" passHref>
//               <motion.button 
//                 className="border border-primary text-primary px-6 py-3 rounded-lg font-medium hover:bg-green-50 transition"
//                 whileHover={{ 
//                   scale: 1.05,
//                   backgroundColor: 'rgba(47, 133, 90, 0.1)' // primary color with opacity
//                 }}
//                 whileTap={{ scale: 0.95 }}
//                 onClick={(e) => {
//                   e.preventDefault();
//                   document.getElementById('about')?.scrollIntoView({
//                     behavior: 'smooth'
//                   });
//                 }}
//               >
//                 Learn More
//               </motion.button>
//             </Link>
//           </motion.div>
//         </motion.div>
        
//         <motion.div 
//           className="md:w-1/2 flex justify-center"
//           initial={{ x: 100, opacity: 0 }}
//           whileInView={{ x: 0, opacity: 1 }}
//           transition={{ type: 'spring', stiffness: 60 }}
//           viewport={{ once: false, margin: "-100px" }}
//         >
//           <motion.div
//             whileHover={{ scale: 1.02 }}
//             transition={{ type: 'spring', stiffness: 400 }}
//           >
//             <Image 
//               src={logo}
//               alt="Nyangorora Banana Processors Logo"
//               width={500}
//               height={500}
//               className="rounded-lg w-auto h-auto max-w-xs md:max-w-md shadow-xl"
//               priority
//             />
//           </motion.div>
//         </motion.div>
//       </div>
//     </section>
//   );
// }

"use client";

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import logo from '@/assets/images/logo.jpg';

export default function Hero() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const item = {
    hidden: { y: 20, opacity: 0 },
    show: { y: 0, opacity: 1 }
  };

  return (
    <section id="home" className="bg-green-50 py-16 md:py-24 overflow-hidden">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center">
        <motion.div 
          className="md:w-1/2 mb-10 md:mb-0"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, margin: "-100px" }}
        >
          <motion.h1 
            className="text-4xl md:text-5xl font-bold text-gray-800 mb-4"
            variants={item}
          >
            Premium Quality <span className="text-primary">Kisii Bananas</span>
          </motion.h1>
          
          <motion.p 
            className="text-lg text-gray-600 mb-8"
            variants={item}
          >
            Transforming livelihoods through fair trade and sustainable banana processing. 
            Popularizing Kisii bananas across Africa, the Middle East and beyond.
          </motion.p>
          
          <motion.div 
            className="flex flex-col sm:flex-row gap-4"
            variants={item}
          >
            <motion.button 
              className="bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-green-700 transition"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Explore Products
            </motion.button>
            
            <Link href="#about" passHref>
              <motion.button 
                className="border border-primary text-primary px-6 py-3 rounded-lg font-medium hover:bg-green-50 transition"
                whileHover={{ 
                  scale: 1.05,
                  backgroundColor: 'rgba(47, 133, 90, 0.1)'
                }}
                whileTap={{ scale: 0.95 }}
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('about')?.scrollIntoView({
                    behavior: 'smooth'
                  });
                }}
              >
                Learn More
              </motion.button>
            </Link>
          </motion.div>
        </motion.div>
        
        <motion.div 
          className="md:w-1/2 flex justify-center"
          initial={{ x: 100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 60 }}
          viewport={{ once: false, margin: "-100px" }}
        >
          <motion.div
            whileHover={{ scale: 1.02 }}
            transition={{ type: 'spring', stiffness: 400 }}
          >
            <Image 
              src={logo}
              alt="Nyangorora Banana Processors Logo"
              width={500}
              height={500}
              className="rounded-lg w-auto h-auto max-w-xs md:max-w-md shadow-xl"
              priority
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}