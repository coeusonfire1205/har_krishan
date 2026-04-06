import React from 'react';
import { Shield, Target, Heart, Users, Award, TrendingUp } from 'lucide-react';
import { companyInfo } from '../mock/mockData';

export const About = () => {
  const values = [
    {
      icon: Shield,
      title: "Regulatory Compliance",
      description: "100% compliance with government rules for drug handling, storage, and distribution"
    },
    {
      icon: TrendingUp,
      title: "Inventory Excellence",
      description: "Advanced tracking of stock levels, expiry dates, and optimal inventory turnover"
    },
    {
      icon: Award,
      title: "Quality & Safety",
      description: "Maintain proper temperature-controlled storage conditions and safety standards"
    },
    {
      icon: Users,
      title: "Healthcare Focus",
      description: "Dedicated to ensuring medicine availability across Lucknow's healthcare network"
    }
  ];

  const milestones = [
    { year: "Founded", title: "Establishment", description: "Started operations in Lucknow with a vision to serve the local pharmaceutical market" },
    { year: "20+", title: "Manufacturer Partners", description: "Established partnerships with leading pharmaceutical companies" },
    { year: "50+", title: "Active Distributors", description: "Built a network of trusted distribution partners in Lucknow" },
    { year: "Lucknow", title: "City Operations", description: "Currently serving pharmaceutical distributors and medical shops in Lucknow" }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-green-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            About Har Krishna Pharma
          </h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Building Lucknow's most trusted pharmaceutical distribution network
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="bg-gradient-to-br from-blue-50 to-white p-8 md:p-12 rounded-3xl border border-blue-100">
              <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mb-6">
                <Target className="text-white" size={32} />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Mission</h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                To bridge the gap between pharmaceutical manufacturers and distributors by providing reliable, efficient, and compliant distribution solutions in Lucknow. We strive to ensure that quality medicines reach every medical shop in the city, contributing to better healthcare accessibility.
              </p>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-white p-8 md:p-12 rounded-3xl border border-green-100">
              <div className="w-16 h-16 bg-green-600 rounded-2xl flex items-center justify-center mb-6">
                <Heart className="text-white" size={32} />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Vision</h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                To become Lucknow's leading pharmaceutical wholesale distributor, recognized for our integrity, efficiency, and commitment to quality. We envision a future where every medical shop and distributor in the city has seamless access to genuine pharmaceutical products through our network.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-green-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Our Story
          </h2>
          <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              Founded by <span className="font-semibold text-blue-600">{companyInfo.owner}</span>, Har Krishna Pharma began with a clear mission: to act as the vital middle link between pharmaceutical manufacturers and healthcare providers like pharmacies, hospitals, and clinics in Lucknow.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              We ensure that medicines and medical products move efficiently from factories to where patients can access them. Through proper procurement, temperature-controlled storage, efficient logistics, and strict regulatory compliance, we make healthcare more accessible.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Today, we proudly serve 50+ pharmacies and healthcare providers in Lucknow, working with 20+ leading pharmaceutical manufacturers. Our role is crucial in ensuring medicine availability, maintaining quality standards, and enabling faster response during health emergencies.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Core Values
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div 
                  key={index}
                  className="text-center p-6 rounded-2xl hover:bg-blue-50 transition-all group"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-green-500 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="text-white" size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {value.title}
                  </h3>
                  <p className="text-gray-600">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Journey
            </h2>
            <p className="text-lg text-gray-600">
              Key milestones in our growth story
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {milestones.map((milestone, index) => (
              <div 
                key={index}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow text-center"
              >
                <div className="text-4xl font-bold text-blue-600 mb-2">
                  {milestone.year}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {milestone.title}
                </h3>
                <p className="text-sm text-gray-600">
                  {milestone.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12">
            Leadership
          </h2>
          
          <div className="bg-gradient-to-br from-blue-50 to-green-50 p-8 md:p-12 rounded-3xl">
            <div className="w-32 h-32 bg-gradient-to-br from-blue-600 to-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-white text-4xl font-bold">
                {companyInfo.owner.split(' ').map(n => n[0]).join('')}
              </span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              {companyInfo.owner}
            </h3>
            <p className="text-lg text-blue-600 font-medium mb-4">
              Founder & Managing Director
            </p>
            <p className="text-gray-700 leading-relaxed max-w-2xl mx-auto">
              With a deep understanding of the pharmaceutical industry and a vision for creating a trusted distribution network, {companyInfo.owner} founded Har Krishna Pharma to bridge the gap between manufacturers and distributors. Under his leadership, the company has grown to become a trusted name in pharmaceutical wholesale distribution.
            </p>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-blue-700 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Certifications & Compliance
            </h2>
            <p className="text-xl text-blue-100">
              Fully licensed and compliant with all pharmaceutical regulations
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-white/10 backdrop-blur-sm rounded-2xl">
              <Award className="text-white mx-auto mb-4" size={48} />
              <h3 className="text-xl font-bold mb-2">Drug License</h3>
              <p className="text-blue-100">Authorized wholesale pharmaceutical distributor</p>
            </div>
            <div className="text-center p-8 bg-white/10 backdrop-blur-sm rounded-2xl">
              <Shield className="text-white mx-auto mb-4" size={48} />
              <h3 className="text-xl font-bold mb-2">GST Registered</h3>
              <p className="text-blue-100">Compliant with all tax regulations</p>
            </div>
            <div className="text-center p-8 bg-white/10 backdrop-blur-sm rounded-2xl">
              <Users className="text-white mx-auto mb-4" size={48} />
              <h3 className="text-xl font-bold mb-2">Quality Certified</h3>
              <p className="text-blue-100">ISO standards for quality management</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
