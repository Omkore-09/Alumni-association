import React from "react";

export default function AlumniCard({ alumni }) {
  return (
    <div className="bg-white shadow-md hover:shadow-lg transition-all rounded-xl p-5 flex gap-5 border border-gray-100">
      <img
        src="/alumni-placeholder.jpg"
        className="h-20 w-20 rounded-lg object-cover"
        alt=""
      />

      <div>
        <h3 className="font-semibold text-lg text-[#0A3763]">{alumni.name}</h3>
        <p className="text-sm text-gray-500">{alumni.batch} • {alumni.industry}</p>
        <p className="text-sm text-gray-600 mt-2">City: {alumni.city}</p>
      </div>
    </div>
  );
}
