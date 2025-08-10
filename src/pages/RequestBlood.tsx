import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { AlertTriangle, User, MapPin, Activity, Phone, CheckCircle } from 'lucide-react';

interface BloodRequestData {
  patientName: string;
  patientAge: string;
  bloodType: string;
  unitsNeeded: string;
  urgencyLevel: string;
  hospitalName: string;
  hospitalAddress: string;
  hospitalPhone: string;
  doctorName: string;
  requestorName: string;
  requestorRelation: string;
  requestorPhone: string;
  requestorEmail: string;
  medicalReason: string;
  additionalNotes: string;
  consentToContact: boolean;
}

const RequestBlood = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm<BloodRequestData>();

  const bloodTypes = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
  const urgencyLevels = [
    { value: 'immediate', label: 'Immediate (Within 2 hours)', color: 'text-red-600' },
    { value: 'urgent', label: 'Urgent (Within 6 hours)', color: 'text-orange-600' },
    { value: 'priority', label: 'Priority (Within 24 hours)', color: 'text-yellow-600' },
    { value: 'routine', label: 'Routine (Within 3 days)', color: 'text-green-600' }
  ];

  const onSubmit = (data: BloodRequestData) => {
    console.log('Blood request:', data);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gray-50 py-16">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-lg p-8 text-center">
            <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-6" />
            <h1 className="text-3xl font-bold text-gray-800 mb-4">
              Request Submitted Successfully
            </h1>
            <p className="text-xl text-gray-600 mb-6">
              Your blood request has been submitted and is being processed. Our team is working to find matching donors.
            </p>
            <div className="bg-blue-50 border border-blue-200 rounded-md p-4 mb-6">
              <p className="text-blue-800">
                <strong>Request ID:</strong> BR-{Math.random().toString(36).substr(2, 9).toUpperCase()}
              </p>
              <p className="text-blue-800 mt-2">
                You will be contacted within 30 minutes with updates on donor availability.
              </p>
            </div>
            <div className="space-y-2 text-sm text-gray-600">
              <p>• Emergency hotline: <strong className="text-red-600">(555) 123-4567</strong></p>
              <p>• Email updates will be sent to your provided email address</p>
              <p>• Keep this page bookmarked for reference</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Request Blood</h1>
          <p className="text-xl text-gray-600 mb-6">
            Submit an urgent blood request and we'll connect you with compatible donors
          </p>
          <div className="bg-red-50 border border-red-200 rounded-md p-4 max-w-2xl mx-auto">
            <div className="flex items-center">
              <AlertTriangle className="h-5 w-5 text-red-600 mr-2" />
              <p className="text-red-800 font-medium">
                For life-threatening emergencies, call 911 immediately
              </p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-lg shadow-lg p-8">
          {/* Patient Information */}
          <div className="mb-8">
            <div className="flex items-center mb-6">
              <User className="h-6 w-6 text-red-800 mr-2" />
              <h2 className="text-2xl font-bold text-gray-800">Patient Information</h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Patient Name *
                </label>
                <input
                  type="text"
                  {...register('patientName', { required: 'Patient name is required' })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                />
                {errors.patientName && <p className="text-red-600 text-sm mt-1">{errors.patientName.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Patient Age *
                </label>
                <input
                  type="number"
                  {...register('patientAge', { 
                    required: 'Patient age is required',
                    min: { value: 0, message: 'Age must be positive' }
                  })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                />
                {errors.patientAge && <p className="text-red-600 text-sm mt-1">{errors.patientAge.message}</p>}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Required Blood Type *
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
                  Units Needed *
                </label>
                <input
                  type="number"
                  {...register('unitsNeeded', { 
                    required: 'Number of units is required',
                    min: { value: 1, message: 'At least 1 unit is required' }
                  })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                />
                {errors.unitsNeeded && <p className="text-red-600 text-sm mt-1">{errors.unitsNeeded.message}</p>}
              </div>
            </div>

            <div className="mt-6">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Urgency Level *
              </label>
              <div className="space-y-2">
                {urgencyLevels.map(level => (
                  <label key={level.value} className="flex items-center">
                    <input
                      type="radio"
                      value={level.value}
                      {...register('urgencyLevel', { required: 'Please select urgency level' })}
                      className="h-4 w-4 text-red-800 focus:ring-red-500 border-gray-300"
                    />
                    <span className={`ml-2 ${level.color} font-medium`}>{level.label}</span>
                  </label>
                ))}
              </div>
              {errors.urgencyLevel && <p className="text-red-600 text-sm mt-1">{errors.urgencyLevel.message}</p>}
            </div>
          </div>

          {/* Hospital Information */}
          <div className="mb-8">
            <div className="flex items-center mb-6">
              <MapPin className="h-6 w-6 text-red-800 mr-2" />
              <h2 className="text-2xl font-bold text-gray-800">Hospital Information</h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Hospital Name *
                </label>
                <input
                  type="text"
                  {...register('hospitalName', { required: 'Hospital name is required' })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                />
                {errors.hospitalName && <p className="text-red-600 text-sm mt-1">{errors.hospitalName.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Hospital Phone *
                </label>
                <input
                  type="tel"
                  {...register('hospitalPhone', { required: 'Hospital phone is required' })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                />
                {errors.hospitalPhone && <p className="text-red-600 text-sm mt-1">{errors.hospitalPhone.message}</p>}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Hospital Address *
                </label>
                <input
                  type="text"
                  {...register('hospitalAddress', { required: 'Hospital address is required' })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                />
                {errors.hospitalAddress && <p className="text-red-600 text-sm mt-1">{errors.hospitalAddress.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Attending Doctor *
                </label>
                <input
                  type="text"
                  {...register('doctorName', { required: 'Doctor name is required' })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                />
                {errors.doctorName && <p className="text-red-600 text-sm mt-1">{errors.doctorName.message}</p>}
              </div>
            </div>
          </div>

          {/* Requestor Information */}
          <div className="mb-8">
            <div className="flex items-center mb-6">
              <Phone className="h-6 w-6 text-red-800 mr-2" />
              <h2 className="text-2xl font-bold text-gray-800">Contact Information</h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Your Name *
                </label>
                <input
                  type="text"
                  {...register('requestorName', { required: 'Your name is required' })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                />
                {errors.requestorName && <p className="text-red-600 text-sm mt-1">{errors.requestorName.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Relation to Patient *
                </label>
                <select
                  {...register('requestorRelation', { required: 'Please specify your relation to patient' })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                >
                  <option value="">Select Relation</option>
                  <option value="patient">I am the patient</option>
                  <option value="spouse">Spouse</option>
                  <option value="parent">Parent</option>
                  <option value="child">Child</option>
                  <option value="sibling">Sibling</option>
                  <option value="relative">Other Relative</option>
                  <option value="friend">Friend</option>
                  <option value="healthcare">Healthcare Provider</option>
                  <option value="other">Other</option>
                </select>
                {errors.requestorRelation && <p className="text-red-600 text-sm mt-1">{errors.requestorRelation.message}</p>}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Your Phone *
                </label>
                <input
                  type="tel"
                  {...register('requestorPhone', { required: 'Your phone number is required' })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                />
                {errors.requestorPhone && <p className="text-red-600 text-sm mt-1">{errors.requestorPhone.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Your Email *
                </label>
                <input
                  type="email"
                  {...register('requestorEmail', { 
                    required: 'Email is required',
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: 'Invalid email address'
                    }
                  })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                />
                {errors.requestorEmail && <p className="text-red-600 text-sm mt-1">{errors.requestorEmail.message}</p>}
              </div>
            </div>
          </div>

          {/* Medical Details */}
          <div className="mb-8">
            <div className="flex items-center mb-6">
              <Activity className="h-6 w-6 text-red-800 mr-2" />
              <h2 className="text-2xl font-bold text-gray-800">Medical Details</h2>
            </div>
            
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Medical Reason for Blood Transfusion *
              </label>
              <textarea
                {...register('medicalReason', { required: 'Medical reason is required' })}
                rows={3}
                placeholder="Please provide the medical reason for blood transfusion (e.g., surgery, accident, medical condition)"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
              />
              {errors.medicalReason && <p className="text-red-600 text-sm mt-1">{errors.medicalReason.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Additional Notes (Optional)
              </label>
              <textarea
                {...register('additionalNotes')}
                rows={3}
                placeholder="Any additional information that might help donors or our team"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
              />
            </div>
          </div>

          {/* Consent */}
          <div className="mb-8">
            <div className="bg-gray-50 p-6 rounded-md">
              <label className="flex items-start">
                <input
                  type="checkbox"
                  {...register('consentToContact', { required: 'You must consent to being contacted' })}
                  className="h-4 w-4 text-red-800 focus:ring-red-500 border-gray-300 rounded mt-1"
                />
                <span className="ml-3 text-sm text-gray-700">
                  I consent to LifeBank and its network of donors contacting me regarding this blood request. 
                  I understand that donor information is confidential and will only be shared as necessary 
                  to facilitate the blood donation process. I confirm that all information provided is accurate 
                  and I have authorization to request blood on behalf of the patient.
                </span>
              </label>
              {errors.consentToContact && <p className="text-red-600 text-sm mt-1">{errors.consentToContact.message}</p>}
            </div>
          </div>

          {/* Submit Button */}
          <div className="text-center">
            <button
              type="submit"
              className="bg-red-800 text-white px-12 py-4 rounded-md font-bold text-lg hover:bg-red-900 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              Submit Blood Request
            </button>
            <p className="text-sm text-gray-600 mt-4">
              Your request will be processed immediately and matching donors will be notified
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RequestBlood;