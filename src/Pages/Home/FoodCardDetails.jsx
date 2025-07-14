import React, { useContext } from 'react';
import { useLoaderData, useNavigate } from 'react-router'; // react-router-dom instead of 'react-router'
import { AuthContext } from '../Context/AuthContext';

const FoodCardDetails = () => {
  const { user } = useContext(AuthContext);
  const food = useLoaderData();
  const navigate = useNavigate();

  const {
    _id,
    foodName,
    foodImage,
    foodCategory,
    quantity,
    price,
    foodOrigin,
    description,
    purchaseCount = [], // default empty array
  } = food || {};

  // Purchase count is the length of purchaseCount array
  const purchaseTotal = purchaseCount.length;

  // Redirect to the Food Purchase Page with the food ID
  const handlePurchase = () => {
    if (!user) {
      // If user not logged in, redirect to login or show a toast (optional)
      alert('Please login to purchase this food.');
      return;
    }
    navigate(`/foodPurchase/${food._id}`);
  };

  return (
    <div className="group max-w-5xl mx-auto p-6 sm:p-10 bg-white rounded-2xl shadow-lg border border-gray-100 transition-all duration-300 hover:shadow-2xl">
      <div className="flex flex-col md:flex-row gap-10">
        {/* Image Section */}
        <div className="md:w-1/2 overflow-hidden rounded-2xl shadow-md transform transition-transform duration-500 group-hover:scale-105">
          {foodImage ? (
            <img
              src={foodImage}
              alt={foodName}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-64 bg-gray-100 flex items-center justify-center text-gray-400 text-lg">
              No Image Available
            </div>
          )}
        </div>

        {/* Details Section */}
        <div className="md:w-1/2 flex flex-col justify-between space-y-6">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4 group-hover:text-green-600 transition-colors duration-300">
              {foodName}
            </h1>
            <p className="text-gray-600 leading-relaxed mb-4 group-hover:text-gray-800 transition-colors duration-300">
              {description}
            </p>

            <ul className="space-y-3 text-gray-800">
              <li>
                <span className="font-semibold text-gray-900">Category:</span> {foodCategory}
              </li>
              <li>
                <span className="font-semibold text-gray-900">Origin:</span> {foodOrigin}
              </li>
              <li>
                <span className="font-semibold text-gray-900">Available Quantity:</span> {quantity}
              </li>
              <li>
                <span className="font-semibold text-gray-900">Price:</span>{' '}
                <span className="text-green-600 text-xl font-bold">${parseFloat(price).toFixed(2)}</span>
              </li>
              <li>
                <span className="font-semibold text-gray-900">Purchase Count:</span> {purchaseTotal}
              </li>
            </ul>
          </div>

          <button
            onClick={handlePurchase}
            className="w-full md:w-auto bg-gradient-to-r from-green-500 to-green-600 text-white font-semibold py-3 px-8 rounded-lg shadow-md transition-all duration-300 hover:from-green-600 hover:to-green-700 hover:scale-105"
          >
            Purchase
          </button>
        </div>
      </div>
    </div>
  );
};

export default FoodCardDetails;
