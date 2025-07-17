import React, { useContext, useState, useEffect } from 'react';
import { useLoaderData, useNavigate } from 'react-router';
import axios from 'axios';
import Swal from 'sweetalert2';
import { AuthContext } from '../Pages/Context/AuthContext';

const FoodPurchase = () => {
  const food = useLoaderData();
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [quantity, setQuantity] = useState(1);
  const [isPurchaseDisabled, setIsPurchaseDisabled] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (food.quantity === 0) {
      setIsPurchaseDisabled(true);
      setErrorMessage('Sorry, this item is not available right now.');
    } else if (user?.email === food.email) {
      setIsPurchaseDisabled(true);
      setErrorMessage("You can't purchase your own added food.");
    } else {
      setIsPurchaseDisabled(false);
      setErrorMessage('');
    }
  }, [food.quantity, food.email, user?.email]);

  const handleQuantityChange = (e) => {
    let val = Number(e.target.value);
    if (val > food.quantity) val = food.quantity;
    if (val < 1) val = 1;
    setQuantity(val);
  };

  const handlePurchaseSubmit = async (e) => {
    e.preventDefault();

    if (isPurchaseDisabled) return;

    if (quantity > food.quantity) {
      Swal.fire({
        title: 'Invalid Quantity',
        text: `You cannot buy more than the available quantity (${food.quantity}).`,
        icon: 'warning',
        confirmButtonText: 'OK',
      });
      return;
    }

    const purchaseData = {
      foodId: food._id,
      foodName: food.foodName,
      price: food.price,
      quantity,
      buyerName: user?.displayName || 'Anonymous',
      buyerEmail: user?.email,
      date: new Date().toISOString(),
    };

    try {
      const res = await axios.post(`${import.meta.env.VITE_API_URL}/purchase`, purchaseData);
      const result = res.data;
      console.log("Purchase result:", result);

      if (result.success || result.data?.insertedId) {
        Swal.fire({
          title: 'Purchase Successful!',
          text: `You bought ${quantity} x ${food.foodName}.`,
          icon: 'success',
          confirmButtonColor: '#16a34a',
          confirmButtonText: 'OK',
        }).then(() => {
          navigate('/');
        });
      } else {
        Swal.fire({
          title: 'Purchase Failed',
          text: result.message || 'Something went wrong.',
          icon: 'warning',
          confirmButtonText: 'OK',
        });
      }
    } catch (error) {
      console.error('Purchase error:', error);
      Swal.fire({
        title: 'Oops!',
        text: 'Something went wrong with your purchase.',
        icon: 'error',
        confirmButtonText: 'OK',
      });
    }

  };

  return (
    <div className="max-w-xl mx-auto p-6 rounded-xl shadow-lg mt-10
                    bg-base-100 text-base-content
                    dark:bg-gray-900 dark:text-gray-100
                    transition-colors duration-300">
      <h2 className="text-3xl font-bold mb-6 text-center text-primary dark:text-primary-light">
        Purchase Food
      </h2>

      <form onSubmit={handlePurchaseSubmit} className="space-y-5">
        <div>
          <label className="block font-semibold mb-1">Food Name</label>
          <input
            type="text"
            value={food.foodName}
            readOnly
            className="w-full px-4 py-2 border border-gray-300 rounded
                       bg-transparent text-base-content
                       dark:border-gray-700 dark:text-gray-100
                       focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <div>
          <label className="block font-semibold mb-1">Price</label>
          <input
            type="text"
            value={`$${food.price}`}
            readOnly
            className="w-full px-4 py-2 border border-gray-300 rounded
                       bg-transparent text-base-content
                       dark:border-gray-700 dark:text-gray-100
                       focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <div>
          <label className="block font-semibold mb-1">Quantity</label>
          <input
            type="number"
            min={1}
            max={food.quantity}
            value={quantity}
            onChange={handleQuantityChange}
            className={`w-full px-4 py-2 border rounded
                        bg-transparent
                        focus:outline-none focus:ring-2 focus:ring-primary
                        ${isPurchaseDisabled
                ? 'border-gray-400 cursor-not-allowed text-gray-400 dark:text-gray-600 dark:border-gray-600'
                : 'border-gray-300 text-base-content dark:border-gray-700 dark:text-gray-100'
              }`}
            required
            disabled={isPurchaseDisabled}
          />
          <p className="mt-1 text-sm text-muted">
            Available Quantity: <span className="font-semibold">{food.quantity}</span>
          </p>
        </div>

        <div>
          <label className="block font-semibold mb-1">Buyer Name</label>
          <input
            type="text"
            value={user?.displayName || ''}
            readOnly
            className="w-full px-4 py-2 border border-gray-300 rounded
                       bg-transparent text-base-content
                       dark:border-gray-700 dark:text-gray-100
                       focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <div>
          <label className="block font-semibold mb-1">Buyer Email</label>
          <input
            type="email"
            value={user?.email || ''}
            readOnly
            className="w-full px-4 py-2 border border-gray-300 rounded
                       bg-transparent text-base-content
                       dark:border-gray-700 dark:text-gray-100
                       focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <div>
          <label className="block font-semibold mb-1">Date</label>
          <input
            type="text"
            value={new Date().toLocaleDateString()}
            readOnly
            className="w-full px-4 py-2 border border-gray-300 rounded
                       bg-transparent text-base-content
                       dark:border-gray-700 dark:text-gray-100
                       focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        {errorMessage && (
          <p className="text-center text-red-600 font-semibold">{errorMessage}</p>
        )}

        <button
          type="submit"
          disabled={isPurchaseDisabled}
          className={`w-full py-3 rounded-lg font-bold transition
                      ${isPurchaseDisabled
              ? 'bg-gray-400 cursor-not-allowed text-gray-700 dark:text-gray-400'
              : 'bg-green-600 hover:bg-green-700 text-white'
            }`}
        >
          Confirm Purchase
        </button>
      </form>
    </div>
  );
};

export default FoodPurchase;
