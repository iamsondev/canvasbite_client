import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router';

const AllFoodPage = () => {
  const [foods, setFoods] = useState([]);
  const [filteredFoods, setFilteredFoods] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_API_URL}/foods`)
      .then((res) => {
        setFoods(res.data);
        setFilteredFoods(res.data);
      })
      .catch((err) => console.error(err));
  }, []);

  const handleSearch = (e) => {
    const keyword = e.target.value.toLowerCase();
    setSearchTerm(keyword);
    const matchedFoods = foods.filter((food) =>
      food.foodName?.toLowerCase().includes(keyword)
    );
    setFilteredFoods(matchedFoods);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      {/* Page Title */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-green-600">All Foods</h1>
      </div>

      {/* Search Input */}
      <div className="text-center mb-6">
        <input
          type="text"
          placeholder="Search foods by name..."
          value={searchTerm}
          onChange={handleSearch}
          className="w-full max-w-md px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
        />
      </div>

      {/* Foods Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {filteredFoods.map((food) => (
          <div key={food._id} className="bg-white p-4 rounded-lg shadow-md">
            <img
              src={food.foodImage}
              alt={food.foodName}
              className="w-full h-40 object-cover rounded mb-3"
              onError={(e) =>
                (e.target.src = 'https://dummyimage.com/200x150/ccc/000&text=No+Image')
              }
            />
            <h2 className="text-xl text-green-600 font-semibold">{food.foodName}</h2>
            <p className="text-sm text-gray-600">Price: ${food.price}</p>
            <p className="text-sm text-gray-600">Quantity: {food.quantity}</p>
            <Link
              to={`/foodCardDetails/${food._id}`}
              className="inline-block mt-3 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
            >
              View Details
            </Link>
          </div>
        ))}
      </div>

      {/* No results message */}
      {filteredFoods.length === 0 && (
        <p className="text-center text-gray-500 mt-10">
          No foods match your search.
        </p>
      )}
    </div>
  );
};

export default AllFoodPage;
