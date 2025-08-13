// "use client";

// import { motion, Variants } from 'framer-motion';
// import Image from 'next/image';
// import type { StaticImageData } from 'next/image';
// import askah from '@/assets/images/askah.jpg';
// import jackline from '@/assets/images/jackline.jpg';
// import jared from '@/assets/images/jared.jpg';
// import kennedy from '@/assets/images/kennedy.jpg';
// import lydia from '@/assets/images/lydia.jpg';
// import rachel from '@/assets/images/rachel.jpg';

// type AnimationDirection = 'left' | 'right' | 'bottom';

// interface TeamMember {
//   name: string;
//   role: string;
//   image: StaticImageData; // Use proper image type if available
//   direction: AnimationDirection;
// }

// export default function Team() {
//   const teamMembers: TeamMember[] = [
//     { 
//       name: "Askah Kerubo", 
//       role: "CEO", 
//       image: askah,
//       direction: 'left'
//     },
//     { 
//       name: "Jackline Arori", 
//       role: "Production Manager", 
//       image: jackline,
//       direction: 'bottom'
//     },
//     { 
//       name: "Jared Nyakundi", 
//       role: "Board Chairman", 
//       image: jared,
//       direction: 'right'
//     },
//     { 
//       name: "Kennedy Obuya", 
//       role: "Finance Analyst", 
//       image: kennedy,
//       direction: 'left'
//     },
//     { 
//       name: "Lydia Bosibori", 
//       role: "Marketing", 
//       image: lydia,
//       direction: 'bottom'
//     },
//     { 
//       name: "Rachel Kwamboka", 
//       role: "Farm Relations", 
//       image: rachel,
//       direction: 'right'
//     },
//   ];

//   const container: Variants = {
//     hidden: { opacity: 0 },
//     show: {
//       opacity: 1,
//       transition: {
//         staggerChildren: 0.2,
//         delayChildren: 0.3
//       }
//     }
//   };

//   const itemFromLeft: Variants = {
//     hidden: { x: -100, opacity: 0 },
//     show: { 
//       x: 0, 
//       opacity: 1,
//       transition: {
//         type: "spring",
//         stiffness: 60,
//         damping: 10,
//         mass: 0.5
//       }
//     }
//   };

//   const itemFromBottom: Variants = {
//     hidden: { y: 100, opacity: 0 },
//     show: { 
//       y: 0, 
//       opacity: 1,
//       transition: {
//         type: "spring",
//         stiffness: 60,
//         damping: 10,
//         mass: 0.5
//       }
//     }
//   };

//   const itemFromRight: Variants = {
//     hidden: { x: 100, opacity: 0 },
//     show: { 
//       x: 0, 
//       opacity: 1,
//       transition: {
//         type: "spring",
//         stiffness: 60,
//         damping: 10,
//         mass: 0.5
//       }
//     }
//   };

//   const getAnimationVariant = (direction: AnimationDirection): Variants => {
//     switch(direction) {
//       case 'left': return itemFromLeft;
//       case 'right': return itemFromRight;
//       case 'bottom': return itemFromBottom;
//       default: return itemFromBottom;
//     }
//   };

//   return (
//     <section id="team" className="py-20 bg-gray-50 overflow-hidden">
//       <div className="container mx-auto px-4">
//         <motion.div 
//           className="text-center mb-16"
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6 }}
//           viewport={{ once: false, margin: "-100px" }}
//         >
//           <h2 className="text-4xl font-bold text-gray-800 mb-4">
//             Our <span className="text-primary">Dream Team</span>
//           </h2>
//           <p className="text-lg text-gray-600 max-w-3xl mx-auto">
//             The passionate individuals driving Nyangorora Banana Processors forward
//           </p>
//         </motion.div>
        
//         <motion.div 
//           className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
//           variants={container}
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: false, margin: "-100px" }}
//         >
//           {teamMembers.map((member, index) => (
//             <motion.div 
//               key={index}
//               variants={getAnimationVariant(member.direction)}
//               initial="hidden"
//               whileInView="show"
//               whileHover={{ 
//                 y: -10,
//                 boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)"
//               }}
//               className="group"
//               viewport={{ once: false }}
//               transition={{ type: "spring", stiffness: 300 }}
//             >
//               <div className="h-full bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden">
//                 <motion.div 
//                   className="relative h-72 overflow-hidden"
//                   whileHover={{ scale: 1.03 }}
//                   transition={{ type: "spring", stiffness: 400 }}
//                 >
//                   <Image 
//                     src={member.image}
//                     alt={member.name} 
//                     width={500}
//                     height={500}
//                     className="w-full h-full object-cover object-top"
//                     placeholder="blur"
//                     style={{ objectPosition: 'top center' }}
//                   />
//                   <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
//                 </motion.div>
//                 <div className="p-6 text-center">
//                   <h3 className="text-xl font-semibold text-gray-800 mb-1">
//                     {member.name}
//                   </h3>
//                   <p className="text-primary font-medium">
//                     {member.role}
//                   </p>
//                   <div className="mt-4 flex justify-center space-x-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
//                     <button className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center hover:bg-primary hover:text-white transition">
//                       <span className="sr-only">LinkedIn</span>
//                       <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
//                         <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
//                       </svg>
//                     </button>
//                     <button className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center hover:bg-primary hover:text-white transition">
//                       <span className="sr-only">Email</span>
//                       <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
//                         <path d="M0 3v18h24v-18h-24zm6.623 7.929l-4.623 5.712v-9.458l4.623 3.746zm-4.141-5.929h19.035l-9.517 7.713-9.518-7.713zm5.694 7.188l3.824 3.099 3.83-3.104 5.612 6.817h-18.779l5.513-6.812zm9.208-1.264l4.616-3.741v9.348l-4.616-5.607z"/>
//                       </svg>
//                     </button>
//                   </div>
//                 </div>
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
import Image from 'next/image';
import type { StaticImageData } from 'next/image';
import askah from '@/assets/images/askah.jpg';
import jackline from '@/assets/images/jackline.jpg';
import jared from '@/assets/images/jared.jpg';
import kennedy from '@/assets/images/kennedy.jpg';
import lydia from '@/assets/images/lydia.jpg';
import rachel from '@/assets/images/rachel.jpg';

type AnimationDirection = 'left' | 'right' | 'bottom';

interface TeamMember {
  name: string;
  role: string;
  image: StaticImageData;
  direction: AnimationDirection;
}

export default function Team() {
  const teamMembers: TeamMember[] = [
    { 
      name: "Askah Kerubo", 
      role: "CEO", 
      image: askah,
      direction: 'left'
    },
    { 
      name: "Jackline Arori", 
      role: "Production Manager", 
      image: jackline,
      direction: 'bottom'
    },
    { 
      name: "Jared Nyakundi", 
      role: "Board Chairman", 
      image: jared,
      direction: 'right'
    },
    { 
      name: "Kennedy Obuya", 
      role: "Finance Analyst", 
      image: kennedy,
      direction: 'left'
    },
    { 
      name: "Lydia Bosibori", 
      role: "Marketing", 
      image: lydia,
      direction: 'bottom'
    },
    { 
      name: "Rachel Kwamboka", 
      role: "Farm Relations", 
      image: rachel,
      direction: 'right'
    },
  ];

  const container: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemFromLeft: Variants = {
    hidden: { x: -100, opacity: 0 },
    show: { 
      x: 0, 
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 60,
        damping: 10,
        mass: 0.5
      }
    }
  };

  const itemFromBottom: Variants = {
    hidden: { y: 100, opacity: 0 },
    show: { 
      y: 0, 
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 60,
        damping: 10,
        mass: 0.5
      }
    }
  };

  const itemFromRight: Variants = {
    hidden: { x: 100, opacity: 0 },
    show: { 
      x: 0, 
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 60,
        damping: 10,
        mass: 0.5
      }
    }
  };

  const getAnimationVariant = (direction: AnimationDirection): Variants => {
    switch(direction) {
      case 'left': return itemFromLeft;
      case 'right': return itemFromRight;
      case 'bottom': return itemFromBottom;
      default: return itemFromBottom;
    }
  };

  return (
    <section id="team" className="py-20 bg-gray-50 overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: false, margin: "-100px" }}
        >
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Our <span className="text-primary">Dream Team</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            The passionate individuals driving Nyangorora Banana Processors forward
          </p>
        </motion.div>

        <motion.div 
          className="bg-primary/5 p-8 rounded-xl mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
        >
          <h3 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
            Our Guiding Principles
          </h3>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-4 text-gray-700">
            <li className="flex items-start">
              <span className="text-primary mr-2">•</span>
              Provide employment to underemployed in Kisii County
            </li>
            <li className="flex items-start">
              <span className="text-primary mr-2">•</span>
              Improve livelihoods by reducing post-harvest losses
            </li>
            <li className="flex items-start">
              <span className="text-primary mr-2">•</span>
              Develop local economy by popularizing Kisii bananas
            </li>
          </ul>
        </motion.div>
        
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, margin: "-100px" }}
        >
          {teamMembers.map((member, index) => (
            <motion.div 
              key={index}
              variants={getAnimationVariant(member.direction)}
              initial="hidden"
              whileInView="show"
              whileHover={{ 
                y: -10,
                boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)"
              }}
              className="group"
              viewport={{ once: false }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="h-full bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden">
                <motion.div 
                  className="relative h-72 overflow-hidden"
                  whileHover={{ scale: 1.03 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <Image 
                    src={member.image}
                    alt={member.name} 
                    width={500}
                    height={500}
                    className="w-full h-full object-cover object-top"
                    placeholder="blur"
                    style={{ objectPosition: 'top center' }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </motion.div>
                <div className="p-6 text-center">
                  <h3 className="text-xl font-semibold text-gray-800 mb-1">
                    {member.name}
                  </h3>
                  <p className="text-primary font-medium">
                    {member.role}
                  </p>
                  <div className="mt-4 flex justify-center space-x-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center hover:bg-primary hover:text-white transition">
                      <span className="sr-only">LinkedIn</span>
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                      </svg>
                    </button>
                    <button className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center hover:bg-primary hover:text-white transition">
                      <span className="sr-only">Email</span>
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M0 3v18h24v-18h-24zm6.623 7.929l-4.623 5.712v-9.458l4.623 3.746zm-4.141-5.929h19.035l-9.517 7.713-9.518-7.713zm5.694 7.188l3.824 3.099 3.83-3.104 5.612 6.817h-18.779l5.513-6.812zm9.208-1.264l4.616-3.741v9.348l-4.616-5.607z"/>
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}