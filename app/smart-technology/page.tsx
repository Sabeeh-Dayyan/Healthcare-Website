import Image from "next/image"
import {
  Smartphone,
  Brain,
  AlertTriangle,
  TrendingUp,
  Activity,
  Zap,
} from "lucide-react"

import aiVisual from "./ai-visual.jpg"


export default function SmartTechnologyPage() {
  const portalFeatures = [
    "Secure messaging with your care team",
    "Access to medical records and test results",
    "Medication tracking and reminders",
    "Appointment scheduling",
    "Educational resources library",
    "Health trend visualizations",
  ];

  const mobileFeatures = [
    "Real-time vital sign input",
    "Symptom logging and tracking",
    "Push notifications for appointments",
    "Video visit capabilities",
    "Medication refill requests",
    "Emergency contact access",
  ];

  const aiFeatures = [
    {
      icon: Brain,
      title: "Symptom Checker",
      description: "A patient-friendly tool that helps individuals understand their symptoms before their clinic visit or consultation.",
    },
    {
      icon: AlertTriangle,
      title: "Predictive Alerts",
      description: "Early warning system that notifies your care team of concerning trends, enabling proactive intervention.",
    },
    {
      icon: TrendingUp,
      title: "Clinical Decision Support (CDS)",
      description: "Evidence-based recommendations help your provider make informed decisions about your care plan.",
    },
  ];

  const healthMetrics = [
    { label: "Blood Pressure", value: "120/80", status: "Normal Range", statusColor: "text-[#10B981]", icon: Activity },
    { label: "Heart Rate", value: "72 bpm", status: "Normal Range", statusColor: "text-[#10B981]", icon: Activity },
    { label: "Blood Glucose", value: "145 mg/dL", status: "Slightly Elevated", statusColor: "text-[#F59E0B]", icon: AlertTriangle },
    { label: "Weight", value: "165 lbs", status: "On Track", statusColor: "text-[#10B981]", icon: TrendingUp },
  ];

  return (
    <div className="font-inter">
      {/* Hero Section */}
      <section className="bg-[#1B3B36] text-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-4xl lg:text-5xl font-bold mb-4 font-playfair">
            Smart Technology
          </h1>
          <p className="text-lg text-gray-200 max-w-2xl">
            Advanced digital tools and AI-powered insights that enhance your care experience and empower better health outcomes.
          </p>
        </div>
      </section>



      {/* Mobile App */}
      <section className="py-16 lg:py-20 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Phone Illustration */}
            <div className="flex justify-center lg:justify-start">
              <div className="relative">
                {/* Phone Frame - Exact replica */}
                <div className="w-72 h-[580px] bg-white rounded-[3.5rem] border-[14px] border-[#1B3B36] shadow-2xl p-6 flex flex-col relative">
                  {/* Notch/Camera cutout */}
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-7 bg-[#1B3B36] rounded-b-3xl"></div>

                  {/* Status bar area */}
                  <div className="flex justify-center mb-6 mt-4">
                    <div className="w-24 h-1.5 bg-gray-300 rounded-full"></div>
                  </div>

                  {/* Content Area */}
                  <div className="flex-1 space-y-6">
                    {/* Profile section */}
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                        <span className="text-gray-400 text-xl">○</span>
                      </div>
                      <div className="flex-1 space-y-2">
                        <div className="h-2 bg-gray-200 rounded w-full"></div>
                        <div className="h-2 bg-gray-200 rounded w-2/3"></div>
                      </div>
                    </div>

                    {/* Main action button */}
                    <div className="bg-[#1B3B36] h-14 rounded-xl"></div>

                    {/* Text content */}
                    <div className="space-y-3 pt-4">
                      <div className="h-2 bg-gray-200 rounded w-full"></div>
                      <div className="h-2 bg-gray-200 rounded w-5/6"></div>
                      <div className="h-2 bg-gray-200 rounded w-4/6"></div>
                    </div>

                    {/* Additional content blocks */}
                    <div className="space-y-3 pt-6">
                      <div className="h-2 bg-gray-200 rounded w-full"></div>
                      <div className="h-2 bg-gray-200 rounded w-3/4"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Content */}
            <div>
              <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 bg-[#1B3B36] rounded-full">
                <Smartphone className="w-4 h-4 text-white" />
                <span className="text-sm font-medium text-white">Mobile Platform</span>
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold mb-4 font-playfair text-[#1B3B36]">
                Mobile App
              </h2>
              <p className="text-[#6B7280] text-base mb-6 leading-relaxed">
                Healthcare at your fingertips. Our mobile app puts all the power of the patient portal in your pocket, with features designed specifically for on-the-go health management.
              </p>

              <ul className="space-y-3 mb-8">
                {mobileFeatures.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 text-[#1B3B36] text-base">
                    <span className="text-[#1B3B36] mt-1.5">•</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="flex gap-4">
                <button className="px-6 py-3 bg-[#1B3B36] text-white rounded-full hover:bg-[#244c43] transition-all duration-300 font-medium text-base">
                  Download iOS
                </button>
                <button className="px-6 py-3 border-2 border-[#1B3B36] text-[#1B3B36] rounded-full hover:bg-[#1B3B36] hover:text-white transition-all duration-300 font-medium text-base">
                  Download Android
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Intelligent Health Insights */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 bg-[#F5F5F5] rounded-full">
              <Zap className="w-4 h-4 text-[#1B3B36]" />
              {/* <span className="text-sm font-medium text-[#1B3B36]">AI-Powered</span> */}
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4 font-playfair text-[#1B3B36]">
              Intelligent Health Insights
            </h2>
            <p className="text-[#6B7280] text-base max-w-3xl mx-auto">
              Our platform leverages artificial intelligence and clinical decision support systems to provide proactive, personalized care that adapts to your unique health profile.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {aiFeatures.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <div key={i} className="bg-[#F5F5F5] rounded-2xl p-8">
                  <div className="inline-flex items-center justify-center w-14 h-14 bg-[#1B3B36] rounded-2xl mb-6">
                    <Icon className="w-7 h-7 text-white" strokeWidth={1.5} />
                  </div>
                  <h4 className="text-lg font-bold mb-3 text-[#1B3B36]">
                    {feature.title}
                  </h4>
                  <p className="text-[#6B7280] text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>



          {/* Real-Time Dashboard */}
          <div className="mt-16 bg-[#FAF8F5] rounded-2xl p-8 lg:p-12">
            <h3 className="text-2xl lg:text-3xl font-bold mb-8 text-center text-[#1B3B36] font-playfair">
              Real-Time Health Monitoring Dashboard
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {healthMetrics.map((metric, i) => {
                const Icon = metric.icon;
                return (
                  <div key={i} className="bg-white rounded-xl p-6 border border-gray-200">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-sm text-[#6B7280] font-medium">{metric.label}</span>
                      <Icon className={`w-5 h-5 ${metric.statusColor}`} strokeWidth={2} />
                    </div>
                    <div className="text-2xl font-bold text-[#1B3B36] mb-2">{metric.value}</div>
                    <span className={`text-xs font-medium ${metric.statusColor}`}>{metric.status}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>


      {/* FULL IMAGE SECTION (NEW) */}
      <section className="relative w-full h-[70vh]">
        <Image
          src={aiVisual}
          alt="AI Healthcare Visualization"
          fill
          className="object-cover"
          priority
        />
      </section>


      {/* CTA Section */}
      <section className="py-16 lg:py-20 bg-[#1B3B36] text-white text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4 font-playfair">
            Experience the Future of Healthcare
          </h2>
          <p className="text-lg text-gray-300 mb-8">
            See how our smart technology platform can transform your health management.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://clinic.prevhealth.us/book-appointment"
              className="inline-block px-10 py-4 bg-[#C5A572] text-white rounded-full hover:bg-[#b89662] transition-all duration-300 font-medium text-base"
            >
              Book an Appointment Today
            </a>
            <a
              href="tel:+15550000000"
              className="inline-block px-10 py-4 border-2 border-white text-white rounded-full hover:bg-white hover:text-[#1B3B36] transition-all duration-300 font-medium text-base"
            >
              Call to Book an Appointment 
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

