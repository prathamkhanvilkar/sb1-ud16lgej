import React from 'react';
import { Calendar, MapPin, Clock, Users, ArrowRight, Heart } from 'lucide-react';

interface BloodDriveEvent {
  id: number;
  title: string;
  date: string;
  time: string;
  location: string;
  address: string;
  organizer: string;
  expectedDonors: number;
  registeredDonors: number;
  description: string;
  image: string;
  isUrgent?: boolean;
}

const Events = () => {
  const upcomingEvents: BloodDriveEvent[] = [
    {
      id: 1,
      title: "Community Health Center Blood Drive",
      date: "March 15, 2024",
      time: "9:00 AM - 4:00 PM",
      location: "City Community Center",
      address: "123 Main Street, Downtown",
      organizer: "Red Cross Partnership",
      expectedDonors: 100,
      registeredDonors: 67,
      description: "Join us for our monthly community blood drive. All blood types needed, with special focus on O- and AB+ donors.",
      image: "https://images.pexels.com/photos/6749833/pexels-photo-6749833.jpeg?auto=compress&cs=tinysrgb&w=400",
      isUrgent: true
    },
    {
      id: 2,
      title: "University Campus Blood Drive",
      date: "March 22, 2024",
      time: "11:00 AM - 6:00 PM",
      location: "State University Student Center",
      address: "456 University Ave, Campus",
      organizer: "Student Health Services",
      expectedDonors: 150,
      registeredDonors: 89,
      description: "Annual spring blood drive for students, faculty, and staff. Help save lives while supporting your campus community.",
      image: "https://images.pexels.com/photos/6749847/pexels-photo-6749847.jpeg?auto=compress&cs=tinysrgb&w=400"
    },
    {
      id: 3,
      title: "Corporate Partnership Drive",
      date: "March 28, 2024",
      time: "8:00 AM - 2:00 PM",
      location: "TechCorp Headquarters",
      address: "789 Business Blvd, Tech Park",
      organizer: "TechCorp & LifeBank",
      expectedDonors: 80,
      registeredDonors: 34,
      description: "Corporate blood drive open to all employees and their families. Free health screenings included.",
      image: "https://images.pexels.com/photos/6749818/pexels-photo-6749818.jpeg?auto=compress&cs=tinysrgb&w=400"
    },
    {
      id: 4,
      title: "Mobile Blood Drive - Shopping Center",
      date: "April 5, 2024",
      time: "10:00 AM - 5:00 PM",
      location: "Westfield Shopping Center",
      address: "321 Mall Drive, West Side",
      organizer: "LifeBank Mobile Unit",
      expectedDonors: 120,
      registeredDonors: 45,
      description: "Convenient weekend blood drive at the shopping center. Perfect for busy families and weekend shoppers.",
      image: "https://images.pexels.com/photos/6749830/pexels-photo-6749830.jpeg?auto=compress&cs=tinysrgb&w=400"
    },
    {
      id: 5,
      title: "Faith Community Blood Drive",
      date: "April 12, 2024",
      time: "12:00 PM - 6:00 PM",
      location: "St. Mary's Community Hall",
      address: "555 Church Street, Historic District",
      organizer: "Interfaith Council",
      expectedDonors: 90,
      registeredDonors: 62,
      description: "Multi-faith community coming together to save lives. Light refreshments provided for all donors.",
      image: "https://images.pexels.com/photos/6749824/pexels-photo-6749824.jpeg?auto=compress&cs=tinysrgb&w=400"
    },
    {
      id: 6,
      title: "Emergency Response Blood Drive",
      date: "April 18, 2024",
      time: "7:00 AM - 7:00 PM",
      location: "Memorial Hospital",
      address: "100 Hospital Way, Medical District",
      organizer: "Memorial Hospital",
      expectedDonors: 200,
      registeredDonors: 98,
      description: "Extended hours blood drive to replenish critical supplies. All blood types urgently needed.",
      image: "https://images.pexels.com/photos/6749851/pexels-photo-6749851.jpeg?auto=compress&cs=tinysrgb&w=400",
      isUrgent: true
    }
  ];

  const handleRegister = (eventId: number) => {
    // In a real app, this would handle registration
    console.log(`Registering for event ${eventId}`);
    alert('Registration successful! You will receive a confirmation email shortly.');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Blood Donation Events</h1>
          <p className="text-xl text-gray-600 mb-8">
            Find and register for upcoming blood donation drives in your community
          </p>
          
          {/* Quick Stats */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <Calendar className="h-8 w-8 text-red-800 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-800">{upcomingEvents.length}</div>
              <div className="text-sm text-gray-600">Upcoming Events</div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <Users className="h-8 w-8 text-red-800 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-800">
                {upcomingEvents.reduce((sum, event) => sum + event.registeredDonors, 0)}
              </div>
              <div className="text-sm text-gray-600">Registered Donors</div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <Heart className="h-8 w-8 text-red-800 mx-auto mb-2" fill="currentColor" />
              <div className="text-2xl font-bold text-gray-800">
                {upcomingEvents.reduce((sum, event) => sum + event.expectedDonors, 0)}
              </div>
              <div className="text-sm text-gray-600">Expected Donors</div>
            </div>
          </div>
        </div>

        {/* Urgent Events Alert */}
        {upcomingEvents.some(event => event.isUrgent) && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-8">
            <div className="flex items-center mb-4">
              <Heart className="h-6 w-6 text-red-600 mr-2" fill="currentColor" />
              <h2 className="text-xl font-bold text-red-800">Urgent: Critical Blood Shortage</h2>
            </div>
            <p className="text-red-700 mb-4">
              We're experiencing critically low levels of several blood types. Please consider attending one of our urgent donation events.
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              {upcomingEvents
                .filter(event => event.isUrgent)
                .map(event => (
                  <div key={event.id} className="bg-white p-4 rounded-md">
                    <h3 className="font-bold text-gray-800 mb-1">{event.title}</h3>
                    <p className="text-sm text-gray-600 mb-2">{event.date} • {event.time}</p>
                    <button
                      onClick={() => handleRegister(event.id)}
                      className="bg-red-800 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-red-900 transition-colors"
                    >
                      Register Now
                    </button>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* Events Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {upcomingEvents.map((event) => (
            <div key={event.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              {event.isUrgent && (
                <div className="bg-red-600 text-white px-4 py-2 text-sm font-medium">
                  🚨 URGENT: Critical Need
                </div>
              )}
              
              <div className="relative">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full text-sm font-medium text-red-800">
                  {Math.round((event.registeredDonors / event.expectedDonors) * 100)}% Full
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-3">{event.title}</h3>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-gray-600">
                    <Calendar className="h-4 w-4 mr-2" />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Clock className="h-4 w-4 mr-2" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <MapPin className="h-4 w-4 mr-2" />
                    <span>{event.location}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Users className="h-4 w-4 mr-2" />
                    <span>{event.registeredDonors} of {event.expectedDonors} registered</span>
                  </div>
                </div>
                
                <p className="text-gray-700 mb-4">{event.description}</p>
                
                <div className="bg-gray-50 p-3 rounded-md mb-4">
                  <p className="text-sm text-gray-600">
                    <strong>Organized by:</strong> {event.organizer}
                  </p>
                  <p className="text-sm text-gray-600">
                    <strong>Address:</strong> {event.address}
                  </p>
                </div>
                
                {/* Progress Bar */}
                <div className="mb-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700">Registration Progress</span>
                    <span className="text-sm text-gray-600">
                      {event.registeredDonors}/{event.expectedDonors}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-red-800 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${Math.min((event.registeredDonors / event.expectedDonors) * 100, 100)}%` }}
                    ></div>
                  </div>
                </div>
                
                <button
                  onClick={() => handleRegister(event.id)}
                  className={`w-full py-3 rounded-md font-medium transition-colors flex items-center justify-center ${
                    event.isUrgent
                      ? 'bg-red-800 text-white hover:bg-red-900'
                      : 'bg-red-800 text-white hover:bg-red-900'
                  }`}
                >
                  Register for Event
                  <ArrowRight className="ml-2" size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* How to Prepare Section */}
        <div className="mt-16 bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">How to Prepare for Donation</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-red-100 p-4 rounded-full w-fit mx-auto mb-4">
                <Heart className="h-8 w-8 text-red-800" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Before Donation</h3>
              <ul className="text-gray-600 space-y-2">
                <li>• Get plenty of sleep (7-8 hours)</li>
                <li>• Eat iron-rich foods</li>
                <li>• Drink plenty of water</li>
                <li>• Avoid alcohol for 24 hours</li>
                <li>• Bring valid ID</li>
              </ul>
            </div>
            
            <div className="text-center">
              <div className="bg-red-100 p-4 rounded-full w-fit mx-auto mb-4">
                <Clock className="h-8 w-8 text-red-800" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">During Donation</h3>
              <ul className="text-gray-600 space-y-2">
                <li>• Process takes 30-45 minutes</li>
                <li>• Actual donation: 8-10 minutes</li>
                <li>• Relax and stay comfortable</li>
                <li>• Alert staff of any concerns</li>
                <li>• Enjoy complimentary refreshments</li>
              </ul>
            </div>
            
            <div className="text-center">
              <div className="bg-red-100 p-4 rounded-full w-fit mx-auto mb-4">
                <Users className="h-8 w-8 text-red-800" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">After Donation</h3>
              <ul className="text-gray-600 space-y-2">
                <li>• Rest for 10-15 minutes</li>
                <li>• Drink extra fluids for 24 hours</li>
                <li>• Avoid heavy lifting for 4 hours</li>
                <li>• Eat iron-rich meals</li>
                <li>• Feel proud of saving lives!</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-12 bg-red-800 text-white rounded-lg p-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Can't Find a Convenient Event?</h2>
          <p className="text-xl text-red-100 mb-6">
            Contact us to organize a blood drive at your workplace, school, or community organization
          </p>
          <button className="bg-white text-red-800 px-8 py-3 rounded-md font-bold hover:bg-red-50 transition-colors">
            Organize an Event
          </button>
        </div>
      </div>
    </div>
  );
};

export default Events;