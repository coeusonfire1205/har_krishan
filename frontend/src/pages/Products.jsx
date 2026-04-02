import React from 'react';
import { productCategories } from '../mock/mockData';
import { Package, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Products = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-green-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Our Product Portfolio
          </h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Comprehensive range of pharmaceutical products from trusted manufacturers
          </p>
        </div>
      </section>

      {/* Product Categories */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Product Categories
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Over 1,000+ SKUs across multiple pharmaceutical categories
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {productCategories.map((category) => (
              <div 
                key={category.id}
                className="group bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-xl transition-all hover:scale-105"
              >
                <div className="h-48 bg-gradient-to-br from-blue-100 to-green-100 flex items-center justify-center">
                  <Package className="text-blue-600" size={64} />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {category.name}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {category.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-blue-600 font-medium">
                      {category.productCount}+ Products
                    </span>
                    <Link
                      to="/enquiry"
                      className="text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1 group-hover:gap-2 transition-all"
                    >
                      Enquire
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-green-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Looking for Specific Products?
          </h2>
          <p className="text-xl text-gray-600 mb-10">
            Can't find what you're looking for? Send us an enquiry and our team will get back to you with availability and pricing.
          </p>
          <Link
            to="/enquiry"
            className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 text-white rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all"
          >
            Submit Product Enquiry
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
};
