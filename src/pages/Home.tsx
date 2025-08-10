import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Users, Activity, Award, ArrowRight, Clock, Shield, Zap } from 'lucide-react';

const Home = () => {
  const [stats, setStats] = useState({ donors: 0, lives: 0, pints: 0 });
  
  // Animated counter effect
  useEffect(() => {
    const targetStats = { donors: 15420, lives: 45000, pints: 89650 };
    const duration = 2000;
    const steps = 60;
    const stepDuration = duration / steps;
    
    let currentStep = 0;
    const timer = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;
      
      setStats({
        donors: Math.floor(targetStats.donors * progress),
        lives: Math.floor(targetStats.lives * progress),
        pints: Math.floor(targetStats.pints * progress),
      });
      
      if (currentStep >= steps) {
        clearInterval(timer);
        setStats(targetStats);
      }
    }, stepDuration);
    
    return () => clearInterval(timer);
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-red-800 via-red-700 to-red-600 text-white py-20 lg:py-32">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                Save Lives,
                <span className="block text-red-200">Give Blood</span>
              </h1>
              <p className="text-xl lg:text-2xl text-red-100 leading-relaxed">
                Your donation can save up to three lives. Join thousands of heroes 
                who make a difference every day through blood donation.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/donate"
                  className="bg-white text-red-800 px-8 py-4 rounded-md font-bold text-lg hover:bg-red-50 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 text-center"
                >
                  Donate Now
                  <ArrowRight className="inline ml-2" size={20} />
                </Link>
                <Link
                  to="/request"
                  className="border-2 border-white text-white px-8 py-4 rounded-md font-bold text-lg hover:bg-white hover:text-red-800 transition-all duration-300 text-center"
                >
                  Request Blood
                </Link>
              </div>
            </div>
            
            <div className="hidden lg:block">
              <div className="relative">
                <img
                  src="https://images.pexels.com/photos/6749778/pexels-photo-6749778.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Blood donation"
                  className="rounded-lg shadow-2xl"
                />
                <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-lg shadow-xl">
                  <div className="flex items-center space-x-3">
                    <Heart className="h-8 w-8 text-red-800" fill="currentColor" />
                    <div>
                      <p className="font-bold text-gray-800">Next Donation</p>
                      <p className="text-sm text-gray-600">Available in 56 days</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <Users className="h-12 w-12 text-red-800 mx-auto mb-4" />
              <h3 className="text-4xl font-bold text-red-800 mb-2">{stats.donors.toLocaleString()}</h3>
              <p className="text-gray-600 font-medium">Registered Donors</p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <Activity className="h-12 w-12 text-red-800 mx-auto mb-4" />
              <h3 className="text-4xl font-bold text-red-800 mb-2">{stats.lives.toLocaleString()}</h3>
              <p className="text-gray-600 font-medium">Lives Saved</p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <Award className="h-12 w-12 text-red-800 mx-auto mb-4" />
              <h3 className="text-4xl font-bold text-red-800 mb-2">{stats.pints.toLocaleString()}</h3>
              <p className="text-gray-600 font-medium">Pints Collected</p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
              How You Can Help
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Whether you're looking to donate blood, request blood for a patient, 
              or learn more about our mission, we're here to help.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-2">
              <div className="bg-red-100 p-3 rounded-full w-fit mb-6">
                <Heart className="h-8 w-8 text-red-800" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Become a Donor</h3>
              <p className="text-gray-600 mb-6">
                Register as a blood donor and join our community of life-savers. 
                The process is simple, safe, and incredibly rewarding.
              </p>
              <Link
                to="/donate"
                className="text-red-800 font-medium hover:text-red-900 flex items-center"
              >
                Get Started <ArrowRight className="ml-2" size={16} />
              </Link>
            </div>
            
            <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-2">
              <div className="bg-red-100 p-3 rounded-full w-fit mb-6">
                <Clock className="h-8 w-8 text-red-800" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Request Blood</h3>
              <p className="text-gray-600 mb-6">
                Need blood for a patient? Submit an urgent request and we'll 
                connect you with compatible donors in your area immediately.
              </p>
              <Link
                to="/request"
                className="text-red-800 font-medium hover:text-red-900 flex items-center"
              >
                Submit Request <ArrowRight className="ml-2" size={16} />
              </Link>
            </div>
            
            <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-2">
              <div className="bg-red-100 p-3 rounded-full w-fit mb-6">
                <Shield className="h-8 w-8 text-red-800" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Check Availability</h3>
              <p className="text-gray-600 mb-6">
                View real-time blood availability by type and location. 
                Stay informed about current stock levels and urgent needs.
              </p>
              <Link
                to="/availability"
                className="text-red-800 font-medium hover:text-red-900 flex items-center"
              >
                View Dashboard <ArrowRight className="ml-2" size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose LifeBank */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="https://images.pexels.com/photos/6749817/pexels-photo-6749817.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Healthcare professionals"
                className="rounded-lg shadow-xl"
              />
            </div>
            
            <div className="space-y-8">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-800">
                Why Choose LifeBank?
              </h2>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-red-100 p-2 rounded-full flex-shrink-0">
                    <Shield className="h-6 w-6 text-red-800" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800 mb-2">Safe & Secure</h3>
                    <p className="text-gray-600">
                      All blood donations are thoroughly screened and tested following 
                      the highest medical standards and safety protocols.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="bg-red-100 p-2 rounded-full flex-shrink-0">
                    <Zap className="h-6 w-6 text-red-800" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800 mb-2">Fast Response</h3>
                    <p className="text-gray-600">
                      Our automated matching system connects donors with patients 
                      in real-time, ensuring rapid response to urgent needs.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="bg-red-100 p-2 rounded-full flex-shrink-0">
                    <Heart className="h-6 w-6 text-red-800" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800 mb-2">Trusted Community</h3>
                    <p className="text-gray-600">
                      Join thousands of verified donors and healthcare professionals 
                      working together to save lives in our community.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-red-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Ready to Make a Difference?
          </h2>
          <p className="text-xl text-red-100 mb-8 max-w-2xl mx-auto">
            Every donation matters. Every donor counts. Join our mission to save lives 
            and strengthen our community's health and resilience.
          </p>
          <Link
            to="/donate"
            className="bg-white text-red-800 px-8 py-4 rounded-md font-bold text-lg hover:bg-red-50 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 inline-block"
          >
            Start Your Journey
            <ArrowRight className="inline ml-2" size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;