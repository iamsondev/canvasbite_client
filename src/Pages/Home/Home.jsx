import React, { useState } from 'react';
import Banner from './Banner';
import { useLoaderData } from 'react-router';
import FoodCard from './FoodCard';
import { Link } from 'react-router';
import CustomerTestimonial from '../../Shared/CustomerTestimonial';
import WhyChooseUs from '../../Shared/WhyChooseUs';
import { GiKnifeFork } from 'react-icons/gi';

const Home = () => {
  const data = useLoaderData();
  const [foods] = useState(data?.data || []);

  const topFoods = [...foods]
    .sort((a, b) => (b.purchaseCount?.length || 0) - (a.purchaseCount?.length || 0))
    .slice(0, 6);

  return (
    <main className="min-h-screen bg-base-100 text-base-content">
      {/* Hero Section */}
      <header className="max-w-6xl mx-auto text-center mt-10 mb-6 px-4">
        <h1 className="text-4xl md:text-5xl font-extrabold text-primary tracking-tight leading-snug">
          Welcome to <span className="text-secondary">CanvasBite</span>
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-gray-500">
          Discover delicious meals crafted with fresh ingredients — delivered to your doorstep or enjoyed in our cozy ambiance.
        </p>
      </header>

      {/* Banner Section */}
      <Banner />

      {/* Top Foods Section */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="flex items-center justify-center mb-10 space-x-4">
          <GiKnifeFork className="text-primary text-4xl animate-bounce" />
          <h2 className="text-3xl md:text-4xl font-bold text-primary">Our Special Dishes</h2>
          <GiKnifeFork className="text-primary text-4xl animate-bounce" />
        </div>

        <p className="text-center max-w-3xl mx-auto text-gray-500 mb-12 text-lg">
          Explore our top-rated dishes — crafted with passion, served with love.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {topFoods.map(food => (
            <FoodCard key={food._id} food={food} />
          ))}
        </div>

       
        <div className="text-center mt-14">
          <Link to="/allFoodPage" aria-label="See all food items">
            <button className="btn btn-primary px-8 py-3 rounded-full text-white text-lg shadow-md hover:scale-105 transition duration-200">
              See All Foods
            </button>
          </Link>
        </div>
      </section>

      
      <section className="bg-base-200 py-20" aria-labelledby="testimonials-heading">
        <div className="max-w-6xl mx-auto px-4">
          <CustomerTestimonial />
        </div>
      </section>

     
      <section className="bg-primary/5 py-20" aria-labelledby="why-choose-heading">
        <div className="max-w-6xl mx-auto px-4">
          <WhyChooseUs />
        </div>
      </section>
    </main>
  );
};

export default Home;
