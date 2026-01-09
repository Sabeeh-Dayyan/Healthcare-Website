"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Smart Technology", path: "/smart-technology" },
    { name: "Patient Journey", path: "/patient-journey" },
    { name: "Clinic", path: "/clinic" },
    { name: "FAQs", path: "/faqs" },
    { name: "News & Updates", path: "/news" },
    { name: "Contact Us", path: "/contact" },
  ];

  const isActive = (path: string) => pathname === path;

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* LOGO */}
          <Link href="/" className="flex items-center">
            <Image
              src="/logo.png"
              alt="Company Logo"
              width={120}      // ⬅️ control width here
              height={30}      // ⬅️ control height here
              className="object-contain"
              priority
            />
          </Link>

          {/* DESKTOP NAV */}
          <div className="hidden lg:flex items-center space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                className={`text-sm transition-colors font-inter ${
                  isActive(link.path)
                    ? "text-[#1B3B36] font-semibold"
                    : "text-[#6B7280] hover:text-[#1B3B36]"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* CTA BUTTON */}
          <div className="hidden lg:flex items-center">
            <Link
              href="https://clinic.prevhealth.us/book-appointment"
              className="px-6 py-2 text-sm bg-[#1B3B36] text-white rounded-full hover:bg-[#2a5349] transition-all duration-300 font-inter font-medium"
            >
              Book an Appointment
            </Link>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            className="lg:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6 text-[#1B3B36]" />
            ) : (
              <Menu className="w-6 h-6 text-[#1B3B36]" />
            )}
          </button>
        </div>

        {/* MOBILE MENU */}
        {mobileMenuOpen && (
          <div className="lg:hidden pb-4 border-t">
            <div className="flex flex-col space-y-3 pt-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  href={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-sm py-2 transition-colors font-inter ${
                    isActive(link.path)
                      ? "text-[#1B3B36] font-semibold"
                      : "text-[#6B7280] hover:text-[#1B3B36]"
                  }`}
                >
                  {link.name}
                </Link>
              ))}

              <div className="pt-4 border-t">
                <Link
                  href="https://clinic.prevhealth.us/book-appointment"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-center px-6 py-2 text-sm bg-[#1B3B36] text-white rounded-full hover:bg-[#2a5349] transition-all duration-300 font-inter font-medium"
                >
                  Book an Appointment
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
