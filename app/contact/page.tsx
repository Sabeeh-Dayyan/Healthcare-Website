"use client";

import { useState } from 'react';
import { Mail, Send, CheckCircle, Phone, MapPin, Clock } from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', phone: '', message: '' });
      setSubmitted(false);
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "Phone",
      details: "(571) 650-2533",
      subtext: "24/7 Support Available"
    },
    {
      icon: Mail,
      title: "Email",
      details: "info@prevhealth.us",
      subtext: "We'll respond within 24 hours"
    },
    {
      icon: MapPin,
      title: "Address",
      details: " PrevHealth 8988 Fern Park Dr Suite 101, Burke VA 22015, United States",
      subtext: "Medical District, CA 90210"
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-[#1B3B36] text-white py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl lg:text-5xl mb-6 font-playfair">Get in Touch</h1>
            <p className="text-xl text-gray-200 font-inter leading-relaxed">
              Have questions about our services? We're here to help. Reach out and let's start your healthcare journey together.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-6 -mt-20">
            {contactInfo.map((info, i) => {
              const Icon = info.icon;
              return (
                <div key={i} className="bg-white rounded-2xl p-8 shadow-lg text-center">
                  <div className="inline-flex items-center justify-center w-14 h-14 bg-[#1B3B36] rounded-full mb-4">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h4 className="text-lg font-playfair text-[#1B3B36] mb-2">{info.title}</h4>
                  <p className="text-[#1B3B36] font-inter font-medium mb-1">{info.details}</p>
                  <p className="text-sm text-[#6B7280] font-inter">{info.subtext}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20 lg:py-24 bg-[#FAF8F5]">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl mb-4 font-playfair">Send Us a Message</h2>
            <p className="text-[#6B7280] text-lg font-inter">
              Fill out the form below and our team will get back to you shortly.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 lg:p-12">
            {submitted ? (
              <div className="text-center py-12">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6">
                  <CheckCircle className="w-10 h-10 text-green-600" />
                </div>
                <h3 className="text-2xl mb-4 font-playfair text-[#1B3B36]">Message Sent Successfully!</h3>
                <p className="text-[#6B7280] font-inter">
                  Thank you for contacting us. We'll get back to you within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-[#1B3B36] mb-2 font-inter">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B3B36] focus:border-transparent font-inter"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#1B3B36] mb-2 font-inter">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B3B36] focus:border-transparent font-inter"
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#1B3B36] mb-2 font-inter">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B3B36] focus:border-transparent font-inter"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#1B3B36] mb-2 font-inter">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B3B36] focus:border-transparent resize-none font-inter"
                    placeholder="Tell us how we can help you..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#1B3B36] text-white px-8 py-4 rounded-full hover:bg-[#244c43] transition-all duration-300 font-inter font-medium flex items-center justify-center gap-2"
                >
                  Send Message
                  <Send className="w-5 h-5" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>


    </div>
  );
}