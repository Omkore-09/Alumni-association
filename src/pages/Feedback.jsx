import React, { useState } from "react";

export default function Feedback() {
  const [rating, setRating] = useState(0);

  return (
    <div className="fade-in">
      <h1 className="text-4xl font-bold text-blue-900 mb-6">Feedback & Surveys</h1>

      <div className="bg-white shadow p-8 rounded-xl max-w-xl mx-auto">

        <h2 className="text-xl font-semibold mb-4">Rate Your Experience</h2>

        {/* Stars */}
        <div className="flex gap-2 text-3xl mb-6 cursor-pointer">
          {[1, 2, 3, 4, 5].map((s) => (
            <span
              key={s}
              className={rating >= s ? "text-yellow-400" : "text-gray-400"}
              onClick={() => setRating(s)}
            >
              ★
            </span>
          ))}
        </div>

        <textarea
          placeholder="Your feedback..."
          className="w-full border px-4 py-3 rounded-lg mb-4"
        ></textarea>

        <button className="w-full bg-blue-700 hover:bg-blue-800 text-white py-3 rounded-lg">
          Submit Feedback
        </button>
      </div>
    </div>
  );
}
