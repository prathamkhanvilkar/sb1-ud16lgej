import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { CheckCircle, User, Mail, Phone, MapPin, Calendar, Heart, ArrowRight } from 'lucide-react';

interface DonorFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  bloodType: string;
  gender: string;
  weight: string;
  address: string;
  city: string;
  zipCode: string;
  medicalConditions: string;
  medications: string;
  lastDonation: string;
  availability: string[];
  emergencyContact: string;
  emergencyPhone: string;
  agreeToTerms: boolean;
}

const DonateBlood = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { register, handleSubmit, formState: { errors }, trigger, getValues } = useForm<DonorFormData>();

  const bloodTypes = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
  const availabilityOptions = ['Weekdays', 'Weekends', 'Evenings', 'Emergency Only'];

  const steps = [
    { number: 1, title: 'Personal Info', icon: User },
    { number: 2, title: 'Medical Info', icon: Heart },
    { number: 3, title: 'Availability', icon: Calendar },
    { number: 4, title: 'Confirmation', icon: CheckCircle }
  ];

  const nextStep = async () => {
    let fieldsToValidate: (keyof DonorFormData)[] = [];
    
    if (currentStep === 1) {
      fieldsToValidate = ['firstName', 'lastName', 'email', 'phone', 'dateOfBirth', 'gender', 'weight', 'address', 'city', 'zipCode'];
    } else if (currentStep === 2) {
      fieldsToValidate = ['bloodType', 'medicalConditions', 'medications', 'lastDonation'];
    } else if (currentStep === 3) {
      fieldsToValidate = ['availability', 'emergencyContact', 'emergencyPhone', 'agreeToTerms'];
    }

    const result = await trigger(fieldsToValidate);
    if (result && currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const onSubmit = (data: DonorFormData) => {
    console.log('Donor registration:', data);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gray-50 py-16">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-lg p-8 text-center">
            <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-6" />
            <h1 className="text-3xl font-bold text-gray-800 mb-4">
              Thank You for Registering!
            </h1>
            <p className="text-xl text-gray-600 mb-6">
              Your donor registration has been successfully submitted. Our team will contact you within 24 hours to schedule your first donation appointment.
            </p>
            <div className="bg-green-50 border border-green-200 rounded-md p-4 mb-6">
              <p className="text-green-800">
                <strong>Next Steps:</strong> You'll receive a confirmation email with important pre-donation guidelines and preparation instructions.
              </p>
            </div>
            <button 
              onClick={() => window.location.href = '/'}
              className="bg-red-800 text-white px-8 py-3 rounded-md font-medium hover:bg-red-900 transition-colors"
            >
              Return to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Become a Blood Donor</h1>
          <p className="text-xl text-gray-600">
            Join thousands of heroes saving lives in our community
          </p>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={step.number} className="flex items-center">
                  <div className={`flex items-center justify-center w-12 h-12 rounded-full ${
                    currentStep >= step.number 
                      ? 'bg-red-800 text-white' 
                      : 'bg-gray-200 text-gray-500'
                  }`}>
                    <Icon size={20} />
                  </div>
                  <div className="ml-3 hidden sm:block">
                    <p className={`text-sm font-medium ${
                      currentStep >= step.number ? 'text-red-800' : 'text-gray-500'
                    }`}>
                      Step {step.number}
                    </p>
                    <p className={`text-sm ${
                      currentStep >= step.number ? 'text-red-800' : 'text-gray-500'
                    }`}>
                      {step.title}
                    </p>
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`w-16 h-1 ml-4 ${
                      currentStep > step.number ? 'bg-red-800' : 'bg-gray-200'
                    }`} />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-lg shadow-lg p-8">
          {/* Step 1: Personal Information */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Personal Information</h2>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    First Name *
                  </label>
                  <input
                    type="text"
                    {...register('firstName', { required: 'First name is required' })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                  />
                  {errors.firstName && <p className="text-red-600 text-sm mt-1">{errors.firstName.message}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Last Name *
                  </label>
                  <input
                    type="text"
                    {...register('lastName', { required: 'Last name is required' })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                  />
                  {errors.lastName && <p className="text-red-600 text-sm mt-1">{errors.lastName.message}</p>}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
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

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    {...register('phone', { required: 'Phone number is required' })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                  />
                  {errors.phone && <p className="text-red-600 text-sm mt-1">{errors.phone.message}</p>}
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Date of Birth *
                  </label>
                  <input
                    type="date"
                    {...register('dateOfBirth', { required: 'Date of birth is required' })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                  />
                  {errors.dateOfBirth && <p className="text-red-600 text-sm mt-1">{errors.dateOfBirth.message}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Gender *
                  </label>
                  <select
                    {...register('gender', { required: 'Gender is required' })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                  >
                    <option value="">Select Gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                  {errors.gender && <p className="text-red-600 text-sm mt-1">{errors.gender.message}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Weight (lbs) *
                  </label>
                  <input
                    type="number"
                    {...register('weight', { 
                      required: 'Weight is required',
                      min: { value: 110, message: 'Minimum weight is 110 lbs' }
                    })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                  />
                  {errors.weight && <p className="text-red-600 text-sm mt-1">{errors.weight.message}</p>}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Address *
                </label>
                <input
                  type="text"
                  {...register('address', { required: 'Address is required' })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                />
                {errors.address && <p className="text-red-600 text-sm mt-1">{errors.address.message}</p>}
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    City *
                  </label>
                  <input
                    type="text"
                    {...register('city', { required: 'City is required' })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                  />
                  {errors.city && <p className="text-red-600 text-sm mt-1">{errors.city.message}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    ZIP Code *
                  </label>
                  <input
                    type="text"
                    {...register('zipCode', { required: 'ZIP code is required' })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                  />
                  {errors.zipCode && <p className="text-red-600 text-sm mt-1">{errors.zipCode.message}</p>}
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Medical Information */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Medical Information</h2>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Blood Type *
                </label>
                <select
                  {...register('bloodType', { required: 'Blood type is required' })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                >
                  <option value="">Select Blood Type</option>
                  {bloodTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
                {errors.bloodType && <p className="text-red-600 text-sm mt-1">{errors.bloodType.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Medical Conditions *
                </label>
                <textarea
                  {...register('medicalConditions', { required: 'Please list any medical conditions or write "None"' })}
                  rows={3}
                  placeholder="Please list any medical conditions, or write 'None' if you have no conditions"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                />
                {errors.medicalConditions && <p className="text-red-600 text-sm mt-1">{errors.medicalConditions.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Current Medications *
                </label>
                <textarea
                  {...register('medications', { required: 'Please list current medications or write "None"' })}
                  rows={3}
                  placeholder="Please list all current medications, or write 'None' if you take no medications"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                />
                {errors.medications && <p className="text-red-600 text-sm mt-1">{errors.medications.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Last Blood Donation *
                </label>
                <select
                  {...register('lastDonation', { required: 'Please indicate when you last donated' })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                >
                  <option value="">Select timeframe</option>
                  <option value="never">Never donated before</option>
                  <option value="less-than-2-months">Less than 2 months ago</option>
                  <option value="2-6-months">2-6 months ago</option>
                  <option value="6-12-months">6-12 months ago</option>
                  <option value="over-1-year">Over 1 year ago</option>
                </select>
                {errors.lastDonation && <p className="text-red-600 text-sm mt-1">{errors.lastDonation.message}</p>}
              </div>
            </div>
          )}

          {/* Step 3: Availability & Emergency Contact */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Availability & Emergency Contact</h2>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  When are you available to donate? *
                </label>
                <div className="space-y-2">
                  {availabilityOptions.map(option => (
                    <label key={option} className="flex items-center">
                      <input
                        type="checkbox"
                        value={option}
                        {...register('availability', { required: 'Please select at least one availability option' })}
                        className="h-4 w-4 text-red-800 focus:ring-red-500 border-gray-300 rounded"
                      />
                      <span className="ml-2 text-gray-700">{option}</span>
                    </label>
                  ))}
                </div>
                {errors.availability && <p className="text-red-600 text-sm mt-1">{errors.availability.message}</p>}
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Emergency Contact Name *
                  </label>
                  <input
                    type="text"
                    {...register('emergencyContact', { required: 'Emergency contact is required' })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                  />
                  {errors.emergencyContact && <p className="text-red-600 text-sm mt-1">{errors.emergencyContact.message}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Emergency Contact Phone *
                  </label>
                  <input
                    type="tel"
                    {...register('emergencyPhone', { required: 'Emergency contact phone is required' })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                  />
                  {errors.emergencyPhone && <p className="text-red-600 text-sm mt-1">{errors.emergencyPhone.message}</p>}
                </div>
              </div>

              <div className="bg-gray-50 p-6 rounded-md">
                <label className="flex items-start">
                  <input
                    type="checkbox"
                    {...register('agreeToTerms', { required: 'You must agree to the terms and conditions' })}
                    className="h-4 w-4 text-red-800 focus:ring-red-500 border-gray-300 rounded mt-1"
                  />
                  <span className="ml-3 text-sm text-gray-700">
                    I agree to the terms and conditions, privacy policy, and medical screening requirements. 
                    I understand that I must meet all eligibility criteria and pass a health screening before donating blood. 
                    I consent to being contacted for future donation opportunities.
                  </span>
                </label>
                {errors.agreeToTerms && <p className="text-red-600 text-sm mt-1">{errors.agreeToTerms.message}</p>}
              </div>
            </div>
          )}

          {/* Step 4: Confirmation */}
          {currentStep === 4 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Review & Confirm</h2>
              
              <div className="bg-gray-50 p-6 rounded-md">
                <h3 className="font-bold text-gray-800 mb-4">Registration Summary</h3>
                <div className="space-y-2 text-sm">
                  <p><strong>Name:</strong> {getValues('firstName')} {getValues('lastName')}</p>
                  <p><strong>Email:</strong> {getValues('email')}</p>
                  <p><strong>Phone:</strong> {getValues('phone')}</p>
                  <p><strong>Blood Type:</strong> {getValues('bloodType')}</p>
                  <p><strong>Location:</strong> {getValues('city')}, {getValues('zipCode')}</p>
                  <p><strong>Availability:</strong> {getValues('availability')?.join(', ')}</p>
                </div>
              </div>

              <div className="bg-red-50 border border-red-200 p-4 rounded-md">
                <h4 className="font-bold text-red-800 mb-2">Important Next Steps:</h4>
                <ul className="text-sm text-red-700 space-y-1">
                  <li>• You'll receive a confirmation email within 24 hours</li>
                  <li>• Our team will contact you to schedule your first appointment</li>
                  <li>• Please bring a valid ID and insurance card to your appointment</li>
                  <li>• Eat a healthy meal and stay hydrated before donating</li>
                </ul>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
            <button
              type="button"
              onClick={prevStep}
              className={`px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors ${
                currentStep === 1 ? 'invisible' : ''
              }`}
            >
              Previous
            </button>
            
            {currentStep < 4 ? (
              <button
                type="button"
                onClick={nextStep}
                className="px-6 py-2 bg-red-800 text-white rounded-md hover:bg-red-900 transition-colors flex items-center"
              >
                Next <ArrowRight className="ml-2" size={16} />
              </button>
            ) : (
              <button
                type="submit"
                className="px-8 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors font-medium"
              >
                Complete Registration
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default DonateBlood;