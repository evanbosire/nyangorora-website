// "use client"; // Add this if you're using interactivity in the footer

// import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";
// import Image from "next/image";
// import Link from "next/link";
// import Logo from "@/assets/images/logo.jpg"; // Adjust the path based on your project structure

// export default function Footer() {
//   return (
//     <footer className="bg-gray-900 text-white py-12">
//       <div className="container mx-auto px-4">
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
//           <div>
//             <div className="flex items-center mb-4">
//               <Image
//                 src={Logo}
//                 alt="NBP Logo"
//                 width={32}
//                 height={32}
//                 className="mr-2"
//               />
//               <span className="text-xl font-bold">Nyangorora Banana</span>
//             </div>
//             <p className="text-gray-400">
//               Transforming livelihoods through banana processing
//             </p>
//           </div>

//           <div>
//             <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
//             <ul className="space-y-2">
//               <li>
//                 <Link href="#home" className="text-gray-400 hover:text-white">
//                   Home
//                 </Link>
//               </li>
//               <li>
//                 <Link href="#about" className="text-gray-400 hover:text-white">
//                   About
//                 </Link>
//               </li>
//               <li>
//                 <Link
//                   href="#products"
//                   className="text-gray-400 hover:text-white"
//                 >
//                   Products
//                 </Link>
//               </li>
//               <li>
//                 <Link href="#team" className="text-gray-400 hover:text-white">
//                   Team
//                 </Link>
//               </li>
//             </ul>
//           </div>

//           <div>
//             <h3 className="text-lg font-semibold mb-4">Contact</h3>
//             <ul className="space-y-2 text-gray-400">
//               <li>KIRDI, Kisii, Kenya</li>
//               <li>bananyango@gmail.com</li>
//               <li>0729146533 Jared</li>
//               <li>0733185621 Lydiah</li>
//             </ul>
//           </div>

//           <div>
//             <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
//             <div className="flex space-x-4">
//               <Link href="https://www.facebook.com/p/Nyangorora-banana-processors-limited-company-100069990820162" className="text-gray-400 hover:text-white">
//                 <FaFacebook size={20} />
//               </Link>
//               <Link href="#" className="text-gray-400 hover:text-white">
//                 <FaTwitter size={20} />
//               </Link>
//               <Link href="#" className="text-gray-400 hover:text-white">
//                 <FaInstagram size={20} />
//               </Link>
//               <Link href="https://www.linkedin.com/in/banana-nyangorora-3b379983" className="text-gray-400 hover:text-white">
//                 <FaLinkedin size={20} />
//               </Link>
//             </div>
//           </div>
//         </div>

//         <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
//           <p>
//             &copy; {new Date().getFullYear()} Nyangorora Banana Processors,
//             Limited. All rights reserved. Powered By Aora Softwares
//           </p>
//         </div>
//       </div>
//     </footer>
//   );
// }


"use client";

import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";
import Image from "next/image";
import Link from "next/link";
import Logo from "@/assets/images/logo.jpg";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center mb-4">
              <Image
                src={Logo}
                alt="NBP Logo"
                width={32}
                height={32}
                className="mr-2"
              />
              <span className="text-xl font-bold">Nyangorora Banana</span>
            </div>
            <p className="text-gray-400 mb-2">
              Achieving economic growth through banana value chain commercialization.
            </p>
            <p className="text-gray-400 text-sm">
              Fair Trade | Sustainability | Community Development
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="#home" className="text-gray-400 hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link href="#about" className="text-gray-400 hover:text-white">
                  About
                </Link>
              </li>
              <li>
                <Link href="#products" className="text-gray-400 hover:text-white">
                  Products
                </Link>
              </li>
              <li>
                <Link href="#team" className="text-gray-400 hover:text-white">
                  Team
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-gray-400">
              <li>KIRDI, Kisii, Kenya</li>
              <li>bananyango@gmail.com</li>
              <li>0729146533 Jared</li>
              <li>0733185621 Lydiah</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <Link href="https://www.facebook.com/p/Nyangorora-banana-processors-limited-company-100069990820162" className="text-gray-400 hover:text-white">
                <FaFacebook size={20} />
              </Link>
              <Link href="#" className="text-gray-400 hover:text-white">
                <FaTwitter size={20} />
              </Link>
              <Link href="#" className="text-gray-400 hover:text-white">
                <FaInstagram size={20} />
              </Link>
              <Link href="https://www.linkedin.com/in/banana-nyangorora-3b379983" className="text-gray-400 hover:text-white">
                <FaLinkedin size={20} />
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>
            &copy; {new Date().getFullYear()} Nyangorora Banana Processors,
            Limited. All rights reserved. Powered By Aora Softwares
          </p>
        </div>
      </div>
    </footer>
  );
}