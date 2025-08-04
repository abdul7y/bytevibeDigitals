import { Link } from "wouter";
import { motion } from "framer-motion";
import { Code, Facebook, Linkedin } from "lucide-react";
import { SiUpwork, SiQuora, SiReddit, SiPinterest } from "react-icons/si";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <motion.div 
              className="flex items-center space-x-2 mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="w-8 h-8 bg-brand-blue rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">BV</span>
              </div>
              <div>
                <span className="font-bold text-xl">ByteVibe Digitals</span>
                <div className="text-xs text-gray-400">Scaleable Solutions</div>
              </div>
            </motion.div>
            <p className="text-gray-300 mb-4">
              Crafting beautiful, high-converting online stores that attract more customers—without the tech headaches.
            </p>
            <p className="text-gray-400 text-sm">
              Specializing in e-commerce solutions for artisans, small retailers, and handmade brands.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <Link href="/services">
                  <span className="hover:text-white transition-colors cursor-pointer">E-commerce Development</span>
                </Link>
              </li>
              <li>
                <Link href="/services">
                  <span className="hover:text-white transition-colors cursor-pointer">SEO & Organic Traffic</span>
                </Link>
              </li>
              <li>
                <Link href="/services">
                  <span className="hover:text-white transition-colors cursor-pointer">Checkout Optimization</span>
                </Link>
              </li>
              <li>
                <Link href="/services">
                  <span className="hover:text-white transition-colors cursor-pointer">Custom Applications</span>
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <Link href="/about">
                  <span className="hover:text-white transition-colors cursor-pointer">About</span>
                </Link>
              </li>
              <li>
                <Link href="/portfolio">
                  <span className="hover:text-white transition-colors cursor-pointer">Portfolio</span>
                </Link>
              </li>
              <li>
                <Link href="/contact">
                  <span className="hover:text-white transition-colors cursor-pointer">Contact</span>
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Follow Us</h4>
            <div className="space-y-3 text-gray-300">
              <a href="#" className="flex items-center space-x-2 hover:text-white transition-colors">
                <Facebook className="w-4 h-4" />
                <span className="text-sm">Facebook</span>
              </a>
              <a href="#" className="flex items-center space-x-2 hover:text-white transition-colors">
                <Linkedin className="w-4 h-4" />
                <span className="text-sm">LinkedIn</span>
              </a>
              <a href="#" className="flex items-center space-x-2 hover:text-white transition-colors">
                <SiPinterest className="w-4 h-4" />
                <span className="text-sm">Pinterest</span>
              </a>
              <a href="#" className="flex items-center space-x-2 hover:text-white transition-colors">
                <SiQuora className="w-4 h-4" />
                <span className="text-sm">Quora</span>
              </a>
              <a href="#" className="flex items-center space-x-2 hover:text-white transition-colors">
                <SiReddit className="w-4 h-4" />
                <span className="text-sm">Reddit</span>
              </a>
              <a href="#" className="flex items-center space-x-2 hover:text-white transition-colors">
                <SiUpwork className="w-4 h-4" />
                <span className="text-sm">Upwork</span>
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            &copy; 2024 ByteVibe Digitals. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
