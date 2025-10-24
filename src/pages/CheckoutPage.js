import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { clearCart } from "../features/cartSlice";
import { loadStripe } from "@stripe/stripe-js";
import { Elements, CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import api from "../api/axios";

const stripePromise = loadStripe("pk_test_51PxxxxxYourPublicKeyxxxxx");

// Checkout form component (internal)
const CheckoutForm = () => {
  const stripe = useStripe();
  const elements = useElements();
  const { items } = useSelector((state) => state.cart);
  const { token } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const total = items.reduce((acc, i) => acc + i.price * i.qty, 0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      // 1️⃣ Create order first
      const orderRes = await api.post(
        "/orders",
        {
          orderItems: items,
          paymentMethod: "Stripe",
          totalPrice: total,
          shippingAddress: "123 Test Street",
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      // 2️⃣ Create payment intent
      const paymentRes = await api.post(
        "/payment/create",
        { orderId: orderRes.data._id },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const clientSecret = paymentRes.data.clientSecret;

      // 3️⃣ Confirm payment using Stripe mock mode
      const result = await stripe.confirmCardPayment(clientSecret, {
        payment_method: { card: elements.getElement(CardElement) },
      });

      if (result.error) {
        setMessage(result.error.message);
      } else if (result.paymentIntent.status === "succeeded") {
        // 4️⃣ Notify backend payment success
        await api.post(
          "/payment/success",
          { orderId: orderRes.data._id, paymentId: result.paymentIntent.id },
          { headers: { Authorization: `Bearer ${token}` } }
        );

        setMessage("✅ Payment successful! Your order has been placed.");
        dispatch(clearCart());
      }
    } catch (err) {
      setMessage(err.response?.data?.message || "Payment failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-lg mx-auto bg-white shadow-md rounded-lg p-6">
      <h2 className="text-xl font-semibold mb-4">Checkout</h2>
      <p className="text-gray-600 mb-3">Total amount: <strong>${total.toFixed(2)}</strong></p>

      <form onSubmit={handleSubmit}>
        <CardElement className="border p-3 rounded-md mb-4" />
        <button
          type="submit"
          disabled={!stripe || loading}
          className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition"
        >
          {loading ? "Processing..." : "Pay Now"}
        </button>
      </form>

      {message && <p className="text-sm text-center mt-3 text-gray-700">{message}</p>}
    </div>
  );
};

// Page Wrapper
const CheckoutPage = () => {
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50">
      <Elements stripe={stripePromise}>
        <CheckoutForm />
      </Elements>
    </div>
  );
};

export default CheckoutPage;
