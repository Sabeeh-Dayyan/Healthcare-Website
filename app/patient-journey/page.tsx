import { UserPlus, ClipboardCheck, Package, Video, Activity, Users } from "lucide-react";
import Link from "next/link";

export default function PatientJourneyPage() {
  const steps = [
    { 
      number: "01", 
      icon: UserPlus, 
      title: "Registration",
      shortDesc: "Get started with our simple enrollment process",
      details: [
        "Provide basic information and insurance details",
        "Review and sign consent forms electronically",
        "Receive welcome packet and care team introduction"
      ]
    },
    { 
      number: "02", 
      icon: ClipboardCheck, 
      title: "Assessment",
      shortDesc: "Comprehensive health evaluation",
      details: [
        "Review medical history and current conditions",
        "Discuss health goals and concerns",
        "Develop personalized care plan"
      ]
    },
    { 
      number: "03", 
      icon: Package, 
      title: "Device Delivery",
      shortDesc: "Receive your monitoring equipment",
      details: [
        "Customized device package based on your needs",
        "Free shipping and setup instructions",
        "Technical support contact information"
      ]
    },
    { 
      number: "04", 
      icon: Video, 
      title: "Onboarding",
      shortDesc: "Learn to use your devices and platform",
      details: [
        "Step-by-step device setup assistance",
        "Patient portal and mobile app walkthrough",
        "Q&A session with care team"
      ]
    },
    { 
      number: "05", 
      icon: Activity, 
      title: "Continuous Monitoring",
      shortDesc: "24/7 health tracking and support",
      details: [
        "Automatic vital sign transmission",
        "Daily data review by clinical team",
        "Proactive alerts and regular check-ins"
      ]
    },
    { 
      number: "06", 
      icon: Users, 
      title: "Care Coordination",
      shortDesc: "Ongoing support and care optimization",
      details: [
        "Monthly clinical review and care plan updates",
        "Direct messaging with care team",
        "Coordinated care across all your providers"
      ]
    },
  ];

  return (
    <div className="font-inter">
      {/* Hero Section */}
      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold mb-4 font-playfair text-[#1B3B36]">
            Six Simple Steps to Better Health
          </h1>
          <p className="text-lg text-[#6B7280] max-w-2xl mx-auto">
            Our streamlined process makes it easy to get started and stay engaged with your care.
          </p>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-12 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          {/* Timeline Visual */}
          <div className="relative mb-16">
            {/* Connecting Line */}
            <div className="absolute top-8 left-0 right-0 h-0.5 bg-[#C5A572]" style={{width: 'calc(100% - 64px)', left: '32px'}}></div>
            
            {/* Timeline Steps */}
            <div className="grid grid-cols-6 gap-4">
              {steps.map((step, i) => {
                const Icon = step.icon;
                return (
                  <div key={i} className="flex flex-col items-center relative">
                    {/* Number Badge */}
                    <div className="w-8 h-8 bg-[#C5A572] rounded-full flex items-center justify-center text-white text-xs font-bold mb-2 relative z-10">
                      {step.number}
                    </div>
                    {/* Icon Circle */}
                    <div className="w-16 h-16 bg-[#1B3B36] rounded-full flex items-center justify-center mb-3 shadow-lg">
                      <Icon className="w-8 h-8 text-white" strokeWidth={1.5} />
                    </div>
                    {/* Title */}
                    <span className="text-xs font-bold text-center text-[#1B3B36]">
                      {step.title}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Detailed Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {steps.map((step, i) => {
              return (
                <div key={i} className="bg-[#F5F1E8] rounded-2xl p-8 border border-gray-200">
                  {/* Badge */}
                  <div className="inline-flex items-center justify-center w-10 h-10 bg-[#C5A572] rounded-full text-white text-sm font-bold mb-4">
                    {step.number}
                  </div>
                  
                  {/* Title */}
                  <h3 className="text-xl font-bold mb-2 text-[#1B3B36] font-playfair">
                    {step.title}
                  </h3>
                  
                  {/* Short Description */}
                  <p className="text-sm text-[#6B7280] mb-4">
                    {step.shortDesc}
                  </p>
                  
                  {/* Details List */}
                  <ul className="space-y-2">
                    {step.details.map((detail, j) => (
                      <li key={j} className="flex items-start gap-2 text-[#1B3B36] text-sm">
                        <span className="text-[#C5A572] mt-1.5 flex-shrink-0">→</span>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* What to Expect Section */}
      <section className="py-16 lg:py-20 bg-[#FAF8F5]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4 font-playfair text-[#1B3B36]">
              What to Expect
            </h2>
            <p className="text-[#6B7280] text-base max-w-2xl mx-auto">
              Your journey with PrevHealth is designed to be seamless, supportive, and personalized to your unique needs
            </p>
          </div>

          <div className="space-y-8">
            {/* Personalized Care */}
            <div className="bg-white rounded-2xl p-8 border border-gray-200">
              <h3 className="text-xl font-bold mb-3 text-[#1B3B36] font-playfair">
                Personalized Care
              </h3>
              <p className="text-[#6B7280] text-base leading-relaxed">
                Every patient receives a customized care plan based on their unique health needs, 
                goals, and medical history. Our team works with you to create a plan that fits your lifestyle.
              </p>
            </div>
            
            {/* Continuous Support */}
            <div className="bg-white rounded-2xl p-8 border border-gray-200">
              <h3 className="text-xl font-bold mb-3 text-[#1B3B36] font-playfair">
                Continuous Support
              </h3>
              <p className="text-[#6B7280] text-base leading-relaxed">
                You're never alone on your health journey. Our care coordinators are available to answer 
                questions, provide guidance, and adjust your care plan as your needs evolve.
              </p>
            </div>
            
            {/* Technology-Enabled Care */}
            <div className="bg-white rounded-2xl p-8 border border-gray-200">
              <h3 className="text-xl font-bold mb-3 text-[#1B3B36] font-playfair">
                Technology-Enabled Care
              </h3>
              <p className="text-[#6B7280] text-base leading-relaxed">
                Access your health data anytime through our patient portal, receive timely alerts, 
                and connect with your care team via secure messaging or video calls.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-20 bg-[#1B3B36] text-white text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4 font-playfair">
            Ready to Begin Your Journey?
          </h2>
          <p className="text-lg text-gray-300 mb-8">
            Start your path to better health today. Our team is ready to support you every step of the way.
          </p>
          <Link
            href="https://clinic.prevhealth.us/book-appointment"
            className="inline-block px-10 py-4 bg-[#C5A572] text-white rounded-full hover:bg-[#b89662] transition-all duration-300 font-medium text-base"
          >
            Book an Appointment 
          </Link>
        </div>
      </section>
    </div>
  );
}