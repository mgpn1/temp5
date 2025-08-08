import React from 'react';
import { Star, Quote, Hotel } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: "Vikram R.",
      position: "Owner",
      company: "Orchid Boutique Hotel",
      location: "Goa",
      rating: 5,
      testimonial: "RoomLogic transformed our outdated website into a beautiful booking machine. The team understood our vision perfectly and delivered beyond expectations. Our direct bookings increased by 42% in just 3 months!",
      image: "https://images.pexels.com/photos/1212984/pexels-photo-1212984.jpeg?auto=compress&cs=tinysrgb&w=200",
      project: "Website Redesign + Booking Engine"
    },
    {
      name: "Rina S.",
      position: "General Manager",
      company: "CityStay Hotels",
      location: "Delhi",
      rating: 5,
      testimonial: "Our operations have become incredibly smooth with the PMS they built for us. The staff training was excellent, and the ongoing support is fantastic. We've reduced check-in times by 70% and our guests love the new digital experience.",
      image: "https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=200",
      project: "Property Management System"
    },
    {
      name: "Arjun Mehta",
      position: "Digital Manager",
      company: "Heritage Palace Resort",
      location: "Rajasthan",
      rating: 5,
      testimonial: "Working with RoomLogic was a game-changer for our luxury resort. They understood that our digital presence needed to match our premium service standards. The website they created is absolutely stunning and converts amazingly well.",
      image: "https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=200",
      project: "Luxury Website + Guest Management"
    },
    {
      name: "Priya Sharma",
      position: "Owner",
      company: "Mountain View Resort",
      location: "Himachal Pradesh",
      rating: 5,
      testimonial: "The mobile app RoomLogic developed for us has been incredible. Our guests can now book spa treatments, order room service, and even control room amenities through the app. Guest satisfaction scores have improved dramatically.",
      image: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200",
      project: "Custom Mobile App"
    },
    {
      name: "Rajesh Kumar",
      position: "Operations Director",
      company: "Coastal Resorts Group",
      location: "Kerala",
      rating: 5,
      testimonial: "RoomLogic helped us integrate all our booking channels seamlessly. No more overbookings, no more manual errors. Their channel management solution has saved us countless hours and significantly improved our revenue management.",
      image: "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=200",
      project: "Channel Management Integration"
    },
    {
      name: "Anita Gupta",
      position: "Marketing Head",
      company: "Urban Boutique Chain",
      location: "Mumbai",
      rating: 5,
      testimonial: "The CRM system they built has revolutionized how we communicate with our guests. Personalized email campaigns, automated follow-ups, and detailed guest profiles have increased our repeat bookings by 35%. Excellent work!",
      image: "https://images.pexels.com/photos/1181424/pexels-photo-1181424.jpeg?auto=compress&cs=tinysrgb&w=200",
      project: "Customer CRM System"
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-teal-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            What Our Clients Say
          </h1>
          <p className="text-xl text-blue-100 max-w-4xl mx-auto">
            Don't just take our word for it. Here's what hotel owners, managers, and hospitality 
            professionals say about working with RoomLogic.
          </p>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300">
                {/* Quote Icon */}
                <div className="flex items-center justify-between mb-6">
                  <Quote className="h-8 w-8 text-blue-600 opacity-50" />
                  <div className="flex space-x-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                </div>

                {/* Testimonial Text */}
                <p className="text-gray-700 text-lg leading-relaxed mb-6 italic">
                  "{testimonial.testimonial}"
                </p>

                {/* Project Info */}
                <div className="bg-gray-50 rounded-lg p-4 mb-6">
                  <div className="flex items-center text-sm text-gray-600">
                    <Hotel className="h-4 w-4 mr-2" />
                    <span className="font-medium">Project: </span>
                    <span className="ml-1">{testimonial.project}</span>
                  </div>
                </div>

                {/* Client Info */}
                <div className="flex items-center space-x-4">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900 text-lg">
                      {testimonial.name}
                    </h4>
                    <p className="text-gray-600">
                      {testimonial.position}
                    </p>
                    <p className="text-sm text-blue-600 font-medium">
                      {testimonial.company} • {testimonial.location}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Client Success Metrics</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our clients consistently see measurable improvements in their business metrics
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-5xl font-bold text-blue-600 mb-4">98%</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Client Satisfaction</h3>
              <p className="text-gray-600">Of our clients would recommend us to other hotels</p>
            </div>
            
            <div className="text-center">
              <div className="text-5xl font-bold text-teal-600 mb-4">40%</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Average Booking Increase</h3>
              <p className="text-gray-600">Direct bookings increase within 6 months</p>
            </div>
            
            <div className="text-center">
              <div className="text-5xl font-bold text-orange-600 mb-4">85%</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Project Delivery Rate</h3>
              <p className="text-gray-600">Projects delivered on time or ahead of schedule</p>
            </div>
            
            <div className="text-center">
              <div className="text-5xl font-bold text-purple-600 mb-4">24/7</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Support Available</h3>
              <p className="text-gray-600">Ongoing support and maintenance for all clients</p>
            </div>
          </div>
        </div>
      </section>

      {/* Video Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Video Testimonials</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Hear directly from our clients about their experience working with RoomLogic
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-100 aspect-video rounded-xl flex items-center justify-center">
              <div className="text-center">
                <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <div className="w-0 h-0 border-l-8 border-l-white border-t-6 border-t-transparent border-b-6 border-b-transparent ml-2"></div>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Palm Tree Resort</h3>
                <p className="text-gray-600">Success Story Video</p>
              </div>
            </div>
            
            <div className="bg-gray-100 aspect-video rounded-xl flex items-center justify-center">
              <div className="text-center">
                <div className="w-20 h-20 bg-teal-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <div className="w-0 h-0 border-l-8 border-l-white border-t-6 border-t-transparent border-b-6 border-b-transparent ml-2"></div>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">CityStay Hotels</h3>
                <p className="text-gray-600">Client Interview</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Become Our Next Success Story?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Join the growing list of hotels that have transformed their business with RoomLogic's digital solutions
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/demo"
              className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors"
            >
              Request Free Demo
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

export default Testimonials;