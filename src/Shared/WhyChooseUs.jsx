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
    <section className="bg-green-100 py-16">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold text-green-700 mb-4">Why Choose Us</h2>
        <p className="text-gray-700 max-w-2xl mx-auto mb-10">
          We don’t just serve food, we deliver happiness. Here’s why thousands trust us to satisfy their cravings every day.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 text-left">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white shadow-md rounded-xl p-6 flex items-start gap-4 hover:shadow-lg transition"
            >
              <CheckCircle className="text-green-600 mt-1" size={24} />
              <p className="text-gray-800 font-medium">{feature}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
