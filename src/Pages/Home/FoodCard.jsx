import React from 'react';
import { Link } from 'react-router';

const FoodCard = ({ food }) => {
  const {
    _id,
    foodName,
    price,
    foodImage,
    quantity,
  } = food;

  return (
    <div className="max-w-sm mx-auto bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-md hover:shadow-xl transition duration-300 group">
      {/* Food Image */}
      <div className="overflow-hidden">
        <img
          src={foodImage}
          alt={foodName}
          className="w-full h-52 object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
        />
      </div>

      {/* Content */}
      <div className="p-5 space-y-4">
        <h2 className="text-xl font-semibold text-gray-800 truncate">{foodName}</h2>

        <div className="flex items-center justify-between text-sm text-gray-600">
          <span className="text-lg text-green-600 font-bold">${price}</span>
          <span className="text-gray-500">Available: <strong>{quantity}</strong></span>
        </div>

        <Link to={`/foodCardDetails/${_id}`}>
          <button className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2.5 rounded-xl shadow-sm hover:shadow-md transition duration-300">
            View Details
          </button>
        </Link>
      </div>
    </div>
  );
};

export default FoodCard;
