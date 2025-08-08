import React from 'react';
import { Globe, Smartphone, Database, Users, BarChart3, Settings } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Globe,
      title: "Hotel Website Design & Development",
      description: "Mobile-first, SEO-optimized, fast websites designed to convert visitors into guests. Beautiful designs that reflect your hotel's unique character and brand.",
      features: [
        "Responsive design for all devices",
        "SEO optimization for better rankings",
        "Fast loading speeds",
        "Professional photography integration",
        "Multi-language support"
      ]
    },
    {
      icon: Smartphone,
      title: "Online Booking Engine Integration",
      description: "Seamless integrations with third-party booking engines or custom booking flows that increase direct reservations and reduce commission costs.",
      features: [
        "Real-time availability checking",
        "Secure payment processing",
        "Mobile-optimized booking flow",
        "Channel manager integration",
        "Rate management tools"
      ]
    },
    {
      icon: Database,
      title: "Hotel Management Software (PMS)",
      description: "Simplified tools for room management, check-ins, billing, reporting, and more. Streamline your operations with custom-built solutions.",
      features: [
        "Room inventory management",
        "Guest check-in/check-out",
        "Billing and invoicing",
        "Housekeeping management",
        "Detailed reporting and analytics"
      ]
    },
    {
      icon: Users,
      title: "Custom Hotel Mobile Apps",
      description: "Guest-facing mobile apps for booking, in-room requests, loyalty tracking, and enhanced hospitality experience.",
      features: [
        "Guest booking and management",
        "In-room service requests",
        "Loyalty program integration",
        "Push notifications",
        "Guest feedback system"
      ]
    },
    {
      icon: BarChart3,
      title: "CRM for Hotels",
      description: "Manage guest profiles, send targeted marketing campaigns, and automate communication to improve guest relationships and increase repeat bookings.",
      features: [
        "Guest profile management",
        "Email marketing campaigns",
        "Automated communication",
        "Booking history tracking",
        "Personalized offers"
      ]
    },
    {
      icon: Settings,
      title: "3rd Party Integrations",
      description: "Seamlessly integrate with platforms like Booking.com, Expedia, TripAdvisor, POS systems, and other hospitality tools.",
      features: [
        "OTA integrations",
        "Payment gateway setup",
        "Social media integration",
        "Review management",
        "Analytics and tracking tools"
      ]
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-teal-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Our Expertise, Your Advantage
          </h1>
          <p className="text-xl text-blue-100 max-w-4xl mx-auto">
            Explore our full range of services tailored specifically for the hospitality industry. 
            From beautiful websites to comprehensive management systems.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {services.map((service, index) => {
              const Icon = service.icon;
              const isEven = index % 2 === 0;
              
              return (
                <div key={index} className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${!isEven ? 'lg:flex-row-reverse' : ''}`}>
                  <div className={`${!isEven ? 'lg:order-2' : ''}`}>
                    <div className="bg-blue-100 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                      <Icon className="h-8 w-8 text-blue-600" />
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                      {service.title}
                    </h2>
                    <p className="text-lg text-gray-600 mb-8">
                      {service.description}
                    </p>
                    <ul className="space-y-3">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center text-gray-700">
                          <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className={`${!isEven ? 'lg:order-1' : ''}`}>
                    <div className="bg-gray-100 h-96 rounded-xl flex items-center justify-center">
                      <Icon className="h-24 w-24 text-gray-400" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Process</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We follow a proven methodology to ensure your project is delivered on time, on budget, and exceeds expectations
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "1", title: "Discovery", description: "We understand your hotel's unique needs and challenges" },
              { step: "2", title: "Design", description: "Create wireframes and designs that reflect your brand" },
              { step: "3", title: "Development", description: "Build and test your solution with the latest technologies" },
              { step: "4", title: "Launch & Support", description: "Deploy your solution and provide ongoing maintenance" }
            ].map((phase, index) => (
              <div key={index} className="text-center">
                <div className="bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  {phase.step}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{phase.title}</h3>
                <p className="text-gray-600">{phase.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Let's discuss your hotel's specific needs and create a custom solution that drives results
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
              Get Quote
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;