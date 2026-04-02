import React from 'react';
import { MapPin, Package, Warehouse, TrendingUp } from 'lucide-react';
import { companyInfo, distributionCoverage } from '../mock/mockData';

export const Distribution = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Our Distribution Network
          </h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Comprehensive pharmaceutical distribution across India with efficient logistics and timely delivery
          </p>
        </div>
      </section>

      {/* Coverage Map Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Pan-India Coverage
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                We serve pharmaceutical distributors and medical shops across 15+ states with our robust supply chain network. Our strategic warehouse locations ensure quick and reliable delivery to even remote areas.
              </p>
              
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="p-4 bg-blue-50 rounded-xl">
                  <div className="text-3xl font-bold text-blue-600 mb-1">15+</div>
                  <div className="text-sm text-gray-600">States Covered</div>
                </div>
                <div className="p-4 bg-green-50 rounded-xl">
                  <div className="text-3xl font-bold text-green-600 mb-1">500+</div>
                  <div className="text-sm text-gray-600">Active Partners</div>
                </div>
                <div className="p-4 bg-purple-50 rounded-xl">
                  <div className="text-3xl font-bold text-purple-600 mb-1">24-48h</div>
                  <div className="text-sm text-gray-600">Delivery Time</div>
                </div>
                <div className="p-4 bg-orange-50 rounded-xl">
                  <div className="text-3xl font-bold text-orange-600 mb-1">99.8%</div>
                  <div className="text-sm text-gray-600">On-Time Rate</div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-green-50 p-6 rounded-2xl">
                <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <MapPin className="text-blue-600" size={20} />
                  States We Serve
                </h3>
                <div className="flex flex-wrap gap-2">
                  {distributionCoverage.states.map((state, index) => (
                    <span 
                      key={index}
                      className="px-3 py-1 bg-white text-sm text-gray-700 rounded-full border border-blue-100"
                    >
                      {state}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <div className="bg-gray-100 rounded-2xl overflow-hidden shadow-xl">
                <iframe
                  src={companyInfo.mapEmbed}
                  width="100%"
                  height="500"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full"
                  title="Har Krishna Pharma Location"
                ></iframe>
              </div>
              
              <div className="mt-6 p-6 bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-2xl">
                <h3 className="font-bold text-lg mb-3">Headquarters</h3>
                <p className="text-blue-100 text-sm leading-relaxed">
                  {companyInfo.address}
                </p>
                <a 
                  href={companyInfo.mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-4 px-6 py-2 bg-white text-blue-600 rounded-lg font-medium hover:shadow-lg transition-all"
                >
                  Get Directions
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Warehouses Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Warehouse Network
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Strategically located warehouses with temperature-controlled storage facilities
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {distributionCoverage.warehouses.map((warehouse, index) => (
              <div 
                key={index}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-4">
                  <Warehouse className="text-blue-600" size={32} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {warehouse.city}
                </h3>
                <p className="text-sm text-gray-600 mb-1">{warehouse.type}</p>
                <p className="text-sm text-blue-600 font-medium">{warehouse.capacity}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Logistics Capabilities */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Supply Chain Excellence
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              State-of-the-art logistics infrastructure for seamless pharmaceutical distribution
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-white rounded-2xl border border-blue-100">
              <div className="w-14 h-14 bg-blue-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Package className="text-white" size={28} />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Cold Chain Storage</h3>
              <p className="text-sm text-gray-600">Temperature-controlled facilities for sensitive medicines</p>
            </div>

            <div className="text-center p-6 bg-gradient-to-br from-green-50 to-white rounded-2xl border border-green-100">
              <div className="w-14 h-14 bg-green-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="text-white" size={28} />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Real-time Tracking</h3>
              <p className="text-sm text-gray-600">Monitor your shipments at every stage</p>
            </div>

            <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-white rounded-2xl border border-purple-100">
              <div className="w-14 h-14 bg-purple-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Warehouse className="text-white" size={28} />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Large Capacity</h3>
              <p className="text-sm text-gray-600">20,000+ sq ft of total warehouse space</p>
            </div>

            <div className="text-center p-6 bg-gradient-to-br from-orange-50 to-white rounded-2xl border border-orange-100">
              <div className="w-14 h-14 bg-orange-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                <MapPin className="text-white" size={28} />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Strategic Locations</h3>
              <p className="text-sm text-gray-600">Warehouses in key distribution hubs</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
