"use client";
import React, { useState } from "react";
import { loadStripe } from "@stripe/stripe-js";
import {
  Elements,
  useStripe,
  useElements,
  CardNumberElement,
  CardExpiryElement,
  CardCvcElement,
} from "@stripe/react-stripe-js";
import axios from "axios";
import Cookies from "js-cookie";
import { Loader2, CreditCard, CheckCircle2, AlertCircle, Lock, MapPin, X } from "lucide-react";

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLIC_KEY);

const ELEMENT_OPTIONS = {
  style: {
    base: {
      fontSize: "16px",
      color: "#1f2937",
      fontFamily: "Inter, sans-serif",
      "::placeholder": { color: "#9ca3af" },
    },
    invalid: {
      color: "#ef4444",
      iconColor: "#ef4444",
    },
  },
  hidePostalCode: true,
};

function CardForm({ user_id, onSuccess, onClose }) {
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });
  const [zipCode, setZipCode] = useState("");
  const token = Cookies.get("token");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;
    if (!zipCode) {
      setStatus({ type: "error", message: "Please enter your ZIP code." });
      return;
    }

    setLoading(true);
    setStatus({ type: "", message: "" });

    try {
      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/payments/create-setup-intent`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const { clientSecret, stripeCustomerId } = res.data?.data?.results || {};
      if (!clientSecret) throw new Error("Initialization failed");

      const cardNumberElement = elements.getElement(CardNumberElement);

      const { setupIntent, error } = await stripe.confirmCardSetup(clientSecret, {
        payment_method: {
          card: cardNumberElement,
          billing_details: {
            address: {
              postal_code: zipCode,
            }
          }
        },
      });

      if (error) throw new Error(error.message);

      await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/payments/save-payment-method`,
        {
          user_id,
          paymentMethodId: setupIntent.payment_method,
          stripeCustomerId: stripeCustomerId,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setStatus({ type: "success", message: "Success! Card saved to profile." });
      cardNumberElement.clear();
      elements.getElement(CardExpiryElement).clear();
      elements.getElement(CardCvcElement).clear();
      setZipCode("");
      
      // Call the onSuccess callback to continue the flow
      setTimeout(() => {
        onSuccess();
      }, 1500);
    } catch (err) {
      setStatus({
        type: "error",
        message: err.response?.data?.message || err.message || "Something went wrong."
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100 w-full">
      <div className="bg-gray-900 p-6 text-white flex justify-between items-start">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <CreditCard className="w-8 h-8 opacity-80" />
          </div>
          <h2 className="text-xl font-semibold text-white">Secure Payment</h2>
          <p className="text-xs text-gray-400">Add a credit or debit card</p>
        </div>
        <button
          onClick={onClose}
          className="text-white hover:opacity-70 transition-opacity"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-5">
        {/* Card Number */}
        <div className="space-y-1">
          <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Card Number</label>
          <div className="p-3 border-2 border-gray-100 rounded-xl bg-gray-50 focus-within:border-blue-500 focus-within:bg-white transition-all shadow-sm">
            <CardNumberElement options={ELEMENT_OPTIONS} />
          </div>
        </div>

        {/* Row for Expiry and CVC */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Expiry</label>
            <div className="p-3 border-2 border-gray-100 rounded-xl bg-gray-50 focus-within:border-blue-500 focus-within:bg-white transition-all shadow-sm">
              <CardExpiryElement options={ELEMENT_OPTIONS} />
            </div>
          </div>
          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">CVC</label>
            <div className="p-3 border-2 border-gray-100 rounded-xl bg-gray-50 focus-within:border-blue-500 focus-within:bg-white transition-all shadow-sm">
              <CardCvcElement options={ELEMENT_OPTIONS} />
            </div>
          </div>
        </div>

        {/* ZIP Code Field */}
        <div className="space-y-1">
          <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">ZIP / Postal Code</label>
          <div className="relative border-2 border-gray-100 rounded-xl bg-gray-50 focus-within:border-blue-500 focus-within:bg-white transition-all shadow-sm">
            <input
              type="text"
              placeholder="90210"
              value={zipCode}
              onChange={(e) => setZipCode(e.target.value)}
              className="w-full p-3 bg-transparent outline-none text-gray-800 placeholder-gray-400 text-[16px]"
            />
            <MapPin className="absolute right-3 top-3.5 w-4 h-4 text-gray-300" />
          </div>
        </div>

        {status.message && (
          <div className={`flex items-center gap-3 p-4 rounded-xl text-sm animate-in fade-in slide-in-from-top-1 ${
            status.type === "success" ? "bg-green-50 text-green-700 border border-green-100" : "bg-red-50 text-red-700 border border-red-100"
          }`}>
            {status.type === "success" ? <CheckCircle2 className="w-5 h-5 shrink-0" /> : <AlertCircle className="w-5 h-5 shrink-0" />}
            {status.message}
          </div>
        )}

        <div className="flex gap-3">
          <button
            disabled={loading || !stripe}
            className="flex-1 bg-bgBlue hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-100 transition-all active:scale-[0.98] disabled:opacity-50 flex justify-center items-center gap-2"
            type="submit"
          >
            {loading ? (
              <><Loader2 className="w-5 h-5 animate-spin" /> Processing...</>
            ) : (
              "Link Card Securely"
            )}
          </button>
          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className="px-6 py-4 border border-gray-300 text-gray-700 font-bold rounded-xl hover:bg-gray-50 transition-all disabled:opacity-50"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default function StripePaymentModal({ isOpen, onClose, user_id, onSuccess }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="w-full max-w-3xl max-h-[90vh] overflow-y-auto">
        <Elements stripe={stripePromise}>
          <CardForm user_id={user_id} onSuccess={onSuccess} onClose={onClose} />
        </Elements>
      </div>
    </div>
  );
}
