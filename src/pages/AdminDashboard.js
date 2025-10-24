import React, { useEffect, useState } from "react";
import api from "../api/axios";
import { useSelector } from "react-redux";

const AdminDashboard = () => {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const { token } = useSelector((state) => state.auth);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [prodRes, orderRes] = await Promise.all([
          api.get("/products"),
          api.get("/orders", { headers: { Authorization: `Bearer ${token}` } }),
        ]);
        setProducts(prodRes.data);
        setOrders(orderRes.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [token]);

  if (loading)
    return (
      <div className="flex justify-center mt-20 text-indigo-600 font-semibold">
        Loading dashboard...
      </div>
    );

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-indigo-700 text-white p-6">
        <h2 className="text-2xl font-semibold mb-8">Admin Panel</h2>
        <nav className="space-y-4">
          <a href="#products" className="block hover:text-gray-200">
            🛍 Products
          </a>
          <a href="#orders" className="block hover:text-gray-200">
            📦 Orders
          </a>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        <h1 className="text-3xl font-semibold text-gray-700 mb-6">
          Dashboard Overview
        </h1>

        {/* Products Section */}
        <section id="products" className="mb-10">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-gray-800">Products</h2>
            <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700">
              + Add Product
            </button>
          </div>

          <table className="w-full border-collapse bg-white shadow-md rounded-lg overflow-hidden">
            <thead className="bg-indigo-100">
              <tr>
                <th className="px-4 py-2 text-left text-gray-700">Name</th>
                <th className="px-4 py-2 text-left text-gray-700">Price</th>
                <th className="px-4 py-2 text-left text-gray-700">Stock</th>
                <th className="px-4 py-2 text-left text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p._id} className="border-t hover:bg-gray-50">
                  <td className="px-4 py-2">{p.name}</td>
                  <td className="px-4 py-2">${p.price}</td>
                  <td className="px-4 py-2">{p.countInStock}</td>
                  <td className="px-4 py-2 space-x-3">
                    <button className="text-blue-600 hover:underline">
                      Edit
                    </button>
                    <button className="text-red-600 hover:underline">
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* Orders Section */}
        <section id="orders">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Orders</h2>
          <table className="w-full border-collapse bg-white shadow-md rounded-lg overflow-hidden">
            <thead className="bg-indigo-100">
              <tr>
                <th className="px-4 py-2 text-left text-gray-700">Order ID</th>
                <th className="px-4 py-2 text-left text-gray-700">User</th>
                <th className="px-4 py-2 text-left text-gray-700">Total</th>
                <th className="px-4 py-2 text-left text-gray-700">Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o._id} className="border-t hover:bg-gray-50">
                  <td className="px-4 py-2">{o._id}</td>
                  <td className="px-4 py-2">{o.user?.name}</td>
                  <td className="px-4 py-2">${o.totalPrice}</td>
                  <td className="px-4 py-2">
                    <span
                      className={`px-3 py-1 text-sm rounded-full ${
                        o.isPaid
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {o.isPaid ? "Paid" : "Pending"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </main>
    </div>
  );
};

export default AdminDashboard;
