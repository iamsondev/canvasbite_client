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

    const formData = new FormData(form);
    const newFood = Object.fromEntries(formData.entries());
    newFood.addedByName = user?.name;
    newFood.email = user?.email;
    newFood.purchaseCount = [];

    axios
      .post(`${import.meta.env.VITE_API_URL}/add-food`, newFood)
      .then(data => {
        Swal.fire({
          position: 'top-end',
          icon: 'success',
          title: 'Your Food has been Added successfully',
          showConfirmButton: false,
          timer: 1500,
        });
      })
      .catch(error => console.log(error));

    navigate('/');
  };

  return (
    <div className="min-h-screen bg-base-100 py-10">
      <div className="max-w-5xl mx-auto px-4">
        <h1 className="text-4xl font-extrabold mb-6 text-center text-primary">
          Add a New Food Item
        </h1>

        <p className="mb-10 text-center text-base-content bg-base-200 py-4 px-6 rounded-xl shadow">
          Please fill out the form below to add a delicious new food item to our menu. Include all
          details such as name, image, category, quantity, price, and origin. Don’t forget a short
          description!
        </p>

        <form
          onSubmit={handleAddFood}
          className="bg-base-200 p-8 rounded-2xl shadow-xl grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {/* Left Column */}
          <div className="space-y-5">
            <div>
              <label className="label">
                <span className="label-text text-base-content">Food Name</span>
              </label>
              <input
                name="foodName"
                type="text"
                placeholder="Enter food name"
                className="input input-bordered w-full"
                required
              />
            </div>

            <div>
              <label className="label">
                <span className="label-text text-base-content">Food Image URL</span>
              </label>
              <input
                name="foodImage"
                type="url"
                placeholder="Enter image URL"
                className="input input-bordered w-full"
                required
              />
            </div>

            <div>
              <label className="label">
                <span className="label-text text-base-content">Food Category</span>
              </label>
              <input
                name="foodCategory"
                type="text"
                placeholder="e.g. Dessert, Main Course"
                className="input input-bordered w-full"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="label">
                  <span className="label-text text-base-content">Quantity</span>
                </label>
                <input
                  name="quantity"
                  type="number"
                  min="1"
                  placeholder="1"
                  className="input input-bordered w-full"
                  required
                />
              </div>

              <div>
                <label className="label">
                  <span className="label-text text-base-content">Price ($)</span>
                </label>
                <input
                  name="price"
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="0.00"
                  className="input input-bordered w-full"
                  required
                />
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-5">
            <div>
              <label className="label">
                <span className="label-text text-base-content">Added By (Name)</span>
              </label>
              <input
                type="text"
                disabled
                placeholder="User Name"
                value={user?.name || ''}
                className="input input-bordered w-full bg-base-300 text-base-content"
              />
            </div>

            <div>
              <label className="label">
                <span className="label-text text-base-content">Email</span>
              </label>
              <input
                type="email"
                disabled
                placeholder="user@example.com"
                value={user?.email || ''}
                className="input input-bordered w-full bg-base-300 text-base-content"
              />
            </div>

            <div>
              <label className="label">
                <span className="label-text text-base-content">Food Origin (Country)</span>
              </label>
              <input
                name="foodOrigin"
                type="text"
                placeholder="Country of origin"
                className="input input-bordered w-full"
                required
              />
            </div>

            <div>
              <label className="label">
                <span className="label-text text-base-content">Description</span>
              </label>
              <textarea
                name="description"
                rows="5"
                placeholder="Ingredients, preparation, etc."
                className="textarea textarea-bordered w-full"
                required
              ></textarea>
            </div>

            <button type="submit" className="btn btn-primary w-full mt-4">
              Add Food
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddFood;
