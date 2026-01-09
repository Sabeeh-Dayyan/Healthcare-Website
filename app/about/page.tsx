import { Target, Stethoscope, HeadphonesIcon } from 'lucide-react';
import Link from "next/link";
import {
  ArrowRight,
  Shield,
  Heart,
  Activity,
  Users,
  Clock,
  Award,
  Monitor,
  Smartphone,
} from "lucide-react";


export default function AboutPage() {
  const team = [
    {
      role: 'Nurse Practitioners',
      icon: Stethoscope,
      description: 'Board-certified professionals with extensive experience in adult primary care and chronic disease management.'
    },
    {
      role: 'Care Coordinators',
      icon: HeadphonesIcon,
      description: 'Dedicated support staff ensuring seamless communication and personalized care coordination.'
    },
    {
      role: 'Clinical Specialists',
      icon: Award,
      description: 'Expert team members specializing in remote patient monitoring and technology integration.'
    },
  ];

  const values = [
    { title: 'Compassion', description: 'Every patient deserves empathetic, personalized care.' },
    { title: 'Innovation', description: 'Leveraging technology to enhance patient outcomes.' },
    { title: 'Accessibility', description: 'Making quality healthcare available to all communities.' },
    { title: 'Excellence', description: 'Committed to the highest standards of medical care.' },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-[#1B3B36] text-white py-24 lg:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl">
            <h1 className="text-4xl lg:text-5xl mb-6 font-playfair">About PrevHealth</h1>
            <p className="text-xl text-gray-200 font-inter leading-relaxed mb-10">
              We're on a mission to transform primary care through technology, compassion, and preventive health strategies.
            </p>

            <a
              href="tel:+15550000000"
              className="inline-flex items-center gap-2 bg-[#C5A572] px-10 py-4 rounded-full font-medium hover:bg-[#b89662] transition-all duration-300 font-inter"
            >
              Call To Book an Appointment
            </a>
            <Link

              href="https://clinic.prevhealth.us/book-appointment"
              className="inline-flex items-center gap-2 bg-[#C5A572] px-10 py-4 rounded-full font-medium hover:bg-[#b89662] transition-all duration-300 font-inter mx-10"
            >
              Schedule your appointment Now!
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Left Content */}
            <div>
              <div className="inline-flex items-center justify-center w-16 h-16 bg-[#1B3B36] rounded-full mb-6">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl lg:text-4xl mb-6 font-playfair text-[#1B3B36]">
                Our Mission
              </h2>
              <p className="text-[#6B7280] text-lg mb-6 font-inter leading-relaxed">
                PrevHealth was founded to provide accessible, high-quality primary
                adult care in different communities, starting from Burke, VA, where
                chronic conditions require consistent management. Our hybrid model
                of in-person and virtual care ensures patients receive the support
                they need, close to home or remotely.
              </p>
              <p className="text-[#6B7280] text-lg font-inter leading-relaxed">
                We combine remote patient monitoring, chronic care management, and
                dedicated care coordination to help our patients live healthier,
                fuller lives.
              </p>
            </div>

            {/* Right Image */}
            <div className="relative">
              {/* This div creates a nice frame for the image */}
              <div className="bg-[#FAF8F5] rounded-2xl p-4 lg:p-6 shadow-sm">
                <img
                  src="/pic.png"
                  alt="Nurse consulting with a patient"
                  className="w-full h-full object-cover rounded-xl shadow-md"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 lg:py-24 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl mb-4 font-playfair text-[#1B3B36]">Our Values</h2>
            <p className="text-[#6B7280] text-lg font-inter">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, i) => (
              <div key={i} className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow duration-300">
                <h4 className="text-xl mb-3 font-playfair text-[#1B3B36]">{value.title}</h4>
                <p className="text-[#6B7280] font-inter leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-[#1B3B36] rounded-full mb-6">
              <Users className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-3xl lg:text-4xl mb-4 font-playfair text-[#1B3B36]">Our Team</h2>
            <p className="text-[#6B7280] text-lg font-inter">
              Experienced healthcare professionals dedicated to your wellbeing
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, i) => {
              const Icon = member.icon;
              return (
                <div key={i} className="bg-[#FAF8F5] rounded-2xl p-10 text-center hover:shadow-md transition-shadow duration-300">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-[#1B3B36] rounded-full mb-6">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="text-xl mb-4 font-playfair text-[#1B3B36]">{member.role}</h4>
                  <p className="text-[#6B7280] font-inter leading-relaxed">{member.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-24 bg-[#1B3B36] text-white text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl lg:text-4xl mb-6 font-playfair">Join Our Healthcare Community</h2>
          <p className="text-xl text-gray-200 mb-10 font-inter">
            Experience the PrevHealth difference with personalized, technology-enabled care.
          </p>
          <a
            href="https://clinic.prevhealth.us/book-appointment"
            className="inline-block bg-[#C5A572] text-white px-10 py-4 rounded-full hover:bg-[#b89662] transition-all duration-300 font-inter font-medium"
          >
            Book an Appointment
          </a>
        </div>
      </section>
    </div>
  );
}