import React, { use } from 'react';
import { AuthContext } from '../Context/AuthContext';
import axios from 'axios';
import { useNavigate } from 'react-router';
import Swal from 'sweetalert2';

const AddFood = () => {
  const navigate = useNavigate();
  const { user } = use(AuthContext);
  const handleAddFood = e => {
    e.preventDefault();
    const form = e.target;

    const formData = new FormData(form)
    const newFood = Object.fromEntries(formData.entries())
    newFood.addedByName = user?.name
    newFood.email = user?.email

    newFood.purchaseCount = []
    // save food data
    axios.post(`${import.meta.env.VITE_API_URL}/add-food`, newFood).then(data => {
      console.log(data)
      Swal.fire({
        position: "top-end",
        icon: "success",
        title: "Your work has been saved",
        showConfirmButton: false,
        timer: 1500
      });

    })
      .catch(error => {
        console.log(error)
      })
      navigate('/')

    console.log(newFood)


  }
  return (
    <div>
      <div className="max-w-4xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-4 text-center text-green-400">
          Add a New Food Item
        </h1>
        <p className="mb-8 text-center text-green-600 bg-white rounded-xl px-2">
          Please fill out the form below to add a delicious new food item to our menu. Include all the details such as the name, image, category, quantity, price, and origin. Don’t forget to add a short description with ingredients and how it’s made!
        </p>

        <form onSubmit={handleAddFood} className="bg-white p-6 rounded-lg shadow-md grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Left Part */}
          <div className="space-y-6">
            <div>
              <label htmlFor="foodName" className="block text-sm font-medium text-gray-700 mb-1">
                Food Name
              </label>
              <input
                id="foodName"
                name="foodName"
                type="text"
                placeholder="Enter food name"
                className="w-full border border-gray-300 rounded-md px-3 py-2 placeholder-black text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div>
              <label htmlFor="foodImage" className="block text-sm font-medium text-gray-700 mb-1">
                Food Image URL
              </label>
              <input
                id="foodImage"
                name="foodImage"
                type="url"
                placeholder="Enter image URL"
                className="w-full border border-gray-300 rounded-md px-3 py-2 placeholder-black text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div>
              <label htmlFor="foodCategory" className="block text-sm font-medium text-gray-700 mb-1">
                Food Category
              </label>
              <input
                id="foodCategory"
                name="foodCategory"
                type="text"
                placeholder="e.g. Dessert, Main Course"
                className="w-full border border-gray-300 rounded-md px-3 py-2 placeholder-black text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="quantity" className="block text-sm font-medium text-gray-700 mb-1">
                  Quantity
                </label>
                <input
                  id="quantity"
                  name="quantity"
                  type="number"
                  min="1"
                  placeholder="1"
                  className="w-full border border-gray-300 rounded-md px-3 py-2 placeholder-black text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-1">
                  Price ($)
                </label>
                <input
                  id="price"
                  name="price"
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="0.00"
                  className="w-full border border-gray-300 rounded-md px-3 py-2 placeholder-black text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
            </div>
          </div>

          {/* Right Part */}
          <div className="space-y-6">
            <div>
              <label htmlFor="addedByName" className="block text-sm font-medium text-gray-700 mb-1">
                Added By (Name)
              </label>
              <input
                id="addedByName"
                name="addedByName"
                type="text"
                disabled
                placeholder="User Name"
                className="w-full border border-gray-200 bg-gray-100 rounded-md px-3 py-2 cursor-not-allowed placeholder-black text-black"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                disabled
                placeholder="user@example.com"
                className="w-full border border-gray-200 bg-gray-100 rounded-md px-3 py-2 cursor-not-allowed placeholder-black text-black"
              />
            </div>

            <div>
              <label htmlFor="foodOrigin" className="block text-sm font-medium text-gray-700 mb-1">
                Food Origin (Country)
              </label>
              <input
                id="foodOrigin"
                name="foodOrigin"
                type="text"
                placeholder="Country of origin"
                className="w-full border border-gray-300 rounded-md px-3 py-2 placeholder-black text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
                Description
              </label>
              <textarea
                id="description"
                name="description"
                rows="6"
                placeholder="Ingredients, making procedure, etc."
                className="w-full border border-gray-300 rounded-md px-3 py-2 placeholder-black text-black focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-green-600 text-white py-3 rounded-md font-semibold hover:bg-blue-700 transition"
            >
              Add Food
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddFood;
