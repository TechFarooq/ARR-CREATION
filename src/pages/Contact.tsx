import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

const Contact = () => {
  const contactInfo = [
    {
      icon: <Phone className="h-6 w-6 text-red-600" />,
      title: 'Phone Numbers',
      details: [
        'MD. Irfaan: 93630 24822',
        'MD. Rafi: 63825 28446'
      ]
    },
    {
      icon: <Mail className="h-6 w-6 text-blue-600" />,
      title: 'Email & Website',
      details: [
        'arrcreation112@gmail.com',
        'www.arrcreation.com'
      ]
    },
    {
      icon: <Clock className="h-6 w-6 text-red-600" />,
      title: 'Business Hours',
      details: [
        'Monday - Saturday: 9:00 AM - 6:00 PM',
        'Sunday: By Appointment'
      ]
    }
  ];

  const offices = [
    {
      name: 'Chennai Office',
      address: 'B.O. 6-5/2, Arani Gangan Lane, Old Washermenpet, Chennai – 600021',
      type: 'Branch Office',
      color: 'text-red-600'
    }
    
  ];

  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Contact <span className="text-red-600">ARR Creation</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Ready to discuss your uniform requirements? Get in touch with our team for personalized service and competitive quotes.
          </p>
        </div>

        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {contactInfo.map((info, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="flex justify-center mb-4">
                {info.icon}
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                {info.title}
              </h3>
              <div className="space-y-1">
                {info.details.map((detail, detailIndex) => (
                  <p key={detailIndex} className="text-gray-600 text-sm">
                    {detail}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Office Locations */}
        <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">
              Our <span className="text-red-600">Offices</span>
            </h2>

            <div className="space-y-6">
              {offices.map((office, index) => (
                <div key={index} className="bg-white p-6 rounded-lg shadow-md border-l-4 border-red-600">
                  <div className="flex items-start space-x-3 mb-3">
                    <MapPin className={`h-6 w-6 mt-1 ${office.color} flex-shrink-0`} />
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900">
                        {office.name}
                      </h3>
                      <span className={`text-sm ${office.color} font-medium`}>
                        {office.type}
                      </span>
                    </div>
                  </div>
                  <p className="text-gray-600 ml-9">
                    {office.address}
                  </p>
                </div>
              ))}

             
            </div>

            {/* Why Contact Us */}
            <div className="mt-8 bg-gray-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Why Contact ARR Creation?
              </h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start">
                  <span className="text-red-600 mr-2 mt-1">•</span>
                  Free consultation and quotes
                </li>
                <li className="flex items-start">
                  <span className="text-red-600 mr-2 mt-1">•</span>
                  Expert guidance on fabric and design selection
                </li>
                <li className="flex items-start">
                  <span className="text-red-600 mr-2 mt-1">•</span>
                  Competitive pricing for bulk orders
                </li>
                <li className="flex items-start">
                  <span className="text-red-600 mr-2 mt-1">•</span>
                  Quick turnaround times
                </li>
                <li className="flex items-start">
                  <span className="text-red-600 mr-2 mt-1">•</span>
                  Quality assurance and after-sales support
                </li>
              </ul>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;