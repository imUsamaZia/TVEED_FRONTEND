import { LoaderCircle } from "lucide-react";
import React from "react";

const MeetingBooked = ({ onContinue, loading }) => {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="bg-white rounded-2xl shadow-lg p-8 text-center flex-col flex items-center max-w-md">
        {/* Success Icon */}
        <div className="flex justify-center items-center mb-4">
          <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
            <svg
              className="w-6 h-6 text-green-500"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
              ></path>
            </svg>
          </div>
        </div>

        {/* Heading */}
        <h1 className="text-2xl font-bold text-gray-800 mb-4">
          Meeting Booked!
        </h1>

        {/* Description */}
        <p className="text-gray-600 mb-6">
          We&apos;re excited to meet you! Feel free to start exploring the
          platform to discover our channels, audience targeting & reporting
          capabilities.
        </p>

        {/* Continue Button */}
        <button
          onClick={onContinue}
          type="button"
          disabled={loading}
          className={`${
            loading
              ? "bg-blue-400 cursor-not-allowed"
              : "bg-blue-500 hover:bg-blue-600"
          } text-white text-lg font-medium px-6 py-3 rounded-lg transition duration-200 flex items-center justify-center gap-2`}
        >
          {loading ? (
            <>
              <LoaderCircle className="w-4 h-4 animate-spin" />
              Processing...
            </>
          ) : (
            "Continue"
          )}
        </button>
      </div>
    </div>
  );
};

export default MeetingBooked;
