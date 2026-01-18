import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin, Heart } from 'lucide-react';
export function Footer() {
  return <footer className="bg-gradient-to-b from-gray-900 to-black text-gray-300 pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-3 text-white mb-4 group">
              <img src="/WhatsApp_Image_2026-01-07_at_1.55.47_AM.jpg" alt="ED MDCAT" className="h-12 w-12 object-contain group-hover:scale-110 transition-transform" />
              <div className="flex flex-col">
                <span className="text-xl font-bold">
                  ED <span className="text-primary">MDCAT</span>
                </span>
                <span className="text-xs text-gray-400">Prep Platform</span>
              </div>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed">
              Pakistan's most trusted online preparation platform for Medical &
              Dental College Admission Tests. Your journey to becoming a doctor
              starts here.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <a href="#" className="p-2 bg-gray-800 hover:bg-primary rounded-lg transition-all hover:scale-110">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="p-2 bg-gray-800 hover:bg-primary rounded-lg transition-all hover:scale-110">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="p-2 bg-gray-800 hover:bg-primary rounded-lg transition-all hover:scale-110">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="p-2 bg-gray-800 hover:bg-primary rounded-lg transition-all hover:scale-110">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6 relative inline-block">
              Quick Links
              <span className="absolute -bottom-2 left-0 w-12 h-1 bg-primary rounded-full"></span>
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/about" className="hover:text-primary transition-colors hover:translate-x-1 inline-block">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/features" className="hover:text-primary transition-colors hover:translate-x-1 inline-block">
                  Features
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="hover:text-primary transition-colors hover:translate-x-1 inline-block">
                  Pricing Plans
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-primary transition-colors hover:translate-x-1 inline-block">
                  Contact Support
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="hover:text-primary transition-colors hover:translate-x-1 inline-block">
                  Student Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6 relative inline-block">
              Resources
              <span className="absolute -bottom-2 left-0 w-12 h-1 bg-primary rounded-full"></span>
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="#" className="hover:text-primary transition-colors hover:translate-x-1 inline-block">
                  MDCAT Syllabus 2024
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors hover:translate-x-1 inline-block">
                  Past Papers
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors hover:translate-x-1 inline-block">
                  Study Tips & Guides
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors hover:translate-x-1 inline-block">
                  Success Stories
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors hover:translate-x-1 inline-block">
                  FAQs
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6 relative inline-block">
              Contact Us
              <span className="absolute -bottom-2 left-0 w-12 h-1 bg-primary rounded-full"></span>
            </h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3 group">
                <div className="p-2 bg-gray-800 rounded-lg group-hover:bg-primary transition-colors">
                  <MapPin className="h-4 w-4 text-primary group-hover:text-white" />
                </div>
                <span className="pt-1.5">
                  123 Education City, Lahore, Pakistan
                </span>
              </li>
              <li className="flex items-center gap-3 group">
                <div className="p-2 bg-gray-800 rounded-lg group-hover:bg-primary transition-colors">
                  <Phone className="h-4 w-4 text-primary group-hover:text-white" />
                </div>
                <span>+92 300 1234567</span>
              </li>
              <li className="flex items-center gap-3 group">
                <div className="p-2 bg-gray-800 rounded-lg group-hover:bg-primary transition-colors">
                  <Mail className="h-4 w-4 text-primary group-hover:text-white" />
                </div>
                <span>support@edmdcat.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p className="flex items-center gap-2">
            &copy; {new Date().getFullYear()} ED MDCAT Prep. All rights
            reserved. Made with{' '}
            <Heart className="h-4 w-4 text-primary inline animate-pulse" /> for
            future doctors.
          </p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>;
}