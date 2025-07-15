import React, { useState } from 'react';
import Banner from './Banner';
import { useLoaderData } from 'react-router';
import FoodCard from './FoodCard';
import { Link } from 'react-router';
import CustomerTestimonial from '../../Shared/CustomerTestimonial';
import WhyChooseUs from '../../Shared/WhyChooseUs';

const Home = () => {
  const data = useLoaderData();
  const [foods] = useState(data?.data || []);

  // Sort by purchase count and limit to top 6
  const topFoods = [...foods]
    .sort((a, b) => (b.purchaseCount?.length || 0) - (a.purchaseCount?.length || 0))
    .slice(0, 6);

  return (
    <div>
      <Banner />

      {/* Top Foods Section */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-center text-green-700 mb-8">
          Our Special Dishes
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {topFoods.map(food => (
            <FoodCard key={food._id} food={food} />
          ))}
        </div>

        {/* See All Button */}
        <div className="text-center mt-10">
          <Link to="/allFoodPage">
            <button className="bg-green-600 text-white px-6 py-3 rounded hover:bg-green-700">
              See All Foods
            </button>
          </Link>
        </div>
      </section>
      <CustomerTestimonial></CustomerTestimonial>
      <WhyChooseUs></WhyChooseUs>
    </div>
  );
};

export default Home;
