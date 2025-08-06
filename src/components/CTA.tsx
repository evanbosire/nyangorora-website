import Link from 'next/link';
import React from 'react';

export default function CTA() {
  return (
    <section id="contact" className="relative py-20 bg-gradient-to-br from-blue-600 via-purple-700 to-indigo-800 overflow-hidden">
      {/* Enhanced background with better contrast */}
      <div className="absolute inset-0">
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-black/20"></div>
        
        {/* Animated background elements */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-32 h-32 bg-white rounded-full mix-blend-soft-light -translate-x-1/2 -translate-y-1/2 animate-pulse"></div>
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-white rounded-full mix-blend-soft-light translate-x-1/2 translate-y-1/2 animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-1/2 left-1/2 w-40 h-40 bg-yellow-300 rounded-full mix-blend-soft-light -translate-x-1/2 -translate-y-1/2 animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>
      </div>
      
      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Main heading with high contrast */}
          <div className="mb-8">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white drop-shadow-2xl">
              Ready to <span className="text-yellow-300 drop-shadow-lg">Transform</span> Your Business?
            </h2>
            <p className="text-gray-100 max-w-2xl mx-auto mb-10 text-lg md:text-xl leading-relaxed drop-shadow-lg">
              Join our network of 500+ satisfied customers and experience the Nyangorora difference with premium quality bananas
            </p>
          </div>
        </div>
        
        {/* Action buttons with enhanced visibility */}
       
        <div className="flex flex-col sm:flex-row justify-center gap-6 mb-16">
             <Link href="#contact" passHref>
          <button className="group relative inline-flex items-center justify-center px-8 py-4 bg-white text-gray-900 font-semibold rounded-xl shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-1">
            <span className="relative z-10">Contact Our Sales Team</span>
            <div className="absolute inset-0 bg-gradient-to-r from-yellow-300 to-orange-300 opacity-0 group-hover:opacity-20 rounded-xl transition-opacity duration-300"></div>
          </button>
          </Link>
          
          <Link href="#features" passHref>
          <button className="group relative inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white font-semibold rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 hover:bg-white/10">
            <span className="relative z-10">Explore Our Products</span>
            <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 rounded-xl transition-opacity duration-300"></div>
          </button>
          </Link>
        </div>
        
        {/* Trust indicators with better visibility */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 mx-auto max-w-2xl border border-white/20">
          <div className="flex flex-col md:flex-row justify-center items-center gap-6 text-white">
            {/* Trust text */}
            <div className="text-base font-medium text-gray-100 drop-shadow">
              Trusted by 100+ farms across Kenya
            </div>
            
            {/* Divider */}
            <div className="hidden md:block h-6 w-px bg-white/50"></div>
            
            {/* Rating */}
            <div className="flex items-center space-x-2">
              <div className="flex items-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <svg 
                    key={i} 
                    className="w-5 h-5 text-yellow-300 drop-shadow-sm" 
                    fill="currentColor" 
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-gray-100 font-medium drop-shadow">4.9/5 Rating</span>
            </div>
          </div>
          
          {/* Additional trust elements */}
          <div className="mt-4 flex flex-wrap justify-center gap-4 text-sm text-gray-200">
            <div className="flex items-center space-x-2">
              <svg className="w-4 h-4 text-green-300" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              <span>Organic Certified</span>
            </div>
            <div className="flex items-center space-x-2">
              <svg className="w-4 h-4 text-green-300" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              <span>Fresh Delivery</span>
            </div>
            <div className="flex items-center space-x-2">
              <svg className="w-4 h-4 text-green-300" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              <span>Quality Guaranteed</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Bottom gradient border */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-yellow-300 via-orange-300 to-yellow-300"></div>
    </section>
  );
}