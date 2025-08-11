import React from 'react';
import { Palette, Truck, Shield, Star } from 'lucide-react';

const Products = () => {
  const products = [
    {
      title: 'School Uniforms',
      image: 'https://images.pexels.com/photos/8617742/pexels-photo-8617742.jpeg',
      description: 'Complete school uniform sets including shirts, trousers, skirts, ties, and accessories.',
      features: ['Cotton-blend fabrics', 'Durable construction', 'Size range: XS to XXL', 'Custom school logos'],
      customization: 'Available with school logos, colors, and specific design requirements'
    },
    {
      title: 'Corporate Uniforms',
      image: 'https://images.pexels.com/photos/5668842/pexels-photo-5668842.jpeg',
      description: 'Professional corporate attire including formal shirts, blazers, and corporate wear.',
      features: ['Premium fabrics', 'Professional finish', 'Custom branding', 'Various styles available'],
      customization: 'Tailored to corporate brand colors, logos, and professional standards'
    },
    {
      title: 'House T-Shirts',
      image: 'https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg',
      description: 'Comfortable house t-shirts for schools with different house colors and designs.',
      features: ['100% cotton options', 'Vibrant colors', 'Screen printing', 'Comfortable fit'],
      customization: 'Custom house names, colors, and unique designs for each house'
    },
    {
      title: 'Jersey Sets',
      image: 'https://images.pexels.com/photos/114296/pexels-photo-114296.jpeg',
      description: 'Sports jerseys for cricket, football, and other sports with moisture-wicking fabric.',
      features: ['Moisture-wicking material', 'Breathable fabric', 'Sublimation printing', 'Athletic fit'],
      customization: 'Team names, player numbers, sponsor logos, and custom color combinations'
    },
    {
      title: 'Cotton T-Shirts',
      image: 'https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg',
      description: 'High-quality cotton t-shirts suitable for casual wear and promotional purposes.',
      features: ['Pure cotton material', 'Pre-shrunk fabric', 'Color-fast printing', 'Multiple colors'],
      customization: 'Custom prints, logos, text, and promotional designs available'
    },
    {
      title: 'School Bags',
      image: 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg',
      description: 'Durable school bags and backpacks designed for students of all ages.',
      features: ['Water-resistant material', 'Ergonomic design', 'Multiple compartments', 'Strong zippers'],
      customization: 'School logos, student names, and custom color schemes'
    }
  ];

  const customizationOptions = [
    {
      icon: <Palette className="h-6 w-6 text-red-600" />,
      title: 'Custom Design',
      description: 'Unique designs tailored to your brand and requirements'
    },
    {
      icon: <Shield className="h-6 w-6 text-blue-600" />,
      title: 'Logo Embroidery',
      description: 'Professional embroidery services for logos and text'
    },
    {
      icon: <Star className="h-6 w-6 text-red-600" />,
      title: 'Color Matching',
      description: 'Exact color matching to your brand specifications'
    },
    {
      icon: <Truck className="h-6 w-6 text-blue-600" />,
      title: 'Bulk Orders',
      description: 'Competitive pricing for large quantity orders'
    }
  ];

  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Our <span className="text-red-600">Products</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Quality uniforms and apparel manufactured with precision and care for schools, corporates, and institutions.
          </p>
        </div>

        {/* Products Grid */}
        <div className="space-y-16 mb-20">
          {products.map((product, index) => (
            <div key={index} className={`grid grid-cols-1 lg:grid-cols-2 gap-8 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
              <div className={`${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-64 lg:h-80 object-cover rounded-lg shadow-lg"
                />
              </div>
              
              <div className={`space-y-4 ${index % 2 === 1 ? 'lg:col-start-1' : ''}`}>
                <h2 className="text-3xl font-bold text-gray-900">{product.title}</h2>
                <p className="text-gray-600 leading-relaxed">{product.description}</p>
                
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-gray-900">Key Features:</h3>
                  <ul className="space-y-1">
                    {product.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="text-gray-600 flex items-start">
                        <span className="text-red-600 mr-2">•</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-600">
                  <h4 className="font-semibold text-gray-900 mb-2">Customization Options:</h4>
                  <p className="text-gray-700 text-sm">{product.customization}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Customization Services */}
        <div className="bg-gray-50 rounded-lg p-8 md:p-12 mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              <span className="text-blue-600">Customization</span> Services
            </h2>
            <p className="text-lg text-gray-600">
              We offer comprehensive customization options to meet your specific requirements
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {customizationOptions.map((option, index) => (
              <div key={index} className="text-center p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
                <div className="flex justify-center mb-4">
                  {option.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {option.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {option.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Quality Assurance */}
        <div className="text-center bg-white p-8 md:p-12 rounded-lg shadow-md">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Quality <span className="text-red-600">Assurance</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Premium Materials</h3>
              <p className="text-gray-600">We source only the finest fabrics and materials for durability and comfort.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Skilled Craftsmanship</h3>
              <p className="text-gray-600">Our experienced team ensures every uniform is crafted to perfection.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Rigorous Testing</h3>
              <p className="text-gray-600">Each product undergoes quality checks before delivery to ensure standards.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;