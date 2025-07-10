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
    <div className="max-w-sm mx-auto bg-white rounded-2xl overflow-hidden shadow-md transform transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 hover:border-green-500 border border-transparent group">
      {/* Food Image */}
      <div className="overflow-hidden">
        <img
          src={foodImage}
          alt={foodName}
          className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Content */}
      <div className="p-5 space-y-3">
        <h2 className="text-xl font-semibold text-gray-800 truncate">{foodName}</h2>

        <div className="flex items-center justify-between text-sm text-gray-600">
          <span className="text-green-600 font-bold text-lg">${price}</span>
          <span>Available: <strong>{quantity}</strong></span>
        </div>

       <Link to={`/foodCardDetails/${_id}`}> <button className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded-lg transition-colors duration-300">
          View Details
        </button></Link>
      </div>
    </div>
  );
};

export default FoodCard;
