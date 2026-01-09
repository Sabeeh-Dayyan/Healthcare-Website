"use client";

import { useState } from "react";
import { Calendar, Clock, ArrowRight, X } from "lucide-react";

type Article = {
  id: number;
  category: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  featured: boolean;
  image: string;
  fullContent: {
    intro: string;
    sections: Array<{
      heading: string;
      content: string;
      image?: string;
    }>;
    conclusion: string;
  };
};

export default function NewsPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [email, setEmail] = useState("");

  const categories = ["All", "Health Tips", "Patient Care", "Clinical Updates", "Technology"];

  const articles = [
    {
      id: 1,
      category: "Health Tips",
      title: "The Top 7 Essential Benefits of Preventive Health Screenings and Annual Wellness Visits",
      excerpt: "In our busy lives, skipping a doctor's appointment can feel like a small convenience. But when it comes to your health, being proactive is the ultimate strategy...",
      date: "November 10, 2025",
      readTime: "8 min read",
      featured: true,
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=600&fit=crop",
      fullContent: {
        intro: "In our busy lives, skipping a doctor's appointment can feel like a small convenience. But when it comes to your health, being proactive is the ultimate strategy. Preventive care is the cornerstone of maintaining long-term wellness and catching potential health issues before they become serious problems.",
        sections: [
          {
            heading: "Early Detection Saves Lives",
            content: "Regular health screenings can detect diseases like cancer, diabetes, and heart disease in their earliest stages when they're most treatable. Studies show that early detection can increase survival rates by up to 90% for certain cancers. Screening tests identify problems before symptoms appear, offering less invasive treatment options and better outcomes.",
            image: "https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?w=800&h=500&fit=crop"
          },
          {
            heading: "Cost-Effective Healthcare",
            content: "Preventive care is significantly more cost-effective than treating advanced diseases. Annual checkups can save thousands of dollars by preventing serious conditions or catching them early when treatment is less expensive. Most insurance plans cover preventive services at 100%, meaning no out-of-pocket costs for vital health checks.",
            image: "https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=800&h=500&fit=crop"
          },
          {
            heading: "Building Your Health Baseline",
            content: "Regular wellness visits establish your personal health baseline, making it easier for healthcare providers to spot changes. This ongoing relationship means better, more personalized care tailored to your unique health profile and risk factors."
          },
          {
            heading: "Vaccinations and Disease Prevention",
            content: "Annual visits ensure you stay current on important vaccinations. From flu shots to specialized vaccines, staying up-to-date protects you and your community from preventable diseases.",
            image: "https://images.unsplash.com/photo-1632833239869-a37e3a5806d2?w=800&h=500&fit=crop"
          },
          {
            heading: "Mental Health Screening",
            content: "Preventive care addresses mental health through screenings for depression and anxiety. Your wellness visit provides a safe space to discuss emotional health and access support when needed.",
            image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=800&h=500&fit=crop"
          }
        ],
        conclusion: "Don't wait until you feel sick to see a doctor. Preventive health screenings are your first line of defense. Schedule your appointment today and invest in your future health."
      }
    },
    {
      id: 2,
      category: "Patient Care",
      title: "Understanding Adult Primary Care: What to Expect at PrevHealth",
      excerpt: "Navigating the healthcare system can feel complicated. For most adults, primary care is your healthcare home base...",
      date: "November 10, 2025",
      readTime: "7 min read",
      featured: false,
      image: "https://images.unsplash.com/photo-1666214280557-f1b5022eb634?w=800&h=600&fit=crop",
      fullContent: {
        intro: "Primary care is your healthcare foundation—a lasting relationship with a provider who knows your history, understands your concerns, and guides your wellness journey through every stage of life.",
        sections: [
          {
            heading: "Your Healthcare Partner",
            content: "A primary care physician coordinates all aspects of your medical care, from preventive screenings to chronic condition management. This ongoing relationship provides continuity and personalized recommendations based on your complete health picture.",
            image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=800&h=500&fit=crop"
          },
          {
            heading: "Comprehensive Services",
            content: "At PrevHealth, services include annual exams, chronic disease management, preventive screenings, vaccinations, minor procedures, and specialty care coordination. We take a holistic approach to physical, mental, and emotional wellness.",
            image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&h=500&fit=crop"
          },
          {
            heading: "Your First Visit Experience",
            content: "Your first visit focuses on getting to know you. We take comprehensive health history, discuss lifestyle and goals, perform physical examination, and order necessary lab work. This 45-60 minute visit establishes the foundation for personalized care.",
            image: "https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=800&h=500&fit=crop"
          }
        ],
        conclusion: "Finding the right primary care provider is crucial. At PrevHealth, we build lasting relationships and provide comprehensive, compassionate care. Schedule your appointment today."
      }
    },
    {
      id: 3,
      category: "Clinical Updates",
      title: "From Awareness to Action: Managing Diabetes for a Healthier Future",
      excerpt: "Managing diabetes is about empowering individuals through awareness and actionable steps to take control of their health...",
      date: "November 3, 2025",
      readTime: "9 min read",
      featured: false,
      image: "https://images.unsplash.com/photo-1631815589968-fdb09a223b1e?w=800&h=600&fit=crop",
      fullContent: {
        intro: "Diabetes management combines medical treatment with patient empowerment. With the right knowledge, support, and commitment, people with diabetes can live long, healthy, fulfilling lives.",
        sections: [
          {
            heading: "Understanding Your Diagnosis",
            content: "Whether Type 1, Type 2, or prediabetes, understanding your condition is crucial. We explain how diabetes affects the body and which lifestyle changes create the biggest impact on your health outcomes.",
            image: "https://images.unsplash.com/photo-1579154204601-01588f351e67?w=800&h=500&fit=crop"
          },
          {
            heading: "Lifestyle Modification Power",
            content: "Diet, exercise, stress management, and sleep are crucial. Our team provides personalized nutrition counseling, exercise plans, and ongoing support for sustainable changes that improve blood sugar control.",
            image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&h=500&fit=crop"
          },
          {
            heading: "Technology and Monitoring",
            content: "Continuous glucose monitors, insulin pumps, and digital health tools make managing blood sugar easier than ever. We help patients leverage these technologies for better outcomes and quality of life.",
            image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&h=500&fit=crop"
          },
          {
            heading: "Preventing Complications",
            content: "Regular checkups detect and prevent complications like heart disease, kidney disease, nerve damage, and eye problems. Proper management dramatically reduces complication risks.",
            image: "https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?w=800&h=500&fit=crop"
          }
        ],
        conclusion: "Living with diabetes doesn't mean sacrificing quality of life. Let PrevHealth be your partner in creating a personalized diabetes management plan that fits your life."
      }
    },
    {
      id: 4,
      category: "Health Tips",
      title: "How Preventive Care Reduces Emergency Visits",
      excerpt: "Proactive preventive care helps individuals avoid many emergency room trips by addressing health concerns before they become emergencies...",
      date: "September 25, 2025",
      readTime: "6 min read",
      featured: false,
      image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?w=800&h=600&fit=crop",
      fullContent: {
        intro: "Emergency room visits are stressful and costly. Preventive care addresses health concerns before they escalate, keeping you healthy and out of the emergency department.",
        sections: [
          {
            heading: "The Cost of Emergency Care",
            content: "ER visits cost $1,000-$3,000 on average, with long wait times and high stress. Many visits could be prevented with regular primary care and early intervention through preventive services.",
            image: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=800&h=500&fit=crop"
          },
          {
            heading: "Common Preventable ER Visits",
            content: "Many ER visits stem from unmanaged chronic conditions, untreated infections, and medication issues. Regular primary care prevents these emergencies through monitoring, early treatment, and proper management.",
            image: "https://images.unsplash.com/photo-1631815589968-fdb09a223b1e?w=800&h=500&fit=crop"
          },
          {
            heading: "Chronic Disease Management",
            content: "Well-managed chronic conditions rarely result in emergencies. Our comprehensive chronic care program provides monitoring, medication management, and education to prevent complications and hospitalizations.",
            image: "https://images.unsplash.com/photo-1579154204601-01588f351e67?w=800&h=500&fit=crop"
          }
        ],
        conclusion: "Preventive care builds healthcare relationships that keep you out of emergency situations. Invest in your health today to avoid costly emergencies tomorrow."
      }
    },
    {
      id: 5,
      category: "Technology",
      title: "How Remote Patient Monitoring is Transforming Healthcare",
      excerpt: "RPM enables continuous monitoring of vital signs from home, leading to better outcomes and increased patient satisfaction...",
      date: "September 15, 2025",
      readTime: "7 min read",
      featured: false,
      image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&h=600&fit=crop",
      fullContent: {
        intro: "Remote Patient Monitoring uses digital technologies to revolutionize healthcare delivery. RPM enables continuous care that meets patients where they are, improving outcomes while reducing costs.",
        sections: [
          {
            heading: "The Technology Behind RPM",
            content: "RPM uses connected devices like blood pressure monitors, glucose meters, and pulse oximeters that automatically transmit data to healthcare providers. Real-time information allows proactive interventions before minor issues become major problems.",
            image: "https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=800&h=500&fit=crop"
          },
          {
            heading: "Benefits for Patients",
            content: "Patients monitor health from home while maintaining close contact with their care team. RPM provides convenience, reduces clinic visits, and increases engagement in health management, leading to better outcomes.",
            image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=500&fit=crop"
          },
          {
            heading: "Benefits for Providers",
            content: "Providers track trends, identify concerns early, and adjust treatment plans based on real-time data. This data-driven approach enables proactive care and better coordination across care teams.",
            image: "https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=800&h=500&fit=crop"
          },
          {
            heading: "RPM for Chronic Conditions",
            content: "RPM excels at managing diabetes, heart failure, hypertension, and COPD. Continuous monitoring leads to better disease control, fewer complications, and improved quality of life for chronic disease patients.",
            image: "https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?w=800&h=500&fit=crop"
          }
        ],
        conclusion: "Remote Patient Monitoring represents healthcare's future—personalized, proactive, and patient-centered. At PrevHealth, we offer RPM services that keep you connected to your care team."
      }
    },
    {
      id: 6,
      category: "Patient Care",
      title: "Chronic Care Management: Supporting Long-Term Health",
      excerpt: "Living with chronic conditions requires ongoing support. Our program provides personalized care plans and dedicated support for effective health management...",
      date: "September 5, 2025",
      readTime: "6 min read",
      featured: false,
      image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=800&h=600&fit=crop",
      fullContent: {
        intro: "Chronic Care Management provides comprehensive support for maintaining the best possible quality of life with chronic conditions through personalized care plans and dedicated support.",
        sections: [
          {
            heading: "Comprehensive Care Coordination",
            content: "Care coordinators ensure all aspects of your care are aligned. From medication management to specialist appointments, we coordinate every element of your treatment plan for optimal outcomes.",
            image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=500&fit=crop"
          },
          {
            heading: "Personalized Support",
            content: "Every patient's journey is unique. We create individualized care plans addressing your specific conditions, goals, and lifestyle. Regular check-ins ensure you stay on track with the support you need.",
            image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=800&h=500&fit=crop"
          },
          {
            heading: "Preventing Hospitalizations",
            content: "Proactive chronic care management prevents emergency visits and hospitalizations. Through regular monitoring and early intervention, we keep your conditions stable and help you avoid serious complications.",
            image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&h=500&fit=crop"
          }
        ],
        conclusion: "You don't have to manage chronic conditions alone. Our Chronic Care Management program supports you every step, helping you live your healthiest, most fulfilling life."
      }
    },
  ];

  const filteredArticles = activeFilter === "All"
    ? articles
    : articles.filter(article => article.category === activeFilter);

  const featuredArticle = articles.find(a => a.featured);
  const regularArticles = articles.filter(a => !a.featured);

  const handleSubscribe = () => {
    if (email) {
      alert(`Thank you for subscribing with ${email}`);
      setEmail("");
    }
  };

  const openArticle = (article: Article) => {
    setSelectedArticle(article);
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-[#1B3B36] text-white py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl">
            <h1 className="text-4xl lg:text-5xl mb-6 font-serif">News & Updates</h1>
            <p className="text-xl text-gray-200 leading-relaxed">
              Stay informed with the latest healthcare insights, technology updates, patient stories, and wellness tips from the PrevHealth team.
            </p>
          </div>
        </div>
      </section>

      {/* Category Filters */}
      <section className="bg-white py-8 border-b sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex gap-3 overflow-x-auto pb-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`px-6 py-2 rounded-full whitespace-nowrap font-medium transition-all duration-300 ${activeFilter === category
                  ? "bg-[#1B3B36] text-white shadow-md"
                  : "bg-gray-100 text-[#6B7280] hover:bg-gray-200 hover:shadow-sm"
                  }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Article */}
      {featuredArticle && activeFilter === "All" && (
        <section className="py-12 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <div
              onClick={() => setSelectedArticle(featuredArticle)}
              className="grid lg:grid-cols-2 gap-8 items-center cursor-pointer group"
            >
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-gray-100">
                <img
                  src={featuredArticle.image}
                  alt={featuredArticle.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
              </div>

              <div>
                <div className="inline-block px-3 py-1 bg-[#1B3B36] text-white rounded-full text-sm font-medium mb-4">
                  Featured
                </div>
                <div className="inline-block px-3 py-1 bg-[#C5A572] text-white rounded-full text-sm font-medium mb-4 ml-2">
                  {featuredArticle.category}
                </div>
                <h2 className="text-3xl lg:text-4xl mb-4 font-serif text-[#1B3B36] group-hover:text-[#C5A572] transition-colors duration-300">
                  {featuredArticle.title}
                </h2>
                <p className="text-[#6B7280] text-lg mb-6 leading-relaxed">
                  {featuredArticle.excerpt}
                </p>
                <div className="flex items-center gap-6 text-[#6B7280] mb-6">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-5 h-5" />
                    <span>{featuredArticle.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-5 h-5" />
                    <span>{featuredArticle.readTime}</span>
                  </div>
                </div>
                <div className="inline-flex items-center gap-2 bg-[#1B3B36] text-white px-8 py-3 rounded-full group-hover:bg-[#244c43] group-hover:shadow-lg transition-all duration-300 font-medium">
                  Read More
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Articles Grid */}
      <section className="py-20 lg:py-24 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {(activeFilter === "All" ? regularArticles : filteredArticles).map((article) => {
              return (
                <article
                  key={article.id}
                  onClick={() => setSelectedArticle(article)}
                  className="bg-white rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-500 flex flex-col cursor-pointer group transform hover:-translate-y-2"
                >
                  <div className="relative aspect-[16/10] bg-gray-100 overflow-hidden">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <div className="inline-block px-3 py-1 bg-[#C5A572]/10 text-[#C5A572] rounded-full text-sm font-medium mb-3 self-start group-hover:bg-[#C5A572] group-hover:text-white transition-colors duration-300">
                      {article.category}
                    </div>
                    <h4 className="text-xl mb-3 font-serif text-[#1B3B36] line-clamp-2 group-hover:text-[#C5A572] transition-colors duration-300">
                      {article.title}
                    </h4>
                    <p className="text-[#6B7280] mb-4 leading-relaxed line-clamp-3 flex-grow">
                      {article.excerpt}
                    </p>
                    <div className="flex items-center gap-4 text-sm text-[#6B7280] mb-4">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>{article.date}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{article.readTime}</span>
                      </div>
                    </div>
                    <div className="inline-flex items-center gap-2 text-[#1B3B36] group-hover:text-[#C5A572] transition-colors font-medium self-start">
                      Read Article
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Load More Button */}
          <div className="text-center mt-12">
            <button className="px-8 py-3 border-2 border-[#1B3B36] text-[#1B3B36] rounded-full hover:bg-[#1B3B36] hover:text-white hover:shadow-lg transition-all duration-300 font-medium transform hover:scale-105">
              Load More Articles
            </button>
          </div>
        </div>
      </section>

      {/* Newsletter Subscription */}
      <section className="py-20 lg:py-24 bg-[#1B3B36] text-white">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-[#C5A572] rounded-full mb-6 transform hover:scale-110 transition-transform duration-300">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </div>
          <h2 className="text-3xl lg:text-4xl mb-4 font-serif">Stay Updated on Health & Wellness</h2>
          <p className="text-xl text-gray-200 mb-8">
            Subscribe to our newsletter for weekly health tips, technology updates, and exclusive content delivered to your inbox.
          </p>
          <div className="max-w-md mx-auto">
            <div className="flex flex-col sm:flex-row gap-4 mb-4">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 px-6 py-3 rounded-full text-[#1B3B36] focus:outline-none focus:ring-2 focus:ring-[#C5A572] transition-shadow duration-300"
              />
              <button
                onClick={handleSubscribe}
                className="px-8 py-3 bg-[#C5A572] text-white rounded-full hover:bg-[#b89662] hover:shadow-lg transition-all duration-300 font-medium whitespace-nowrap transform hover:scale-105"
              >
                Subscribe
              </button>
            </div>
            <p className="text-sm text-gray-300">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </div>
        </div>
      </section>

      {/* Book Appointment CTA */}
      <section className="py-16 bg-[#1B7B7B]">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
          <h3 className="text-2xl lg:text-3xl text-white font-serif">Book Your Appointment Now</h3>
          <a
            href="https://clinic.prevhealth.us/book-appointment"
            className="inline-flex items-center gap-2 bg-[#4DB8B8] text-white px-8 py-3 rounded-full hover:bg-[#3da8a8] hover:shadow-lg transition-all duration-300 font-medium transform hover:scale-105"
          >
            BOOK NOW
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </section>

      {/* Article Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-4xl w-full my-8 relative max-h-[90vh] overflow-y-auto animate-slideUp">
            {/* Close Button */}
            <button
              onClick={() => setSelectedArticle(null)}
              className="sticky top-4 right-4 ml-auto flex items-center justify-center w-10 h-10 bg-white rounded-full shadow-lg hover:bg-gray-100 hover:shadow-xl transition-all duration-300 z-10 transform hover:scale-110 hover:rotate-90"
            >
              <X className="w-6 h-6 text-[#1B3B36]" />
            </button>

            {/* Article Content */}
            <div className="p-8 pt-0">
              {/* Header Image */}
              <div className="relative rounded-2xl overflow-hidden aspect-[21/9] bg-gray-100 mb-8">
                <img
                  src={selectedArticle.image}
                  alt={selectedArticle.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Category Badge */}
              <div className="inline-block px-4 py-2 bg-[#C5A572] text-white rounded-full text-sm font-medium mb-4">
                {selectedArticle.category}
              </div>

              {/* Title */}
              <h2 className="text-3xl lg:text-4xl mb-4 font-serif text-[#1B3B36]">
                {selectedArticle.title}
              </h2>

              {/* Meta Information */}
              <div className="flex items-center gap-6 text-[#6B7280] mb-8 pb-8 border-b">
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  <span>{selectedArticle.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  <span>{selectedArticle.readTime}</span>
                </div>
              </div>

              {/* Introduction */}
              <div className="prose prose-lg max-w-none mb-8">
                <p className="text-[#4B5563] leading-relaxed text-lg">
                  {selectedArticle.fullContent.intro}
                </p>
              </div>

              {/* Content Sections */}
              {selectedArticle.fullContent.sections.map((section, index) => (
                <div key={index} className="mb-10">
                  <h3 className="text-2xl font-serif text-[#1B3B36] mb-4">
                    {section.heading}
                  </h3>

                  {section.image && (
                    <div className="relative rounded-xl overflow-hidden aspect-[16/9] bg-gray-100 mb-6">
                      <img
                        src={section.image}
                        alt={section.heading}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                  <p className="text-[#4B5563] leading-relaxed text-lg">
                    {section.content}
                  </p>
                </div>
              ))}

              {/* Conclusion */}
              <div className="bg-[#FAF8F5] rounded-xl p-8 mb-8">
                <h3 className="text-2xl font-serif text-[#1B3B36] mb-4">
                  Conclusion
                </h3>
                <p className="text-[#4B5563] leading-relaxed text-lg">
                  {selectedArticle.fullContent.conclusion}
                </p>
              </div>

              {/* CTA */}
              <div className="text-center pt-8 border-t">
                <p className="text-[#6B7280] mb-6 text-lg">
                  Ready to take control of your health?
                </p>
                <a
                  href="https://clinic.prevhealth.us/book-appointment"
                  className="inline-flex items-center gap-2 bg-[#1B3B36] text-white px-8 py-3 rounded-full hover:bg-[#244c43] hover:shadow-lg transition-all duration-300 font-medium transform hover:scale-105"
                >
                  Book an Appointment
                  <ArrowRight className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

