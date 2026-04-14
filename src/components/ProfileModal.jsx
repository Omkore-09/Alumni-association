import React, { useEffect } from "react";

export default function ProfileModal({ open, onClose, alumni }) {
  useEffect(() => {
    function onKey(e) { if (e.key === "Escape") onClose(); }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  if (!open || !alumni) return null;

  return (
    <div
      className="fixed inset-0 bg-black/60 flex items-center justify-center z-50"
      onClick={onClose}
    >
      <div
        className="bg-white w-full max-w-2xl rounded-2xl shadow-xl p-6 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 text-2xl hover:text-black"
        >
          ✕
        </button>

        <div className="flex flex-col md:flex-row gap-6">
          <img
            src={alumni.img}
            alt={alumni.name}
            className="w-40 h-40 object-cover rounded-xl shadow"
          />

          <div className="flex-1">
            <h2 className="text-2xl font-bold text-blue-900">{alumni.name}</h2>
            <p className="text-gray-600 mt-1">{alumni.company} • Batch {alumni.batch}</p>
            <p className="text-gray-600 mt-1">City: {alumni.city}</p>
            <p className="text-gray-600 mt-1">Email: <span className="font-medium">{alumni.email}</span></p>

            <div className="mt-4 text-gray-700">
              <h4 className="font-semibold">Bio</h4>
              <p className="mt-2">{alumni.bio || "No extended bio available."}</p>
            </div>

            <div className="mt-6 flex gap-3">
              <a href={`mailto:${alumni.email}`} className="bg-blue-700 text-white px-4 py-2 rounded-lg">Email</a>
              <button className="bg-gray-100 px-4 py-2 rounded-lg">Connect</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
