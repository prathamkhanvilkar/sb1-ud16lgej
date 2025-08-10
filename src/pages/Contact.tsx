import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { MapPin, Phone, Mail, Clock, Heart, Send, CheckCircle } from 'lucide-react';

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  contactReason: string;
}

const Contact = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { register, handleSubmit, formState: { errors }, reset } = useForm<ContactFormData>();

  const contactReasons = [
    'General Inquiry',
    'Donation Question',
    'Medical Emergency',
    'Event Organization',
    'Volunteer Opportunity',
    'Partnership/Sponsorship',
    'Website Issue',
    'Other'
  ];

  const onSubmit = (data: ContactFormData) => {
    console.log('Contact form:', data);
    setIsSubmitted(true);
    reset();
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Contact LifeBank</h1>
          <p className="text-xl text-gray-600">
            Get in touch with our team - we're here to help save lives together
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Information */}
          <div className="lg:col-span-1 space-y-8">
            {/* Emergency Contact */}
            <div className="bg-red-50 border border-red-200 rounded-lg p-6">
              <div className="flex items-center mb-4">
                <Heart className="h-6 w-6 text-red-600 mr-2" fill="currentColor" />
                <h2 className="text-xl font-bold text-red-800">Emergency Blood Needed?</h2>
              </div>
              <p className="text-red-700 mb-4">
                For urgent blood requests, call our emergency hotline immediately.
              </p>
              <a
                href="tel:+15551234567"
                className="bg-red-600 text-white px-6 py-3 rounded-md font-bold hover:bg-red-700 transition-colors inline-block"
              >
                📞 Emergency: (555) 123-4567
              </a>
            </div>

            {/* General Contact Info */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-6">Contact Information</h3>
              
              <div className="space-y-4">
                <div className="flex items-start">
                  <MapPin className="h-5 w-5 text-red-600 mr-3 mt-1" />
                  <div>
                    <h4 className="font-medium text-gray-800">Main Office</h4>
                    <p className="text-gray-600">
                      123 Healthcare Boulevard<br />
                      Medical District<br />
                      City, State 12345
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <Phone className="h-5 w-5 text-red-600 mr-3 mt-1" />
                  <div>
                    <h4 className="font-medium text-gray-800">Phone Numbers</h4>
                    <p className="text-gray-600">
                      General: (555) 123-4567<br />
                      Donor Services: (555) 123-4568<br />
                      Emergency: (555) 123-4567
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <Mail className="h-5 w-5 text-red-600 mr-3 mt-1" />
                  <div>
                    <h4 className="font-medium text-gray-800">Email Addresses</h4>
                    <p className="text-gray-600">
                      General: info@lifebank.org<br />
                      Donations: donate@lifebank.org<br />
                      Events: events@lifebank.org
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <Clock className="h-5 w-5 text-red-600 mr-3 mt-1" />
                  <div>
                    <h4 className="font-medium text-gray-800">Hours</h4>
                    <p className="text-gray-600">
                      Mon-Fri: 7:00 AM - 7:00 PM<br />
                      Saturday: 8:00 AM - 4:00 PM<br />
                      Sunday: 10:00 AM - 2:00 PM<br />
                      Emergency: 24/7
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <a
                  href="/donate"
                  className="block bg-red-800 text-white px-4 py-2 rounded-md text-center font-medium hover:bg-red-900 transition-colors"
                >
                  Donate Blood
                </a>
                <a
                  href="/request"
                  className="block bg-red-100 text-red-800 border border-red-300 px-4 py-2 rounded-md text-center font-medium hover:bg-red-200 transition-colors"
                >
                  Request Blood
                </a>
                <a
                  href="/availability"
                  className="block bg-gray-100 text-gray-800 border border-gray-300 px-4 py-2 rounded-md text-center font-medium hover:bg-gray-200 transition-colors"
                >
                  Check Availability
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Send Us a Message</h2>
              
              {isSubmitted ? (
                <div className="text-center py-8">
                  <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">Message Sent!</h3>
                  <p className="text-gray-600">
                    Thank you for contacting us. We'll get back to you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        {...register('name', { required: 'Name is required' })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                      />
                      {errors.name && <p className="text-red-600 text-sm mt-1">{errors.name.message}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        {...register('email', { 
                          required: 'Email is required',
                          pattern: {
                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                            message: 'Invalid email address'
                          }
                        })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                      />
                      {errors.email && <p className="text-red-600 text-sm mt-1">{errors.email.message}</p>}
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        {...register('phone')}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Reason for Contact *
                      </label>
                      <select
                        {...register('contactReason', { required: 'Please select a reason' })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                      >
                        <option value="">Select a reason</option>
                        {contactReasons.map(reason => (
                          <option key={reason} value={reason}>{reason}</option>
                        ))}
                      </select>
                      {errors.contactReason && <p className="text-red-600 text-sm mt-1">{errors.contactReason.message}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Subject *
                    </label>
                    <input
                      type="text"
                      {...register('subject', { required: 'Subject is required' })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                    />
                    {errors.subject && <p className="text-red-600 text-sm mt-1">{errors.subject.message}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Message *
                    </label>
                    <textarea
                      {...register('message', { 
                        required: 'Message is required',
                        minLength: { value: 10, message: 'Message must be at least 10 characters' }
                      })}
                      rows={6}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                      placeholder="Please provide details about your inquiry..."
                    />
                    {errors.message && <p className="text-red-600 text-sm mt-1">{errors.message.message}</p>}
                  </div>

                  <div className="bg-gray-50 p-4 rounded-md">
                    <p className="text-sm text-gray-600">
                      <strong>Note:</strong> For urgent blood requests or medical emergencies, 
                      please call our emergency hotline at (555) 123-4567 instead of using this form.
                    </p>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-red-800 text-white px-6 py-3 rounded-md font-medium hover:bg-red-900 transition-colors flex items-center justify-center"
                  >
                    Send Message
                    <Send className="ml-2" size={16} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Map Section */}
        <div className="mt-16 bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Find Us</h2>
            <p className="text-gray-600 mb-6">
              Visit our main office or any of our donation centers across the city
            </p>
          </div>
          
          <div className="bg-gray-100 h-64 flex items-center justify-center border-t border-gray-200">
            <div className="text-center">
              <MapPin className="h-12 w-12 text-red-800 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-800 mb-2">Interactive Map</h3>
              <p className="text-gray-600">
                123 Healthcare Boulevard, Medical District<br />
                City, State 12345
              </p>
              <button className="mt-4 bg-red-800 text-white px-6 py-2 rounded-md hover:bg-red-900 transition-colors">
                Get Directions
              </button>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-16 bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Frequently Asked Questions</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-bold text-gray-800 mb-3">How often can I donate blood?</h3>
              <p className="text-gray-600 mb-6">
                You can donate whole blood every 56 days (8 weeks). Platelet donations can be made more frequently.
              </p>
              
              <h3 className="text-lg font-bold text-gray-800 mb-3">What should I bring to donate?</h3>
              <p className="text-gray-600 mb-6">
                Bring a valid photo ID, a list of current medications, and wear comfortable clothing with sleeves that can be rolled up.
              </p>
              
              <h3 className="text-lg font-bold text-gray-800 mb-3">How long does the process take?</h3>
              <p className="text-gray-600">
                The entire process takes about 45-60 minutes, with the actual donation taking only 8-10 minutes.
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-bold text-gray-800 mb-3">Who can donate blood?</h3>
              <p className="text-gray-600 mb-6">
                Generally, healthy individuals aged 18-65 who weigh at least 110 pounds can donate blood. Additional eligibility criteria apply.
              </p>
              
              <h3 className="text-lg font-bold text-gray-800 mb-3">Is blood donation safe?</h3>
              <p className="text-gray-600 mb-6">
                Yes, blood donation is very safe. All equipment is sterile and used only once. You cannot get an infection from donating blood.
              </p>
              
              <h3 className="text-lg font-bold text-gray-800 mb-3">How is donated blood used?</h3>
              <p className="text-gray-600">
                Donated blood helps patients with cancer, blood disorders, traumatic injuries, surgeries, and many other medical conditions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;