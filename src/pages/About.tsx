import React from 'react';
import { Users, MapPin, Award, Target } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: <Award className="h-8 w-8 text-red-600" />,
      title: 'Quality Excellence',
      description: 'We maintain the highest standards in every uniform we manufacture, ensuring durability and comfort.'
    },
    {
      icon: <Users className="h-8 w-8 text-blue-600" />,
      title: 'Customer Focus',
      description: 'Our customers are at the heart of everything we do. We listen, understand, and deliver exactly what they need.'
    },
    {
      icon: <Target className="h-8 w-8 text-red-600" />,
      title: 'Innovation',
      description: 'We continuously improve our processes and products to stay ahead of market demands and trends.'
    },
    {
      icon: <MapPin className="h-8 w-8 text-blue-600" />,
      title: 'Regional Expertise',
      description: 'With offices in Chennai and Tirupur, we understand local market needs and preferences.'
    }
  ];

  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            About <span className="text-red-600">ARR Creation</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Your trusted partner in uniform manufacturing, dedicated to providing quality apparel solutions
            for educational institutions and corporate organizations.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-900">Our Story</h2>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                ARR Creation has established itself as a leading manufacturer of high-quality uniforms 
                and apparel, serving schools, corporates, and institutions across South India. Our 
                commitment to excellence and customer satisfaction has made us a trusted name in the industry.
              </p>
              <p>
                With strategic offices in Chennai and Tirupur, we leverage the textile expertise of 
                Tamil Nadu to deliver superior products. Our team combines traditional craftsmanship 
                with modern manufacturing techniques to ensure every uniform meets our exacting standards.
              </p>
              <p>
                We specialize in creating uniforms that are not just functional but also comfortable, 
                durable, and aesthetically pleasing. From school uniforms to corporate wear, house 
                t-shirts to sports jerseys, we cater to diverse uniform needs with precision and care.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-900">Our Mission</h2>
            <div className="bg-red-50 p-8 rounded-lg border-l-4 border-red-600">
              <p className="text-gray-700 leading-relaxed mb-4">
                <strong>Mission:</strong> To provide exceptional uniform manufacturing services that 
                exceed customer expectations while maintaining the highest standards of quality, 
                craftsmanship, and timely delivery.
              </p>
              <p className="text-gray-700 leading-relaxed">
                <strong>Vision:</strong> To become the most trusted and preferred uniform manufacturer 
                in South India, known for innovation, quality, and customer-centric approach.
              </p>
            </div>

            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="font-semibold text-gray-900 mb-2">Our Expertise Includes:</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Custom uniform design and manufacturing</li>
                <li>• Bulk production capabilities</li>
                <li>• Quality fabric sourcing and selection</li>
                <li>• Embroidery and printing services</li>
                <li>• Size customization and alterations</li>
                <li>• Timely delivery and logistics management</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our <span className="text-blue-600">Values</span>
            </h2>
            <p className="text-lg text-gray-600">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
                <div className="flex justify-center mb-4">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Service Areas */}
        <div className="bg-gray-50 rounded-lg p-8 md:p-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Service Areas
            </h2>
            <p className="text-lg text-gray-600">
              We proudly serve customers across Tamil Nadu and beyond
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="flex items-center mb-4">
                <MapPin className="h-6 w-6 text-red-600 mr-3" />
                <h3 className="text-xl font-semibold text-gray-900">Chennai Office</h3>
              </div>
              <p className="text-gray-600 mb-2">
                B.O. 6-5/2, Arani Gangan Lane, Old Washermenpet, Chennai – 600021
              </p>
              <p className="text-sm text-gray-500">
                Serving Chennai, Kanchipuram, Tiruvallur, and surrounding districts
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="flex items-center mb-4">
                <MapPin className="h-6 w-6 text-blue-600 mr-3" />
                <h3 className="text-xl font-semibold text-gray-900">Tirupur Office (H.O.)</h3>
              </div>
              <p className="text-gray-600 mb-2">
                36, 1st Cross Street, N.P. Nagar, Serankadu Post, Tirupur – 641608
              </p>
              <p className="text-sm text-gray-500">
                Serving Tirupur, Coimbatore, Erode, and western Tamil Nadu
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;