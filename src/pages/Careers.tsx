import React from 'react';
import { Code, Palette, Users, Zap, Coffee, Globe } from 'lucide-react';

const Careers = () => {
  const benefits = [
    {
      icon: Coffee,
      title: "Flexible Work Culture",
      description: "Delhi-based hybrid team with flexible working hours"
    },
    {
      icon: Zap,
      title: "Exciting Projects",
      description: "Work on cutting-edge hospitality technology solutions"
    },
    {
      icon: Users,
      title: "Collaborative Environment",
      description: "Learn and grow in a supportive startup culture"
    },
    {
      icon: Globe,
      title: "Industry Impact",
      description: "Help transform the hospitality industry across India"
    }
  ];

  const openRoles = [
    {
      title: "Frontend Developer",
      type: "Full-time",
      location: "Delhi / Remote",
      experience: "2-4 years",
      technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
      description: "Build beautiful, responsive interfaces for hospitality applications. Work with modern frameworks and collaborate with design teams to create exceptional user experiences.",
      responsibilities: [
        "Develop responsive web applications using React and Next.js",
        "Collaborate with designers to implement pixel-perfect UIs",
        "Optimize applications for performance and accessibility",
        "Work with backend teams on API integrations"
      ]
    },
    {
      title: "Backend Developer",
      type: "Full-time",
      location: "Delhi / Remote",
      experience: "3-5 years",
      technologies: ["Node.js", "Laravel", "PostgreSQL", "MongoDB"],
      description: "Build robust, scalable backend systems for hotel management platforms. Design APIs and work with databases to power our hospitality solutions.",
      responsibilities: [
        "Develop and maintain server-side applications",
        "Design and implement RESTful APIs",
        "Work with databases and optimize queries",
        "Ensure application security and performance"
      ]
    },
    {
      title: "UI/UX Designer",
      type: "Full-time",
      location: "Delhi / Remote",
      experience: "2-3 years",
      technologies: ["Figma", "Adobe Creative Suite", "Prototyping"],
      description: "Create intuitive, beautiful designs for hospitality software. Work closely with clients to understand their needs and translate them into engaging digital experiences.",
      responsibilities: [
        "Design user interfaces for web and mobile applications",
        "Create wireframes, prototypes, and design systems",
        "Conduct user research and usability testing",
        "Collaborate with development teams on implementation"
      ]
    },
    {
      title: "Project Manager",
      type: "Full-time",
      location: "Delhi / Hybrid",
      experience: "4-6 years",
      technologies: ["Agile", "Scrum", "Project Management Tools"],
      description: "Lead project delivery for hospitality technology implementations. Coordinate with clients, manage timelines, and ensure successful project outcomes.",
      responsibilities: [
        "Manage multiple hospitality technology projects",
        "Coordinate with clients and internal teams",
        "Ensure projects are delivered on time and within budget",
        "Maintain project documentation and reporting"
      ]
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Join a Fast-Growing Tech Team
          </h1>
          <p className="text-xl text-blue-100 max-w-4xl mx-auto">
            We're always looking for developers, designers, and project managers passionate 
            about hospitality and technology. Help us transform how hotels operate in the digital age.
          </p>
        </div>
      </section>

      {/* Why Work With Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Why Work With Us?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Join a team that's passionate about technology, hospitality, and creating meaningful impact
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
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
        </div>
      </section>

      {/* Open Roles */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Open Positions</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explore current opportunities to join our team and make an impact in the hospitality technology space
            </p>
          </div>

          <div className="space-y-8">
            {openRoles.map((role, index) => (
              <div key={index} className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start mb-6">
                  <div className="mb-4 lg:mb-0">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{role.title}</h3>
                    <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-4">
                      <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full">{role.type}</span>
                      <span className="bg-teal-100 text-teal-700 px-3 py-1 rounded-full">{role.location}</span>
                      <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full">{role.experience}</span>
                    </div>
                  </div>
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors">
                    Apply Now
                  </button>
                </div>

                <p className="text-gray-700 mb-6 leading-relaxed">{role.description}</p>

                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-gray-900 mb-3">Key Technologies:</h4>
                  <div className="flex flex-wrap gap-2">
                    {role.technologies.map((tech, techIndex) => (
                      <span 
                        key={techIndex}
                        className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-3">Key Responsibilities:</h4>
                  <ul className="space-y-2">
                    {role.responsibilities.map((responsibility, respIndex) => (
                      <li key={respIndex} className="flex items-start text-gray-700">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mr-3 mt-2 flex-shrink-0"></div>
                        {responsibility}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Culture & Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Culture</h2>
              <p className="text-xl text-gray-600 mb-8">
                We believe in fostering a culture of innovation, collaboration, and continuous learning. 
                Our team is passionate about creating technology that makes a real difference in the hospitality industry.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <Code className="h-6 w-6 text-blue-600 mt-1" />
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Innovation First</h3>
                    <p className="text-gray-600">We encourage creative thinking and cutting-edge solutions</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <Users className="h-6 w-6 text-teal-600 mt-1" />
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Team Collaboration</h3>
                    <p className="text-gray-600">Cross-functional teamwork and knowledge sharing</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <Palette className="h-6 w-6 text-purple-600 mt-1" />
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Creative Freedom</h3>
                    <p className="text-gray-600">Freedom to explore new ideas and approaches</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="bg-blue-50 p-6 rounded-xl text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">25+</div>
                <p className="text-gray-700">Team Members</p>
              </div>
              <div className="bg-teal-50 p-6 rounded-xl text-center">
                <div className="text-3xl font-bold text-teal-600 mb-2">50+</div>
                <p className="text-gray-700">Projects Delivered</p>
              </div>
              <div className="bg-purple-50 p-6 rounded-xl text-center">
                <div className="text-3xl font-bold text-purple-600 mb-2">3+</div>
                <p className="text-gray-700">Years in Business</p>
              </div>
              <div className="bg-orange-50 p-6 rounded-xl text-center">
                <div className="text-3xl font-bold text-orange-600 mb-2">98%</div>
                <p className="text-gray-700">Client Satisfaction</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Application Process */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Application Process</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our hiring process is designed to be fair, transparent, and efficient
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "1", title: "Apply", description: "Submit your application with portfolio/resume" },
              { step: "2", title: "Screen", description: "Initial call to discuss your background and interests" },
              { step: "3", title: "Interview", description: "Technical interview and culture fit assessment" },
              { step: "4", title: "Offer", description: "Reference checks and job offer discussion" }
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

      {/* Contact Section */}
      <section className="py-20 bg-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Join Our Team?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Don't see a role that fits? We're always interested in hearing from talented individuals. 
            Send us your resume and we'll keep you in mind for future opportunities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:careers@roomlogic.in"
              className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors"
            >
              Send Resume
            </a>
            <a
              href="/contact"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-blue-600 transition-colors"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Careers;