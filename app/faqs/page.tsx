"use client";

import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

export default function FAQsPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      category: "Getting Started",
      questions: [
        {
          question: "How do I enroll in PrevHealth services?",
          answer: "Enrolling is simple! Contact us through our website or call our office. We'll guide you through a brief health assessment, set up your patient portal, and arrange delivery of any necessary monitoring devices."
        },
        {
          question: "What insurance plans do you accept?",
          answer: "We accept most major insurance plans including Medicare, Medicaid, and private insurance. Contact our billing department to verify your specific coverage and benefits."
        },
        {
          question: "Do I need to cancel my current primary care provider?",
          answer: "No, PrevHealth can work alongside your existing healthcare team or serve as your primary care provider. We coordinate care with all your healthcare providers to ensure seamless treatment."
        }
      ]
    },
    {
      category: "Remote Patient Monitoring",
      questions: [
        {
          question: "What devices will I receive?",
          answer: "Depending on your care plan, you may receive FDA-approved devices such as blood pressure monitors, glucose meters, weight scales, and pulse oximeters. All devices automatically transmit data to your care team."
        },
        {
          question: "Is the monitoring service available 24/7?",
          answer: "Yes, your vital signs are monitored around the clock. Our clinical team receives real-time alerts for any concerning readings and will reach out to you promptly if intervention is needed."
        },
        {
          question: "What if I have trouble using the devices?",
          answer: "We provide comprehensive training during onboarding, and our support team is always available to help. You can reach us via phone, secure messaging, or video call for technical assistance."
        }
      ]
    },
    {
      category: "Chronic Care Management",
      questions: [
        {
          question: "What conditions qualify for chronic care management?",
          answer: "Patients with two or more chronic conditions such as diabetes, hypertension, heart disease, COPD, or other long-term health issues typically qualify for our CCM program."
        },
        {
          question: "How often will I speak with my care team?",
          answer: "You'll have at least monthly check-ins with your care coordinator, plus additional contact as needed. Your care plan includes regular reviews and adjustments based on your progress."
        },
        {
          question: "Is there an additional cost for care coordination?",
          answer: "Most insurance plans, including Medicare, cover chronic care management services. We'll verify your coverage and explain any potential costs before you enroll."
        }
      ]
    },
    {
      category: "Technology & Privacy",
      questions: [
        {
          question: "Is my health data secure?",
          answer: "Absolutely. We use enterprise-grade encryption and are fully HIPAA-compliant. Your health information is protected with the same security standards used by major healthcare institutions."
        },
        {
          question: "Can I access my health records online?",
          answer: "Yes, through our secure patient portal and mobile app. You can view your vital signs, medical history, test results, and communicate with your care team anytime."
        },
        {
          question: "What happens if I lose internet connection?",
          answer: "Your monitoring devices store data locally and will automatically sync when your connection is restored. For urgent situations, you can always reach our team by phone."
        }
      ]
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-[#1B3B36] text-white py-20 lg:py-24">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-full mb-6">
            <HelpCircle className="w-8 h-8 text-[#1B3B36]" />
          </div>
          <h1 className="text-4xl lg:text-5xl mb-6 font-playfair">Frequently Asked Questions</h1>
          <p className="text-xl text-gray-200 font-inter leading-relaxed">
            Find answers to common questions about our services, technology, and how we can help you.
          </p>
        </div>
      </section>

      {/* FAQs Section */}
      <section className="py-20 lg:py-24 bg-[#FAF8F5]">
        <div className="max-w-4xl mx-auto px-6">
          {faqs.map((section, sectionIndex) => (
            <div key={sectionIndex} className="mb-12 last:mb-0">
              <h2 className="text-2xl lg:text-3xl mb-6 font-playfair text-[#1B3B36]">
                {section.category}
              </h2>
              
              <div className="space-y-4">
                {section.questions.map((faq, faqIndex) => {
                  const globalIndex = sectionIndex * 10 + faqIndex;
                  const isOpen = openIndex === globalIndex;
                  
                  return (
                    <div 
                      key={faqIndex} 
                      className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
                    >
                      <button
                        onClick={() => setOpenIndex(isOpen ? null : globalIndex)}
                        className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                      >
                        <h3 className="text-lg font-playfair text-[#1B3B36] pr-4">
                          {faq.question}
                        </h3>
                        <ChevronDown 
                          className={`w-5 h-5 text-[#1B3B36] flex-shrink-0 transition-transform duration-300 ${
                            isOpen ? 'transform rotate-180' : ''
                          }`}
                        />
                      </button>
                      
                      <div 
                        className={`overflow-hidden transition-all duration-300 ${
                          isOpen ? 'max-h-96' : 'max-h-0'
                        }`}
                      >
                        <div className="px-6 pb-5 pt-2">
                          <p className="text-[#6B7280] font-inter leading-relaxed">
                            {faq.answer}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Still Have Questions CTA */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl lg:text-4xl mb-6 font-playfair">Still Have Questions?</h2>
          <p className="text-xl text-[#6B7280] mb-10 font-inter">
            Our team is here to help. Contact us for personalized assistance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="bg-[#1B3B36] text-white px-10 py-4 rounded-full hover:bg-[#244c43] transition-all duration-300 font-inter font-medium"
            >
              Contact Us
            </a>
            <a
              href="tel:+15551234567"
              className="border-2 border-[#1B3B36] text-[#1B3B36] px-10 py-4 rounded-full hover:bg-[#1B3B36] hover:text-white transition-all duration-300 font-inter font-medium"
            >
              Call Now
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}