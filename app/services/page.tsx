import {
  Activity,
  Heart,
  Bell,
  FileText,
  CheckCircle,
  TrendingUp,
  ArrowRight,
} from "lucide-react";

import Link from "next/link";

export default function ServicesPage() {
  const rpmFeatures = [
    "CPT Code 99453, 99454, 99457, 99458 Compliance",
    "FDA-approved connected devices (blood pressure, glucose, weight, pulse oximetry)",
    "Real-time vital sign monitoring and alerts",
    "Automated data transmission to clinical dashboard",
    "Monthly clinical review and care adjustments",
    "24/7 remote monitoring capabilities",
  ];

  const ccmFeatures = [
    "CPT Code 99490, 99439 Compliant",
    "Comprehensive care planning for chronic conditions",
    "Minimum 20 minutes of non-face-to-face care per month",
    "Medication management and reconciliation",
    "Care coordination across multiple providers",
    "Patient education and self-management support",
  ];

  const eligibleConditions = [
    "Diabetes",
    "Hypertension",
    "COPD",
    "Heart Disease",
    "Asthma",
  ];

  const enhancedFeatures = [
    {
      icon: Bell,
      title: "Real-Time Alerts",
      description:
        "Instant notifications for abnormal readings, enabling proactive intervention.",
    },
    {
      icon: FileText,
      title: "Care Plan Development",
      description:
        "Personalized, evidence-based care plans tailored to your health needs.",
    },
    {
      icon: TrendingUp,
      title: "Progress Tracking",
      description:
        "Visual dashboards and reports showing your health trends over time.",
    },
  ];

  return (
    <div className="font-inter">
      {/* HERO */}
      <section className="bg-[#1B3B36] text-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-4xl lg:text-5xl font-bold mb-4 font-playfair">
            In-Clinic Consultations
          </h1>
          <p className="text-lg text-gray-200 max-w-2xl mb-10">

            Located at our Smart Care Hub, patients can meet with Nurse Practitioners, undergo limited diagnostics, and connect with virtual specialists. We offer:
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
              Book an Appointment Now
              <ArrowRight className="w-5 h-5" />
            </Link>
        </div>
      </section>

      {/* RPM Section */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left Content */}
            <div>
              <div className="inline-flex items-center gap-2 mb-4">
                <Activity className="w-5 h-5 text-[#1B3B36]" />
                <span className="text-sm font-medium text-[#1B3B36]">Core Service</span>
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold mb-4 font-playfair text-[#1B3B36]">
                Remote Patient Monitoring (RPM)
              </h2>
              <p className="text-[#6B7280] text-base mb-8 leading-relaxed">
                Our Remote Patient Monitoring program uses connected medical devices to track your vital signs in real-time, allowing our clinical team to detect potential health issues before they become serious.
              </p>

              {/* How It Works */}
              <div className="bg-[#F5F1E8] rounded-xl p-6 mb-6">
                <h3 className="text-lg font-bold mb-3 text-[#1B3B36]">How It Works</h3>
                <p className="text-[#6B7280] text-sm leading-relaxed">
                  You'll receive FDA-approved monitoring devices that automatically transmit your health data to our secure platform. Our nurse practitioners review your data daily and reach out if any anomalies are detected.
                </p>
              </div>
            </div>

            {/* Right Features Box */}
            <div className="border-2 border-[#1B3B36] rounded-2xl p-8">
              <h3 className="text-xl font-bold mb-6 text-[#1B3B36]">RPM Program Features</h3>
              <div className="space-y-4">
                {rpmFeatures.map((f, i) => (
                  <div key={i} className="flex gap-3 items-start">
                    <CheckCircle className="w-5 h-5 text-[#1B3B36] flex-shrink-0 mt-0.5" strokeWidth={2} />
                    <span className="text-[#1B3B36] text-sm">{f}</span>
                  </div>
                ))}
              </div>

              {/* Medicare Banner */}
              <div className="mt-6 bg-[#1B3B36] rounded-lg p-4 text-white">
                <h4 className="font-bold text-sm mb-1">Medicare & Most Insurance Accepted</h4>
                <p className="text-xs text-gray-300">Eligible patients can enroll at no additional cost</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CCM Section */}
      <section className="py-16 lg:py-20 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left Features Box */}
            <div className="border-2 border-[#1B3B36] rounded-2xl p-8">
              <h3 className="text-xl font-bold mb-6 text-[#1B3B36]">CCM Program Features</h3>
              <div className="space-y-4 mb-8">
                {ccmFeatures.map((f, i) => (
                  <div key={i} className="flex gap-3 items-start">
                    <CheckCircle className="w-5 h-5 text-[#1B3B36] flex-shrink-0 mt-0.5" strokeWidth={2} />
                    <span className="text-[#1B3B36] text-sm">{f}</span>
                  </div>
                ))}
              </div>

              {/* Eligible Conditions */}
              <div className="border-t border-gray-300 pt-6">
                <h4 className="text-base font-bold mb-4 text-[#1B3B36]">Eligible Conditions</h4>
                <div className="flex flex-wrap gap-3">
                  {eligibleConditions.map((condition, i) => (
                    <span
                      key={i}
                      className="px-4 py-2 bg-white border border-gray-300 rounded-full text-sm text-[#1B3B36]"
                    >
                      {condition}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Content */}
            <div>
              <div className="inline-flex items-center gap-2 mb-4">
                <Heart className="w-5 h-5 text-[#1B3B36]" />
                <span className="text-sm font-medium text-[#1B3B36]">Core Service</span>
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold mb-4 font-playfair text-[#1B3B36]">
                Chronic Care Management (CCM)
              </h2>
              <p className="text-[#6B7280] text-base mb-8 leading-relaxed">
                For patients managing two or more chronic conditions, our CCM program provides comprehensive, ongoing support to help you live your healthiest life.
              </p>

              {/* Dedicated Support */}
              <div className="bg-white rounded-xl p-6 mb-6 border border-gray-200">
                <h3 className="text-lg font-bold mb-3 text-[#1B3B36]">Dedicated Support</h3>
                <p className="text-[#6B7280] text-sm leading-relaxed">
                  You'll have a dedicated care coordinator who works closely with your nurse practitioner to ensure all aspects of your care are managed effectively and efficiently.
                </p>
              </div>

              {/* Evidence-Based Care */}
              <div className="bg-white rounded-xl p-6 border border-gray-200">
                <h3 className="text-lg font-bold mb-3 text-[#1B3B36]">Evidence-Based Care</h3>
                <p className="text-[#6B7280] text-sm leading-relaxed">
                  Our clinical protocols are based on the latest medical research and guidelines, ensuring you receive the most effective treatments.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Care Features */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4 font-playfair text-[#1B3B36]">
              Enhanced Care Features
            </h2>
            <p className="text-[#6B7280] text-base max-w-2xl mx-auto">
              Technology-driven tools that make managing your health easier and more effective.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {enhancedFeatures.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <div key={i} className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-[#1B3B36] rounded-full mb-6">
                    <Icon className="w-8 h-8 text-white" strokeWidth={1.5} />
                  </div>
                  <h4 className="text-xl font-bold mb-3 font-playfair text-[#1B3B36]">
                    {feature.title}
                  </h4>
                  <p className="text-[#6B7280] text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-20 bg-[#1B3B36] text-white text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4 font-playfair">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-gray-300 mb-8">
            Contact us today to learn more about our services and how we can support your health journey.
          </p>
          <a
            href="tel:+15550000000"
            className="inline-block px-10 py-4 bg-[#C5A572] text-white rounded-full hover:bg-[#b89662] transition-all duration-300 font-medium text-base"
          >
            Call To Book an Appointment
          </a>
        </div>
      </section>
    </div>
  );
}