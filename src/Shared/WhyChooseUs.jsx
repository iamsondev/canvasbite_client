import React from 'react';
import { CheckCircle } from 'lucide-react';

const WhyChooseUs = () => {
  const features = [
    "Fresh & Organic Ingredients",
    "Fast and Reliable Delivery",
    "Affordable Pricing",
    "Verified Chefs & Restaurants",
    "Hygienic Food Preparation",
    "24/7 Customer Support",
  ];

  return (
    <section className="bg-gradient-to-br from-green-50 via-white to-green-100 py-20">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-green-700">Why Choose <span className="text-orange-500">CanvasBite</span></h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mt-4">
            We don’t just serve food — we deliver quality, convenience, and care. Here’s why thousands choose us every day.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white border-l-4 border-green-500 shadow-md hover:shadow-xl transition-all duration-300 rounded-xl p-6 flex items-start gap-4"
            >
              <div className="bg-green-100 p-2 rounded-full">
                <CheckCircle className="text-green-600" size={28} />
              </div>
              <p className="text-lg text-gray-800 font-semibold leading-snug">{feature}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
