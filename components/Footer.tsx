"use client";

import Link from 'next/link';
import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const footerLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Smart Technology', path: '/smart-technology' },
    { name: 'Patient Journey', path: '/patient-journey' },
    { name: 'Clinic', path: '/clinic' },
    { name: 'FAQs', path: '/faqs' },
    { name: 'News & Updates', path: '/news' },
    { name: 'Contact Us', path: '/contact' },
  ];

  return (
    <footer className="bg-[#1B3B36] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="col-span-1">
            <h4 className="text-white mb-4 font-bold text-xl font-playfair">PrevHealth</h4>
            <p className="text-gray-300 text-sm leading-relaxed font-inter">
              Bringing adult primary care to your community with technology-enabled,
              patient-centered solutions.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-span-1">
            <h5 className="text-white mb-4 font-semibold font-playfair">Quick Links</h5>
            <div className="flex flex-col space-y-2">
              {footerLinks.slice(0, 5).map((link) => (
                <Link
                  key={link.path}
                  href={link.path}
                  onClick={scrollToTop}
                  className="text-gray-300 text-sm hover:text-[#C5A572] transition-colors font-inter"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* More Links */}
          <div className="col-span-1">
            <h5 className="text-white mb-4 font-semibold font-playfair">Resources</h5>
            <div className="flex flex-col space-y-2">
              {footerLinks.slice(5).map((link) => (
                <Link
                  key={link.path}
                  href={link.path}
                  onClick={scrollToTop}
                  className="text-gray-300 text-sm hover:text-[#C5A572] transition-colors font-inter"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Legal & Social */}
          <div className="col-span-1">
            <h5 className="text-white mb-4 font-semibold font-playfair">Follow Us</h5>
            <div className="flex space-x-4">
              <a href="https://www.facebook.com/prevhealthus/" className="text-gray-300 hover:text-[#C5A572] transition-colors" aria-label="Facebook">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="https://www.instagram.com/prevhealthus/" className="text-gray-300 hover:text-[#C5A572] transition-colors" aria-label="Instagram">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://www.linkedin.com/company/prevhealthus/" className="text-gray-300 hover:text-[#C5A572] transition-colors" aria-label="LinkedIn">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-600 mt-12 pt-8 text-center">
          <p className="text-gray-400 text-sm font-inter">
            © {new Date().getFullYear()} PrevHealth. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}