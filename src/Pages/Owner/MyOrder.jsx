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
      text: 'This order will be permanently removed.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#dc2626',
      cancelButtonColor: '#6b7280',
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
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h2 className="text-3xl font-bold text-center mb-10 text-primary">My Orders</h2>

      {loading ? (
        <p className="text-center text-base-content opacity-70 text-lg">Loading your orders...</p>
      ) : orders.length === 0 ? (
        <p className="text-center text-base-content opacity-70 text-lg">No orders found.</p>
      ) : (
        <div className="overflow-x-auto bg-base-100 rounded-xl shadow-md">
          <table className="min-w-full text-sm md:text-base table-auto">
            <thead className="bg-primary text-primary-content rounded-t-xl">
              <tr>
                <th className="px-6 py-4 text-left font-semibold">Food Name</th>
                <th className="px-6 py-4 text-left font-semibold">Price</th>
                <th className="px-6 py-4 text-left font-semibold">Buyer</th>
                <th className="px-6 py-4 text-left font-semibold">Order Date</th>
                <th className="px-6 py-4 text-left font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order, index) => (
                <tr
                  key={order._id}
                  className={`border-b border-base-300 transition hover:bg-base-200 ${
                    index % 2 === 0 ? 'bg-base-100' : 'bg-base-200'
                  }`}
                >
                  <td className="px-6 py-4 font-medium text-base-content">
                    {order.foodName || 'Unknown'}
                  </td>
                  <td className="px-6 py-4 text-base-content">
                    ${parseFloat(order.price || 0).toFixed(2)}
                  </td>
                  <td className="px-6 py-4 text-base-content">{order.buyerName || 'Unknown'}</td>
                  <td className="px-6 py-4 text-neutral-content">
                    {order.date
                      ? moment(order.date).format('MMMM Do YYYY, h:mm A')
                      : 'Unknown'}
                  </td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => handleDelete(order._id)}
                      disabled={deletingId === order._id}
                      className={`px-4 py-2 rounded-lg font-medium text-white transition duration-200 ${
                        deletingId === order._id
                          ? 'bg-error opacity-60 cursor-not-allowed'
                          : 'bg-error hover:bg-red-600'
                      }`}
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
