import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      {/* Newsletter Subscription */}
      <div className="bg-red-800 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-2">Stay Connected, Save Lives</h2>
            <p className="text-red-100 mb-6">
              Get updates on blood drives, donation tips, and community impact
            </p>
            <div className="max-w-md mx-auto flex gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 rounded-md text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
              />
              <button className="bg-white text-red-800 px-6 py-2 rounded-md font-medium hover:bg-red-50 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            {/* Brand Section */}
            <div className="col-span-1">
              <div className="flex items-center space-x-3 mb-4">
                <div className="bg-red-800 p-2 rounded-full">
                  <Heart className="h-6 w-6 text-white" fill="currentColor" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">LifeBank</h3>
                  <p className="text-sm text-gray-400">Saving Lives Together</p>
                </div>
              </div>
              <p className="text-gray-400 mb-6">
                Connecting donors with patients in need, creating a community of heroes 
                who make the ultimate difference - saving lives through blood donation.
              </p>
              
              {/* Social Media Links */}
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Facebook size={20} />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Twitter size={20} />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Instagram size={20} />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Linkedin size={20} />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-bold mb-4">Quick Links</h4>
              <div className="space-y-2">
                <Link to="/" className="block text-gray-400 hover:text-white transition-colors">
                  Home
                </Link>
                <Link to="/about" className="block text-gray-400 hover:text-white transition-colors">
                  About Us
                </Link>
                <Link to="/donate" className="block text-gray-400 hover:text-white transition-colors">
                  Donate Blood
                </Link>
                <Link to="/request" className="block text-gray-400 hover:text-white transition-colors">
                  Request Blood
                </Link>
                <Link to="/availability" className="block text-gray-400 hover:text-white transition-colors">
                  Blood Availability
                </Link>
                <Link to="/events" className="block text-gray-400 hover:text-white transition-colors">
                  Events & Camps
                </Link>
                <Link to="/contact" className="block text-gray-400 hover:text-white transition-colors">
                  Contact Us
                </Link>
              </div>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-lg font-bold mb-4">Our Services</h4>
              <div className="space-y-2">
                <a href="#" className="block text-gray-400 hover:text-white transition-colors">
                  Blood Donation
                </a>
                <a href="#" className="block text-gray-400 hover:text-white transition-colors">
                  Platelet Donation
                </a>
                <a href="#" className="block text-gray-400 hover:text-white transition-colors">
                  Plasma Donation
                </a>
                <a href="#" className="block text-gray-400 hover:text-white transition-colors">
                  Mobile Blood Drives
                </a>
                <a href="#" className="block text-gray-400 hover:text-white transition-colors">
                  Corporate Partnerships
                </a>
                <a href="#" className="block text-gray-400 hover:text-white transition-colors">
                  Health Screenings
                </a>
                <a href="#" className="block text-gray-400 hover:text-white transition-colors">
                  Volunteer Opportunities
                </a>
              </div>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-lg font-bold mb-4">Contact Info</h4>
              <div className="space-y-3">
                <div className="flex items-start">
                  <MapPin className="h-5 w-5 text-gray-400 mr-3 mt-0.5" />
                  <div className="text-gray-400">
                    <p>123 Healthcare Boulevard</p>
                    <p>Medical District</p>
                    <p>City, State 12345</p>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <Phone className="h-5 w-5 text-gray-400 mr-3" />
                  <div className="text-gray-400">
                    <p>General: (555) 123-4567</p>
                    <p className="text-red-400 font-medium">Emergency: (555) 123-4567</p>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <Mail className="h-5 w-5 text-gray-400 mr-3" />
                  <p className="text-gray-400">info@lifebank.org</p>
                </div>
              </div>
              
              {/* Emergency Notice */}
              <div className="mt-6 bg-red-800 p-4 rounded-md">
                <p className="text-white text-sm font-medium">
                  🚨 Emergency Blood Requests
                </p>
                <p className="text-red-100 text-sm">
                  Call (555) 123-4567 for urgent blood needs. Available 24/7.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm">
              © 2024 LifeBank. All rights reserved. Saving lives through community blood donation.
            </div>
            
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
                Medical Disclaimer
              </a>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
                Accessibility
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;