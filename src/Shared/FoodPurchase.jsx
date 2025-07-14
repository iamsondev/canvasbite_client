import React, { useContext, useState } from 'react';
import { useLoaderData, useNavigate } from 'react-router'; // ✅ corrected import
import axios from 'axios';
import Swal from 'sweetalert2'; // ✅ SweetAlert2
import { AuthContext } from '../Pages/Context/AuthContext';

const FoodPurchase = () => {
  const food = useLoaderData();
  const { user } = useContext(AuthContext);
  const [quantity, setQuantity] = useState(1);
  const navigate = useNavigate();

  const handlePurchaseSubmit = async (e) => {
    e.preventDefault();

    const purchaseData = {
      foodId: food._id,
      foodName: food.foodName,
      price: food.price,
      quantity,
      buyerName: user.displayName || 'Anonymous',
      buyerEmail: user.email,
      date: new Date().toISOString(),
    };

    try {
      const res = await axios.post(`${import.meta.env.VITE_API_URL}/purchase`, purchaseData);
      if (res.data.insertedId || res.data.success) {
        // ✅ SweetAlert2 on success
        Swal.fire({
          title: 'Purchase Successful!',
          text: `You bought ${quantity} x ${food.foodName}.`,
          icon: 'success',
          confirmButtonColor: '#16a34a',
          confirmButtonText: 'OK',
        }).then(() => {
          navigate('/');
        });
      }
    } catch (error) {
      console.error('Purchase error:', error);
      // ✅ Optional error alert
      Swal.fire({
        title: 'Oops!',
        text: 'Something went wrong with your purchase.',
        icon: 'error',
        confirmButtonText: 'OK',
      });
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6 bg-white shadow-lg rounded-xl mt-10 text-black">
      <h2 className="text-3xl font-bold mb-6 text-center text-black">Purchase Food</h2>

      <form onSubmit={handlePurchaseSubmit} className="space-y-4 text-black">
        <div>
          <label className="block font-semibold text-black">Food Name</label>
          <input type="text" value={food.foodName} readOnly className="w-full px-4 py-2 border rounded text-black" />
        </div>
        <div>
          <label className="block font-semibold text-black">Price</label>
          <input type="text" value={`$${food.price}`} readOnly className="w-full px-4 py-2 border rounded text-black" />
        </div>
        <div>
          <label className="block font-semibold text-black">Quantity</label>
          <input
            type="number"
            min={1}
            max={food.quantity}
            value={quantity}
            onChange={(e) => setQuantity(parseInt(e.target.value))}
            className="w-full px-4 py-2 border rounded text-black"
            required
          />
        </div>
        <div>
          <label className="block font-semibold text-black">Buyer Name</label>
          <input type="text" value={user.displayName || ''} readOnly className="w-full px-4 py-2 border rounded text-black" />
        </div>
        <div>
          <label className="block font-semibold text-black">Buyer Email</label>
          <input type="email" value={user.email} readOnly className="w-full px-4 py-2 border rounded text-black" />
        </div>
        <div>
          <label className="block font-semibold text-black">Date</label>
          <input type="text" value={new Date().toLocaleDateString()} readOnly className="w-full px-4 py-2 border rounded text-black" />
        </div>

        <button type="submit" className="w-full bg-green-600 text-white font-bold py-2 rounded hover:bg-green-700 transition">
          Confirm Purchase
        </button>
      </form>
    </div>
  );
};

export default FoodPurchase;
