import React, { useState } from 'react';
import { X } from 'lucide-react';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const galleryItems = [
    {
      category: 'School Uniforms',
      images: [
        '/images/gallery/school-uniform-1.jpg',
        '/images/gallery/school-uniform-2.jpg',
        '/images/gallery/school-uniform-3.jpg'
      ]
    },
    {
      category: 'Corporate Uniforms',
      images: [
        '/images/gallery/corporate-uniform-1.jpg',
        '/images/gallery/corporate-uniform-2.jpg',
        '/images/gallery/corporate-uniform-3.jpg'
      ]
    },
    {
      category: 'Sports Jerseys',
      images: [
        '/images/gallery/sports-jersey-1.jpg',
        '/images/gallery/sports-jersey-2.jpg',
        '/images/gallery/sports-jersey-3.jpg'
      ]
    },
    {
      category: 'Cotton T-Shirts',
      images: [
        '/images/gallery/cotton-tshirt-1.jpg',
        '/images/gallery/cotton-tshirt-2.jpg',
        '/images/gallery/cotton-tshirt-3.jpg'
      ]
    },
    {
      category: 'Workspace & Team',
      images: [
        '/images/gallery/workspace-1.jpg',
        '/images/gallery/workspace-2.jpg',
        '/images/gallery/workspace-3.jpg'
      ]
    },
    {
      category: 'School Bags',
      images: [
        '/images/gallery/school-bag-1.jpg',
        '/images/gallery/school-bag-2.jpg',
        '/images/gallery/school-bag-3.jpg'
      ]
    }
  ];

  const allImages = galleryItems.flatMap(item => 
    item.images.map(image => ({ image, category: item.category }))
  );

  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Our <span className="text-red-600">Gallery</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore our collection of uniforms, workspace, and the quality craftsmanship that defines ARR Creation.
          </p>
        </div>

        {/* Category Sections */}
        {galleryItems.map((category, categoryIndex) => (
          <div key={categoryIndex} className="mb-16">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">
              <span className={categoryIndex % 2 === 0 ? 'text-blue-600' : 'text-red-600'}>
                {category.category}
              </span>
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {category.images.map((image, imageIndex) => (
                <div
                  key={imageIndex}
                  className="relative group cursor-pointer overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                  onClick={() => setSelectedImage(image)}
                >
                  <img
                    src={image}
                    alt={`${category.category} ${imageIndex + 1}`}
                    className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                    onError={(e) => {
                      // Fallback to placeholder if image doesn't exist
                      const target = e.target as HTMLImageElement;
                      target.src = `https://via.placeholder.com/400x300/DC2626/FFFFFF?text=${encodeURIComponent(category.category)}`;
                    }}
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
                    <span className="text-white font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      View Image
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Call to Action */}
        <div className="bg-gray-50 rounded-lg p-8 md:p-12 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Impressed by Our Work?
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            These are just a few examples of our quality craftsmanship. Contact us to discuss your 
            uniform requirements and see how we can create something special for your organization.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="inline-flex items-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-red-600 hover:bg-red-700 transition-colors"
            >
              Get a Quote
            </a>
            <a
              href="/products"
              className="inline-flex items-center px-8 py-3 border-2 border-blue-600 text-base font-medium rounded-md text-blue-600 bg-white hover:bg-blue-50 transition-colors"
            >
              View Products
            </a>
          </div>
        </div>

        {/* Image Modal */}
        {selectedImage && (
          <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4">
            <div className="relative max-w-4xl max-h-full">
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors z-10"
              >
                <X className="h-8 w-8" />
              </button>
              <img
                src={selectedImage}
                alt="Gallery image"
                className="max-w-full max-h-full object-contain rounded-lg"
                onError={(e) => {
                  // Fallback for modal image
                  const target = e.target as HTMLImageElement;
                  target.src = 'https://via.placeholder.com/800x600/DC2626/FFFFFF?text=Image+Not+Found';
                }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Gallery;