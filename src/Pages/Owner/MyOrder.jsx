import React, { useContext, useEffect, useState } from 'react';
import axios from 'axios';
import moment from 'moment';
import Swal from 'sweetalert2';
import { AuthContext } from '../Context/AuthContext';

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
      <h2 className="text-3xl font-bold text-center mb-8 text-green-600">My Orders</h2>

      {loading ? (
        <p className="text-center text-gray-600">Loading orders...</p>
      ) : orders.length === 0 ? (
        <p className="text-center text-gray-600">No orders found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white rounded shadow-md">
            <thead className="bg-green-600 text-white">
              <tr>
                <th className="py-3 px-6 text-left font-semibold">Food Name</th>
                <th className="py-3 px-6 text-left font-semibold">Price</th>
                <th className="py-3 px-6 text-left font-semibold">Buyer</th>
                <th className="py-3 px-6 text-left font-semibold">Order Date</th>
                <th className="py-3 px-6 text-left font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr
                  key={order._id}
                  className="border-b hover:bg-green-50 transition-colors"
                >
                  <td className="py-3 px-6 text-gray-800 font-medium">{order.foodName || 'Unknown'}</td>
                  <td className="py-3 px-6 text-gray-800 font-medium">${parseFloat(order.price || 0).toFixed(2)}</td>
                  <td className="py-3 px-6 text-gray-800 font-medium">{order.buyerName || 'Unknown'}</td>
                  <td className="py-3 px-6 text-gray-600 text-sm">
                    {order.date
                      ? moment(order.date).format('MMMM Do YYYY, h:mm A')
                      : 'Unknown'}
                  </td>
                  <td className="py-3 px-6">
                    <button
                      onClick={() => handleDelete(order._id)}
                      disabled={deletingId === order._id}
                      className={`px-3 py-1 rounded text-white ${
                        deletingId === order._id
                          ? 'bg-red-300 cursor-not-allowed'
                          : 'bg-red-500 hover:bg-red-600'
                      } transition`}
                    >
                      {deletingId === order._id ? 'Deleting...' : 'Delete'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default MyOrder;
