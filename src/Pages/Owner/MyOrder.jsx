import React, { useContext, useEffect, useState } from 'react';
import axios from 'axios';
import moment from 'moment';
import Swal from 'sweetalert2';
import { AuthContext } from '../Context/AuthContext';

const fallbackImage = 'https://dummyimage.com/100x100/cccccc/000000.png&text=No+Image';

const MyOrder = () => {
  const { user } = useContext(AuthContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    if (user?.email) {
      axios
        .get(`${import.meta.env.VITE_API_URL}/purchase?email=${user.email}`)
        .then((res) => {
          setOrders(res.data);
          setLoading(false);
        })
        .catch((err) => {
          console.error('Fetch error:', err);
          setLoading(false);
        });
    }
  }, [user?.email]);

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: 'You will not be able to recover this order!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#e3342f',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, delete it!',
    });

    if (result.isConfirmed) {
      try {
        setDeletingId(id);
        const res = await axios.delete(`${import.meta.env.VITE_API_URL}/purchase/${id}`);
        if (res.data.deletedCount > 0) {
          setOrders((prev) => prev.filter((order) => order._id !== id));
          Swal.fire('Deleted!', 'Your order has been deleted.', 'success');
        }
      } catch (error) {
        Swal.fire('Error!', 'Something went wrong.', 'error');
      } finally {
        setDeletingId(null);
      }
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6 mt-10">
      <h2 className="text-3xl font-bold text-center mb-8 text-green-500">My Orders</h2>

      {loading ? (
        <p className="text-center text-gray-600">Loading orders...</p>
      ) : orders.length === 0 ? (
        <p className="text-center text-gray-600">No orders found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {orders.map((order) => {
            const imageSrc =
              order.foodImage && order.foodImage.trim() !== ''
                ? order.foodImage
                : fallbackImage;

            return (
              <div
                key={order._id}
                className="bg-white shadow-md p-4 rounded-lg flex gap-4 items-center"
              >
                <img
                  src={imageSrc}
                  alt={order.foodName || 'Food'}
                  className="w-24 h-24 object-cover rounded-lg"
                  onError={(e) => {
                    e.target.onerror = null; 
                    e.target.src = fallbackImage;
                  }}
                />
                <div className="flex-1">
                  <h3 className="text-xl text-green-500 font-semibold">{order.foodName || 'Unknown Food'}</h3>
                  <p className="text-gray-700">Price: ${parseFloat(order.price || 0).toFixed(2)}</p>
                  <p className="text-gray-600">Buyer: {order.buyerName || 'Unknown'}</p>
                  <p className="text-sm text-gray-500">
                    Ordered on:{' '}
                    {order.date
                      ? moment(order.date).format('MMMM Do YYYY, h:mm A')
                      : 'Unknown'}
                  </p>
                </div>
                <button
                  onClick={() => handleDelete(order._id)}
                  disabled={deletingId === order._id}
                  className={`px-3 py-1 rounded text-white ${
                    deletingId === order._id
                      ? 'bg-red-300 cursor-not-allowed'
                      : 'bg-red-500 hover:bg-red-600'
                  }`}
                >
                  {deletingId === order._id ? 'Deleting...' : 'Delete'}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MyOrder;
