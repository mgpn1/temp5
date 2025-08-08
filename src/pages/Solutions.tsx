import React from 'react';
import { Building, Building2, Crown } from 'lucide-react';

const Solutions = () => {
  const solutions = [
    {
      icon: Building,
      title: "For Boutique Hotels",
      description: "Tailored solutions for unique, independent properties that need to stand out in the market",
      features: [
        "Custom branding and design",
        "Online booking systems",
        "Digital guest experience tools",
        "Social media integration",
        "Review management",
        "Local SEO optimization"
      ],
      color: "blue"
    },
    {
      icon: Building2,
      title: "For Mid-Size Hotels & Chains",
      description: "Scalable solutions for growing hotel businesses and small chains with multiple properties",
      features: [
        "Multi-property support",
        "Channel management",
        "Centralized reservations",
        "Analytics dashboards",
        "Staff management tools",
        "Automated reporting"
      ],
      color: "teal"
    },
    {
      icon: Crown,
      title: "For Resorts & Luxury Properties",
      description: "Premium solutions for high-end properties that demand exceptional digital experiences",
      features: [
        "Premium UI/UX design",
        "Multilingual websites",
        "High-performance infrastructure",
        "Advanced booking features",
        "Concierge service integration",
        "VIP guest management"
      ],
      color: "purple"
    }
  ];

  const getColorClasses = (color: string) => {
    const classes = {
      blue: {
        bg: "bg-blue-100",
        text: "text-blue-600",
        button: "bg-blue-600 hover:bg-blue-700"
      },
      teal: {
        bg: "bg-teal-100",
        text: "text-teal-600",
        button: "bg-teal-600 hover:bg-teal-700"
      },
      purple: {
        bg: "bg-purple-100",
        text: "text-purple-600",
        button: "bg-purple-600 hover:bg-purple-700"
      }
    };
    return classes[color as keyof typeof classes];
  };

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Digital Solutions Tailored for the Hospitality Sector
          </h1>
          <p className="text-xl text-blue-100 max-w-4xl mx-auto">
            We don't just build software. We solve real hospitality problems through smart, 
            scalable technology designed for different types of properties.
          </p>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {solutions.map((solution, index) => {
              const Icon = solution.icon;
              const colors = getColorClasses(solution.color);
              
              return (
                <div key={index} className="bg-white border border-gray-200 rounded-xl p-8 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                  <div className={`${colors.bg} w-16 h-16 rounded-lg flex items-center justify-center mb-6`}>
                    <Icon className={`h-8 w-8 ${colors.text}`} />
                  </div>
                  
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">
                    {solution.title}
                  </h2>
                  
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {solution.description}
                  </p>
                  
                  <ul className="space-y-3 mb-8">
                    {solution.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-gray-700">
                        <div className={`w-2 h-2 ${colors.text.replace('text-', 'bg-')} rounded-full mr-3`}></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  
                  <button className={`w-full ${colors.button} text-white py-3 rounded-lg font-semibold transition-colors`}>
                    Learn More
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Case Studies Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Success Stories</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See how we've helped different types of hospitality businesses achieve their digital goals
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-lg">
              <div className="text-4xl font-bold text-blue-600 mb-4">42%</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Increase in Direct Bookings</h3>
              <p className="text-gray-600 mb-4">Palm Tree Resort saw a significant boost in direct reservations after implementing our custom booking engine.</p>
              <span className="text-sm text-blue-600 font-medium">Boutique Resort • Goa</span>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg">
              <div className="text-4xl font-bold text-teal-600 mb-4">90%</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Guest Satisfaction Rate</h3>
              <p className="text-gray-600 mb-4">Urban Nest Hotels achieved outstanding guest satisfaction with our mobile app and digital services.</p>
              <span className="text-sm text-teal-600 font-medium">Hotel Chain • Delhi</span>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg">
              <div className="text-4xl font-bold text-purple-600 mb-4">3x</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Faster Check-in Process</h3>
              <p className="text-gray-600 mb-4">Heritage Palace streamlined operations with our custom PMS, reducing guest wait times significantly.</p>
              <span className="text-sm text-purple-600 font-medium">Luxury Resort • Rajasthan</span>
            </div>
          </div>
        </div>
      </section>

      {/* Downloads Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Detailed Solution Brochures
          </h2>
          <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
            Download our comprehensive guides to learn more about solutions tailored for your property type
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold transition-colors">
              Download Boutique Hotels Guide
            </button>
            <button className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-4 rounded-lg font-semibold transition-colors">
              Download Hotel Chains Guide
            </button>
            <button className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 rounded-lg font-semibold transition-colors">
              Download Luxury Properties Guide
            </button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Which Solution is Right for Your Hotel?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Not sure which approach would work best for your property? Let's have a conversation about your specific needs.
          </p>
          <a
            href="/demo"
            className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors inline-block"
          >
            Schedule a Consultation
          </a>
        </div>
      </section>
    </div>
  );
};

export default Solutions;