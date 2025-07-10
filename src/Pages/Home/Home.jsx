import React, { useState } from 'react';
import Banner from './Banner';
import { useLoaderData } from 'react-router';
import FoodCard from './FoodCard';

const Home = () => {
  const data = useLoaderData();
  const [foods, setFoods] = useState(data?.data || []);

  return (
    <div>
      <Banner />

      <section className="max-w-7xl mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold text-center mb-8">Our Special Dishes</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {foods.map(food => (
            <FoodCard key={food._id} food={food} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
