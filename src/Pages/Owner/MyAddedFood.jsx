import React, { useState } from 'react';
import { useLoaderData } from 'react-router';
import FoodCard from '../Home/FoodCard';

const MyAddedFood = () => {
  const data = useLoaderData();
  console.log("loaded food", data);
  const [foods, setFoods] = useState(data || []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-white">
      <section className="max-w-7xl mx-auto px-4 py-14">
        <h2 className="text-4xl font-extrabold text-center text-green-700 mb-10 animate-fade-in">
          My Added Food
        </h2>

        {foods?.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {foods.map(food => (
              <FoodCard key={food._id} food={food} />
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500 text-lg mt-10">
            No food items added yet.
          </p>
        )}
      </section>
    </div>
  );
};

export default MyAddedFood;
