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

export default function Home() {
  const services = [
    {
      icon: Activity,
      title: "Remote Patient Monitoring",
      description:
        "Real-time health tracking with connected devices and continuous care support.",
    },
    {
      icon: Heart,
      title: "Chronic Care Management",
      description:
        "Comprehensive management for chronic conditions with personalized care plans.",
      highlighted: true,
    },
    {
      icon: Users,
      title: "Care Coordination",
      description:
        "Dedicated coordinators ensuring seamless healthcare experiences.",
    },
  ];


  const reasons = [
    {
      icon: Smartphone,
      title: "Local Care with Virtual Reach",
      description:
        "Get the best of both worlds. Visit our clinic for hands-on treatment or connect with doctors online from home for quick advice.",
    },
    {
      icon: Activity,
      title: "Real-Time Patient Monitoring",
      description:
        "We use smart technology to track your vitals remotely, allowing us to catch issues early and adjust your care plan instantly.",
    },
    {
      icon: Monitor,
      title: "Smart Patient Portals & Apps",
      description:
        "Take control of your health. Schedule appointments, view test results, and message your doctor directly through our secure app.",
    },
  ];

  return (
    <>
      {/* HERO */}
      <section className="bg-[#1B3B36] text-white py-24 lg:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-4xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl leading-tight mb-6 font-playfair">
              Bringing Adult Primary Care <br className="hidden sm:block" /> to Your Community
            </h1>

            <p className="text-lg sm:text-xl text-gray-200 max-w-2xl mb-10 font-inter">

              At PrevHealth, we deliver personalized, patient-centric care tailored for adults, ensuring accessible and comprehensive health services for the communities we serve.
            </p>
            <a
              href="tel:+15550000000"
              className="inline-flex items-center gap-2 bg-[#C5A572] px-10 py-4 rounded-full font-medium hover:bg-[#b89662] transition-all duration-300 font-inter"
            >
              Schedule your consultation
            </a>
            <Link
              href="https://clinic.prevhealth.us/book-appointment"
              className="inline-flex items-center gap-2 bg-[#C5A572] px-10 py-4 rounded-full font-medium hover:bg-[#b89662] transition-all duration-300 font-inter mx-10"
            >
              Book an Appointment Today!
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE */}
      <section className="bg-[#FAF8F5] py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl mb-4 font-playfair text-[#1B3B36]">
              Why Choose PrevHealth
            </h2>
            <p className="text-[#6B7280] font-inter text-lg">
              PrevHealth is more than a clinic, we’re dedicated to providing patient-centered, tech-enabled primary adult care. Our experienced healthcare professionals combine community-focused care with advanced technology to deliver real results.


            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {reasons.map((item, i) => {
              const Icon = item.icon;
              return (
                <div
                  key={i}
                  className="bg-white rounded-2xl p-10 shadow-sm hover:shadow-md transition-shadow duration-300"
                >
                  <div className="w-14 h-14 bg-[#1B3B36] rounded-full flex items-center justify-center mb-6">
                    <Icon className="text-white w-7 h-7" />
                  </div>
                  <h4 className="text-xl mb-3 font-playfair text-[#1B3B36]">{item.title}</h4>
                  <p className="text-[#6B7280] leading-relaxed font-inter">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CORE SERVICES */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl mb-4 font-playfair text-[#1B3B36]">Our Core Services</h2>
            <p className="text-[#6B7280] font-inter text-lg">
              Technology-enabled care solutions designed to keep you healthy and connected.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, i) => {
              const Icon = service.icon;
              return (
                <div
                  key={i}
                  className={`rounded-2xl p-10 border-2 transition-all duration-300 ${service.highlighted
                    ? "border-[#1B3B36] shadow-md"
                    : "border-gray-200 hover:border-[#1B3B36]"
                    }`}
                >
                  <Icon className="w-10 h-10 text-[#1B3B36] mb-6" />
                  <h4 className="text-xl mb-3 font-playfair text-[#1B3B36]">{service.title}</h4>
                  <p className="text-[#6B7280] mb-6 font-inter">
                    {service.description}
                  </p>
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-2 text-[#1B3B36] hover:text-[#C5A572] transition-colors font-inter font-medium"
                  >
                    Learn More
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-14">
            <Link
              href="/services"
              className="inline-block bg-[#1B3B36] text-white px-10 py-4 rounded-full hover:bg-[#244c43] transition-all duration-300 font-inter font-medium"
            >
              Explore All Services
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#FAF8F5] py-20 lg:py-24">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl sm:text-4xl mb-6 font-playfair text-[#1B3B36]">
            Ready to Transform Your Healthcare Experience?
          </h2>
          <p className="text-[#6B7280] mb-10 font-inter text-lg">
            Join thousands of patients who trust PrevHealth for their primary care needs.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="https://clinic.prevhealth.us/book-appointment"
              className="bg-[#1B3B36] text-white px-10 py-4 rounded-full hover:bg-[#244c43] transition-all duration-300 font-inter font-medium"
            >
              Book An Appointemnt
            </Link>
            <Link
              href="/patient-journey"
              className="border-2 border-[#1B3B36] text-[#1B3B36] px-10 py-4 rounded-full hover:bg-[#1B3B36] hover:text-white transition-all duration-300 font-inter font-medium"
            >
              View Patient Journey
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}