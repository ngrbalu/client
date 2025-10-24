import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart, updateQuantity, clearCart } from "../features/cartSlice";
import { useNavigate } from "react-router-dom";

const CartPage = () => {
  const dispatch = useDispatch();
  const { items } = useSelector((state) => state.cart);
  const navigate = useNavigate();

  const total = items.reduce((acc, item) => acc + item.price * item.qty, 0);

  if (items.length === 0)
    return (
      <div className="flex flex-col items-center justify-center mt-20 text-gray-600">
        <h2 className="text-xl font-semibold mb-4">Your Cart is Empty</h2>
        <p>Browse products and add items to your cart.</p>
      </div>
    );

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-semibold mb-6 text-gray-700">Your Cart</h2>

      <div className="grid grid-cols-1 gap-4">
        {items.map((item) => (
          <div
            key={item._id}
            className="flex items-center justify-between border-b pb-3 mb-3"
          >
            <div className="flex items-center space-x-4">
              <img
                src={item.image || "https://via.placeholder.com/100"}
                alt={item.name}
                className="w-20 h-20 object-cover rounded"
              />
              <div>
                <h3 className="font-semibold text-gray-800">{item.name}</h3>
                <p className="text-sm text-gray-500">${item.price}</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <input
                type="number"
                value={item.qty}
                onChange={(e) =>
                  dispatch(updateQuantity({ id: item._id, qty: Number(e.target.value) }))
                }
                className="w-16 text-center border rounded-md"
                min="1"
              />
              <button
                onClick={() => dispatch(removeFromCart(item._id))}
                className="text-red-600 hover:text-red-800 font-medium"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-between items-center mt-6">
        <button
          onClick={() => dispatch(clearCart())}
          className="text-red-600 font-medium hover:text-red-800"
        >
          Clear Cart
        </button>
        <h3 className="text-xl font-semibold text-gray-700">
          Total: ${total.toFixed(2)}
        </h3>
      </div>

      <div className="mt-6 flex justify-end">
        <button
          onClick={() => navigate("/checkout")}
          className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700"
        >
          Checkout
        </button>
      </div>
    </div>
  );
};

export default CartPage;
