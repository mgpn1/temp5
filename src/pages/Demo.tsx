import React from 'react';
import { Calendar, CheckCircle, Clock, Users } from 'lucide-react';

const Demo = () => {
  const demoFeatures = [
    "Live walkthrough of our hotel management solutions",
    "Customized presentation based on your hotel type",
    "Q&A session with our hospitality tech experts",
    "Free consultation on your current challenges",
    "Custom proposal and pricing discussion"
  ];

  const timeSlots = [
    "10:00 AM - 11:00 AM",
    "11:30 AM - 12:30 PM",
    "2:00 PM - 3:00 PM",
    "3:30 PM - 4:30 PM",
    "5:00 PM - 6:00 PM"
  ];

  const benefits = [
    {
      icon: Users,
      title: "Personalized Experience",
      description: "Demo tailored to your specific hotel type and requirements"
    },
    {
      icon: Clock,
      title: "Time Efficient",
      description: "Comprehensive overview in just 30-45 minutes"
    },
    {
      icon: CheckCircle,
      title: "No Commitment",
      description: "Free demo with no obligation to purchase"
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Get a Free Demo or Custom Quote
          </h1>
          <p className="text-xl text-blue-100 max-w-4xl mx-auto">
            Let's understand your requirements and show you how RoomLogic can help transform 
            your hotel's digital presence and operations.
          </p>
        </div>
      </section>

      {/* Demo Benefits */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">What to Expect in Your Demo</h2>
            <p className="text-xl text-gray-600">
              Our demos are tailored to your specific needs and hotel type
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <div key={index} className="text-center">
                  <div className="bg-blue-100 w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-6">
                    <Icon className="h-8 w-8 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="bg-gray-50 rounded-xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Demo Includes:</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {demoFeatures.map((feature, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0" />
                  <span className="text-gray-700">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Demo Request Form */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Schedule Your Free Demo</h2>
              <p className="text-lg text-gray-600">
                Fill out the form below and we'll get back to you within 2 hours to confirm your demo time
              </p>
            </div>

            <form className="space-y-6">
              {/* Personal Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    placeholder="Enter your full name"
                  />
                </div>
                
                <div>
                  <label htmlFor="position" className="block text-sm font-medium text-gray-700 mb-2">
                    Your Position
                  </label>
                  <input
                    type="text"
                    id="position"
                    name="position"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    placeholder="e.g., Hotel Owner, General Manager"
                  />
                </div>
              </div>

              {/* Contact Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    placeholder="Enter your email"
                  />
                </div>
                
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    placeholder="Enter your phone number"
                  />
                </div>
              </div>

              {/* Hotel Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="hotelName" className="block text-sm font-medium text-gray-700 mb-2">
                    Hotel / Business Name *
                  </label>
                  <input
                    type="text"
                    id="hotelName"
                    name="hotelName"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    placeholder="Enter your hotel name"
                  />
                </div>
                
                <div>
                  <label htmlFor="hotelType" className="block text-sm font-medium text-gray-700 mb-2">
                    Hotel Type
                  </label>
                  <select
                    id="hotelType"
                    name="hotelType"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  >
                    <option value="">Select hotel type</option>
                    <option value="boutique">Boutique Hotel</option>
                    <option value="chain">Hotel Chain</option>
                    <option value="resort">Resort</option>
                    <option value="luxury">Luxury Property</option>
                    <option value="budget">Budget Hotel</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              {/* Services Interested In */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Services Interested In (Select all that apply)
                </label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {[
                    "Website Design & Development",
                    "Booking Engine Integration", 
                    "Property Management System",
                    "Mobile App Development",
                    "CRM Solutions",
                    "Third-party Integrations"
                  ].map((service, index) => (
                    <label key={index} className="flex items-center space-x-3">
                      <input
                        type="checkbox"
                        name="services"
                        value={service.toLowerCase().replace(/\s+/g, '-')}
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                      />
                      <span className="text-gray-700">{service}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Project Description */}
              <div>
                <label htmlFor="projectDescription" className="block text-sm font-medium text-gray-700 mb-2">
                  Project Description
                </label>
                <textarea
                  id="projectDescription"
                  name="projectDescription"
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  placeholder="Tell us about your project requirements, current challenges, or specific goals..."
                ></textarea>
              </div>

              {/* Budget and Timeline */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="budget" className="block text-sm font-medium text-gray-700 mb-2">
                    Budget Range (Optional)
                  </label>
                  <select
                    id="budget"
                    name="budget"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  >
                    <option value="">Select budget range</option>
                    <option value="under-5l">Under ₹5 Lakhs</option>
                    <option value="5l-10l">₹5 - ₹10 Lakhs</option>
                    <option value="10l-25l">₹10 - ₹25 Lakhs</option>
                    <option value="25l-50l">₹25 - ₹50 Lakhs</option>
                    <option value="over-50l">Over ₹50 Lakhs</option>
                  </select>
                </div>
                
                <div>
                  <label htmlFor="timeline" className="block text-sm font-medium text-gray-700 mb-2">
                    Project Timeline
                  </label>
                  <select
                    id="timeline"
                    name="timeline"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  >
                    <option value="">Select timeline</option>
                    <option value="asap">ASAP</option>
                    <option value="1-month">Within 1 month</option>
                    <option value="3-months">Within 3 months</option>
                    <option value="6-months">Within 6 months</option>
                    <option value="planning">Just planning ahead</option>
                  </select>
                </div>
              </div>

              {/* Preferred Demo Time */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Preferred Demo Time (IST)
                </label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {timeSlots.map((slot, index) => (
                    <label key={index} className="flex items-center space-x-3">
                      <input
                        type="radio"
                        name="preferred-time"
                        value={slot}
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                      />
                      <span className="text-gray-700">{slot}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-blue-700 text-sm">
                  <strong>Next Steps:</strong> After you submit this form, our team will contact you within 2 hours 
                  to confirm your demo time and send you the meeting details.
                </p>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors inline-flex items-center justify-center"
              >
                <Calendar className="mr-2 h-5 w-5" />
                Schedule My Free Demo
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Quick Contact */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Need to Speak with Someone Right Away?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            For urgent inquiries or if you prefer to discuss your requirements over a call
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+91XXXXXXXXX"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              Call Us Now
            </a>
            <a
              href="mailto:contact@roomlogic.in"
              className="bg-gray-600 hover:bg-gray-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              Send Email
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Demo;