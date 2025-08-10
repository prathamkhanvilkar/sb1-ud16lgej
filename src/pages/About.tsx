import React from 'react';
import { Heart, Target, Eye, Users, Award, Star } from 'lucide-react';

const About = () => {
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Regular Donor",
      image: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150",
      quote: "Donating blood through LifeBank has been incredibly rewarding. The process is smooth, and knowing I'm helping save lives gives me immense satisfaction."
    },
    {
      name: "Dr. Michael Chen",
      role: "Emergency Physician",
      image: "https://images.pexels.com/photos/612608/pexels-photo-612608.jpeg?auto=compress&cs=tinysrgb&w=150",
      quote: "LifeBank's rapid response system has been crucial in emergency situations. Their organized approach to blood donation saves precious time."
    },
    {
      name: "Emily Rodriguez",
      role: "Blood Recipient's Mother",
      image: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150",
      quote: "When my daughter needed emergency surgery, LifeBank connected us with donors within hours. I'm forever grateful to this amazing community."
    }
  ];

  const team = [
    {
      name: "Dr. Amanda Foster",
      role: "Chief Medical Officer",
      image: "https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg?auto=compress&cs=tinysrgb&w=300",
      bio: "25+ years in hematology and transfusion medicine"
    },
    {
      name: "James Wilson",
      role: "Operations Director",
      image: "https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=300",
      bio: "Expert in healthcare logistics and donor management"
    },
    {
      name: "Lisa Thompson",
      role: "Community Outreach Manager",
      image: "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=300",
      bio: "Passionate about building donor communities and awareness"
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-red-800 to-red-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">About LifeBank</h1>
          <p className="text-xl text-red-100 max-w-3xl mx-auto">
            Dedicated to saving lives through the power of community-driven blood donation 
            since 1995. We connect donors with those in need, creating a network of hope.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <div className="bg-red-100 p-3 rounded-full w-fit mb-6">
                <Target className="h-8 w-8 text-red-800" />
              </div>
              <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Mission</h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                To ensure a safe, adequate, and reliable blood supply for our community 
                by connecting volunteer donors with patients in need, while maintaining 
                the highest standards of safety, quality, and compassionate care.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <div className="bg-red-100 p-3 rounded-full w-fit mb-6">
                <Eye className="h-8 w-8 text-red-800" />
              </div>
              <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Vision</h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                To create a world where no patient suffers or dies due to lack of safe blood. 
                We envision a future where every community has access to life-saving blood 
                through a network of passionate, committed donors.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Statistics */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">Our Impact</h2>
            <p className="text-xl text-gray-600">Numbers that tell our story of saving lives</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-red-800 text-white p-6 rounded-lg shadow-md mb-4">
                <Users className="h-8 w-8 mx-auto mb-2" />
                <div className="text-3xl font-bold">15,420</div>
              </div>
              <h3 className="font-bold text-gray-800">Active Donors</h3>
              <p className="text-gray-600">Registered volunteers ready to help</p>
            </div>
            
            <div className="text-center">
              <div className="bg-red-800 text-white p-6 rounded-lg shadow-md mb-4">
                <Heart className="h-8 w-8 mx-auto mb-2" fill="currentColor" />
                <div className="text-3xl font-bold">45,000</div>
              </div>
              <h3 className="font-bold text-gray-800">Lives Saved</h3>
              <p className="text-gray-600">Patients helped through donations</p>
            </div>
            
            <div className="text-center">
              <div className="bg-red-800 text-white p-6 rounded-lg shadow-md mb-4">
                <Award className="h-8 w-8 mx-auto mb-2" />
                <div className="text-3xl font-bold">89,650</div>
              </div>
              <h3 className="font-bold text-gray-800">Units Collected</h3>
              <p className="text-gray-600">Safe blood units processed</p>
            </div>
            
            <div className="text-center">
              <div className="bg-red-800 text-white p-6 rounded-lg shadow-md mb-4">
                <Star className="h-8 w-8 mx-auto mb-2" />
                <div className="text-3xl font-bold">98%</div>
              </div>
              <h3 className="font-bold text-gray-800">Satisfaction Rate</h3>
              <p className="text-gray-600">Donor experience rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">Meet Our Team</h2>
            <p className="text-xl text-gray-600">
              Dedicated professionals committed to saving lives
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{member.name}</h3>
                  <p className="text-red-800 font-medium mb-3">{member.role}</p>
                  <p className="text-gray-600">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">What People Say</h2>
            <p className="text-xl text-gray-600">
              Real stories from our community of donors and recipients
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex items-center mb-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h4 className="font-bold text-gray-800">{testimonial.name}</h4>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-gray-700 italic">"{testimonial.quote}"</p>
                <div className="flex text-yellow-400 mt-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">Our Values</h2>
            <p className="text-xl text-gray-600">
              The principles that guide everything we do
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-red-100 p-4 rounded-full w-fit mx-auto mb-4">
                <Heart className="h-8 w-8 text-red-800" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Compassion</h3>
              <p className="text-gray-600">
                We approach every interaction with empathy and understanding
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-red-100 p-4 rounded-full w-fit mx-auto mb-4">
                <Award className="h-8 w-8 text-red-800" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Excellence</h3>
              <p className="text-gray-600">
                We maintain the highest standards in all our operations
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-red-100 p-4 rounded-full w-fit mx-auto mb-4">
                <Users className="h-8 w-8 text-red-800" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Community</h3>
              <p className="text-gray-600">
                We believe in the power of people helping people
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-red-100 p-4 rounded-full w-fit mx-auto mb-4">
                <Target className="h-8 w-8 text-red-800" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Integrity</h3>
              <p className="text-gray-600">
                We operate with transparency, honesty, and accountability
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;