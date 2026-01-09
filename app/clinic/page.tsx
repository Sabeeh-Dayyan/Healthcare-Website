import { MapPin, Clock, Video, DoorOpen, Users, Wifi, Coffee, Accessibility, Phone, Mail, ExternalLink } from 'lucide-react';
import { Activity, Stethoscope, Heart } from 'lucide-react';
export default function ClinicPage() {
  const amenities = [
    {
      icon: Video,
      title: 'Telehealth Kiosks',
      description: 'Private booths equipped with high-definition video conferencing for virtual consultations.'
    },
    {
      icon: DoorOpen,
      title: 'Private Exam Rooms',
      description: 'Comfortable, fully-equipped examination rooms for in-person assessments.'
    },
    {
      icon: Users,
      title: 'Coordinator Desk',
      description: 'Dedicated space for care coordinators to provide personalized support and guidance.'
    },
    {
      icon: Activity,
      title: 'Diagnostic Tools',
      description: 'Essential on-site equipment for checking vitals and performing basic health screenings.'
    },
    {
      icon: Stethoscope,
      title: 'Expert Medical Staff',
      description: 'Certified nurse practitioners and healthcare professionals ready to treat your needs.'
    },
    {
      icon: Heart,
      title: 'Compassionate Care',
      description: 'A welcoming, patient-first environment focused on your long-term well-being.'
    },
  ];


  // Using the Google Maps Embed API format for the specific address
  const mapSrc = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3108.665726269666!2d-77.25936672346616!3d38.80939677174246!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89b6a8ef1da46de9%3A0x312c32cf9092f1f8!2sPrevHealth!5e0!3m2!1sen!2sus!4v1703289000000!5m2!1sen!2sus";
  const mapLink = "https://www.google.com/maps/place/PrevHealth/@38.8093968,-77.2567918,17z/data=!3m1!4b1!4m6!3m5!1s0x89b6a8ef1da46de9:0x312c32cf9092f1f8!8m2!3d38.8093968!4d-77.2567918!16s%2Fg%2F11y2h8n1_4?entry=ttu";

  return (
    <div>
      {/* Hero Section with Map */}
      <section className="bg-[#1B3B36] text-white pt-20 pb-32 lg:pt-24 lg:pb-40 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">

            {/* Left Column: Text */}
            <div className="max-w-2xl">
              <h1 className="text-4xl lg:text-5xl mb-6 font-playfair">Our Clinic</h1>
              <p className="text-xl text-gray-200 font-inter leading-relaxed mb-8">
                A modern healthcare facility designed with your comfort and convenience in mind.

               </p>
            </div>

            {/* Right Column: Map Iframe */}
            <div className="relative w-full">
              {/* Map Container with nice border/shadow */}
              <div className="rounded-xl overflow-hidden shadow-2xl border-4 border-[#C5A572]/20 h-[300px] w-full bg-gray-100 relative z-10">
                <iframe
                  src={mapSrc}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="PrevHealth Location"
                ></iframe>
              </div>

              {/* View in Maps Link */}
              <div className="mt-3 text-right">
                <a
                  href={mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-sm font-medium text-[#C5A572] hover:text-white transition-colors gap-1"
                >
                  View in Google Maps
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Location & Contact */}
      <section className="py-12 bg-white relative z-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-6 -mt-24">
            <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
              <div className="inline-flex items-center justify-center w-14 h-14 bg-[#1B3B36] rounded-full mb-4">
                <MapPin className="w-7 h-7 text-white" />
              </div>
              <h4 className="text-lg font-playfair text-[#1B3B36] mb-2">Location</h4>
              <p className="text-[#6B7280] font-inter">
              PrevHealth 8988 Fern Park  <br /> 
              Dr Suite 101, Burke,   <br />
               VA 22015, United States
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
              <div className="inline-flex items-center justify-center w-14 h-14 bg-[#1B3B36] rounded-full mb-4">
                <Phone className="w-7 h-7 text-white" />
              </div>
              <h4 className="text-lg font-playfair text-[#1B3B36] mb-2">Phone</h4>
              <p className="text-[#6B7280] font-inter">
                 (571) 650-2533<br />
                <span className="text-sm">24/7 Support Available</span>
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
              <div className="inline-flex items-center justify-center w-14 h-14 bg-[#1B3B36] rounded-full mb-4">
                <Mail className="w-7 h-7 text-white" />
              </div>
              <h4 className="text-lg font-playfair text-[#1B3B36] mb-2">Email</h4>
              <p className="text-[#6B7280] font-inter">
                info@prevhealth.us<br />
                <span className="text-sm">24hr response time</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Amenities */}
      <section className="py-20 lg:py-24 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl mb-4 font-playfair text-[#1B3B36]">Clinic Amenities</h2>
            <p className="text-[#6B7280] text-lg font-inter">
              Modern facilities designed for your comfort and care
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {amenities.map((amenity, i) => {
              const Icon = amenity.icon;
              return (
                <div key={i} className="bg-white rounded-2xl p-8 hover:shadow-lg transition-shadow duration-300">
                  <div className="inline-flex items-center justify-center w-14 h-14 bg-[#1B3B36] rounded-full mb-4">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h4 className="text-xl mb-3 font-playfair text-[#1B3B36]">{amenity.title}</h4>
                  <p className="text-[#6B7280] font-inter leading-relaxed">{amenity.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>


      {/* Map Section (Bottom) */}
      <section className="py-20 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl mb-4 font-playfair text-[#1B3B36]">Visit Us</h2>
            <p className="text-[#6B7280] text-lg font-inter">
              Conveniently located in Burke, VA
            </p>
          </div>

          <div className="bg-gray-200 rounded-2xl overflow-hidden shadow-lg border border-gray-300" style={{ height: '450px' }}>
            <iframe
              src={mapSrc}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="PrevHealth Location Bottom Map"
            ></iframe>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-24 bg-[#1B3B36] text-white text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl lg:text-4xl mb-6 font-playfair">Schedule Your Visit</h2>
          <p className="text-xl text-gray-200 mb-10 font-inter">
            Book an appointment or tour our facility today
          </p>
          <a
            href="https://clinic.prevhealth.us/book-appointment"
            className="inline-block bg-[#C5A572] text-white px-10 py-4 rounded-full hover:bg-[#b89662] transition-all duration-300 font-inter font-medium"
          >
            Book Appointment
          </a>
        </div>
      </section>
    </div>
  );
}