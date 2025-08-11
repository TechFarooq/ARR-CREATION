import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">A</span>
              </div>
              <div>
                <h3 className="text-xl font-bold">ARR Creation</h3>
                <p className="text-sm text-gray-400">Uniform Manufacturers</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm">
              Trusted manufacturer of uniforms and apparel for schools, corporates, and institutions.
            </p>
            <p className="text-gray-400 text-xs">GSTIN: 33HZDPM5930E1ZG</p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <nav className="flex flex-col space-y-2">
              <Link to="/" className="text-gray-400 hover:text-white transition-colors text-sm">
                Home
              </Link>
              <Link to="/about" className="text-gray-400 hover:text-white transition-colors text-sm">
                About Us
              </Link>
              <Link to="/products" className="text-gray-400 hover:text-white transition-colors text-sm">
                Products
              </Link>
              <Link to="/gallery" className="text-gray-400 hover:text-white transition-colors text-sm">
                Gallery
              </Link>
              <Link to="/contact" className="text-gray-400 hover:text-white transition-colors text-sm">
                Contact
              </Link>
            </nav>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <Phone className="h-4 w-4 mt-1 text-blue-400 flex-shrink-0" />
                <div className="text-sm text-gray-400">
                  <p>MD. Irfaan: 93630 24822</p>
                  <p>MD. Rafi: 63825 28446</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-blue-400 flex-shrink-0" />
                <p className="text-sm text-gray-400">arrcreation112@gmail.com</p>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-blue-400 flex-shrink-0" />
                <p className="text-sm text-gray-400">www.arrcreation.com</p>
              </div>
            </div>
          </div>

          {/* Addresses */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Our Offices</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="h-4 w-4 mt-1 text-red-400 flex-shrink-0" />
                <div className="text-sm text-gray-400">
                  <p className="font-medium text-white">Chennai Office</p>
                  <p>B.O. 6-5/2, Arani Gangan Lane,</p>
                  <p>Old Washermenpet,</p>
                  <p>Chennai – 600021</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-12 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © 2025 ARR Creation. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;