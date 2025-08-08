import React from 'react';
import { ExternalLink, TrendingUp, Users, Star } from 'lucide-react';

const Portfolio = () => {
  const projects = [
    {
      title: "Palm Tree Resort",
      location: "Goa",
      type: "Boutique Resort",
      description: "Complete digital transformation with custom website design and booking engine integration",
      results: [
        { metric: "42%", label: "Increase in Direct Bookings", period: "3 months" },
        { metric: "65%", label: "Mobile Traffic Increase", period: "6 months" },
        { metric: "28%", label: "Revenue Growth", period: "12 months" }
      ],
      services: ["Website Design", "Booking Engine", "SEO Optimization", "Mobile App"],
      image: "https://images.pexels.com/photos/1134176/pexels-photo-1134176.jpeg?auto=compress&cs=tinysrgb&w=800",
      testimonial: "RoomLogic transformed our outdated website into a beautiful booking machine. Professional and fast!",
      client: "Vikram R., Owner"
    },
    {
      title: "Urban Nest Boutique Hotel",
      location: "Delhi",
      type: "Boutique Hotel",
      description: "Brand redesign with mobile app development and comprehensive digital guest experience",
      results: [
        { metric: "90%", label: "Guest Satisfaction Rate", period: "Digital Experience" },
        { metric: "55%", label: "App Adoption Rate", period: "6 months" },
        { metric: "35%", label: "Repeat Bookings Increase", period: "12 months" }
      ],
      services: ["Rebranding", "Mobile App", "Guest CRM", "Digital Experience"],
      image: "https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg?auto=compress&cs=tinysrgb&w=800",
      testimonial: "The mobile app has revolutionized how our guests interact with our services. Highly recommended!",
      client: "Rina S., General Manager"
    },
    {
      title: "CityStay Hotels",
      location: "Mumbai",
      type: "Hotel Chain",
      description: "Multi-property management system with centralized booking and operations dashboard",
      results: [
        { metric: "3x", label: "Faster Check-in Process", period: "Operations" },
        { metric: "50%", label: "Operational Efficiency", period: "6 months" },
        { metric: "25%", label: "Cost Reduction", period: "12 months" }
      ],
      services: ["PMS Development", "Multi-Property Portal", "Analytics Dashboard", "Staff Training"],
      image: "https://images.pexels.com/photos/338504/pexels-photo-338504.jpeg?auto=compress&cs=tinysrgb&w=800",
      testimonial: "Our operations have become smoother with the PMS they built for us. Highly recommend!",
      client: "Rina S., GM, CityStay Hotels"
    },
    {
      title: "Heritage Palace Resort",
      location: "Rajasthan",
      type: "Luxury Resort",
      description: "Premium website with advanced booking features and luxury guest management system",
      results: [
        { metric: "80%", label: "Online Booking Rate", period: "Direct Channel" },
        { metric: "95%", label: "Guest Experience Rating", period: "Digital Services" },
        { metric: "60%", label: "Premium Package Sales", period: "12 months" }
      ],
      services: ["Luxury Web Design", "Advanced Booking", "Guest Management", "Concierge Integration"],
      image: "https://images.pexels.com/photos/1134176/pexels-photo-1134176.jpeg?auto=compress&cs=tinysrgb&w=800",
      testimonial: "The digital experience now matches our luxury standards. Our guests love the seamless booking process.",
      client: "Maharaja Hotels Group"
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-teal-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Work That Speaks for Itself
          </h1>
          <p className="text-xl text-blue-100 max-w-4xl mx-auto">
            Explore some of the successful projects we've delivered for hotels and resorts across India. 
            Real results from real hospitality businesses.
          </p>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {projects.map((project, index) => {
              const isEven = index % 2 === 0;
              
              return (
                <div key={index} className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${!isEven ? 'lg:flex-row-reverse' : ''}`}>
                  {/* Project Image */}
                  <div className={`${!isEven ? 'lg:order-2' : ''}`}>
                    <div className="relative rounded-xl overflow-hidden shadow-2xl">
                      <img 
                        src={project.image} 
                        alt={project.title}
                        className="w-full h-80 object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                      <div className="absolute bottom-4 left-4 text-white">
                        <div className="bg-blue-600 text-xs px-3 py-1 rounded-full mb-2">
                          {project.type}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Project Details */}
                  <div className={`${!isEven ? 'lg:order-1' : ''} space-y-6`}>
                    <div>
                      <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                        {project.title}
                      </h2>
                      <p className="text-lg text-gray-600 mb-4">{project.location}</p>
                      <p className="text-lg text-gray-700 leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    {/* Results */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {project.results.map((result, resultIndex) => (
                        <div key={resultIndex} className="bg-gray-50 p-4 rounded-lg text-center">
                          <div className="text-2xl font-bold text-blue-600 mb-1">
                            {result.metric}
                          </div>
                          <div className="text-sm font-medium text-gray-900 mb-1">
                            {result.label}
                          </div>
                          <div className="text-xs text-gray-600">
                            {result.period}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Services */}
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-3">Services Provided:</h4>
                      <div className="flex flex-wrap gap-2">
                        {project.services.map((service, serviceIndex) => (
                          <span 
                            key={serviceIndex}
                            className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium"
                          >
                            {service}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Testimonial */}
                    <div className="bg-gray-50 p-6 rounded-lg">
                      <div className="flex mb-3">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                        ))}
                      </div>
                      <p className="text-gray-700 italic mb-3">
                        "{project.testimonial}"
                      </p>
                      <p className="text-sm font-medium text-gray-900">
                        — {project.client}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Impact in Numbers</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              These results demonstrate our commitment to delivering measurable value to hospitality businesses
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="h-8 w-8 text-white" />
              </div>
              <div className="text-4xl font-bold text-gray-900 mb-2">50+</div>
              <div className="text-gray-600">Hotels Served</div>
            </div>
            
            <div className="text-center">
              <div className="bg-teal-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-white" />
              </div>
              <div className="text-4xl font-bold text-gray-900 mb-2">1M+</div>
              <div className="text-gray-600">Guests Served</div>
            </div>
            
            <div className="text-center">
              <div className="bg-orange-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <ExternalLink className="h-8 w-8 text-white" />
              </div>
              <div className="text-4xl font-bold text-gray-900 mb-2">40%</div>
              <div className="text-gray-600">Avg. Booking Increase</div>
            </div>
            
            <div className="text-center">
              <div className="bg-purple-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="h-8 w-8 text-white" />
              </div>
              <div className="text-4xl font-bold text-gray-900 mb-2">98%</div>
              <div className="text-gray-600">Client Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Join Our Success Stories?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Let's discuss how we can help your hotel achieve similar results with our proven digital solutions
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/demo"
              className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors"
            >
              Request Demo
            </a>
            <a
              href="/contact"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-blue-600 transition-colors"
            >
              Start Your Project
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;