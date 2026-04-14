import React from "react";

export default function Map() {
  return (
    <div className="fade-in">
      <h1 className="text-4xl font-bold text-blue-900 mb-6">Alumni Map</h1>

      <div className="bg-white shadow rounded-xl p-6">
        <img
          src="https://source.unsplash.com/1200x600?map"
          alt="Map"
          className="w-full rounded-xl"
        />

        <button className="mt-6 bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded-lg shadow">
          Enable Real Map Integration
        </button>
      </div>
    </div>
  );
}
