import React, { useEffect } from "react";

export default function SignInModal({ open, onClose }) {

  useEffect(() => {
    function handleEsc(e) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 fade-in"
      onClick={onClose}
    >
      <div
        className="bg-white w-full max-w-lg rounded-2xl shadow-xl p-8 relative slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 text-2xl hover:text-black"
        >
          ✕
        </button>

        <h2 className="text-3xl font-bold text-gray-900">Log in</h2>

        <p className="text-gray-600 mt-1 text-sm">
          New user?
          <span
            className="text-blue-700 font-semibold cursor-pointer ml-1"
            onClick={() => {
              onClose();
              window.dispatchEvent(new Event("open-register"));
            }}
          >
            Register Now
          </span>
        </p>

        <button className="w-full border rounded-lg py-3 mt-6 flex items-center justify-center font-medium hover:bg-gray-50">
          Continue with Google
        </button>

        <div className="flex justify-center gap-4 mt-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-12 w-12 rounded-full border bg-gray-100"></div>
          ))}
        </div>

        <div className="flex items-center my-6">
          <div className="flex-1 h-px bg-gray-300"></div>
          <span className="px-3 text-gray-500 text-sm">or</span>
          <div className="flex-1 h-px bg-gray-300"></div>
        </div>

        <label>Username or Email</label>
        <input className="w-full border px-4 py-3 rounded-lg mb-4 mt-1" />

        <label>Password</label>
        <input type="password" className="w-full border px-4 py-3 rounded-lg mt-1" />

        <div className="flex justify-between mt-3 text-sm">
          <label className="flex items-center gap-2">
            <input type="checkbox" />
            Remember Me
          </label>
          <span className="text-blue-700 cursor-pointer">Forgot password</span>
        </div>

        <button className="w-full bg-green-700 hover:bg-green-800 text-white py-3 rounded-lg text-lg mt-6">
          Sign In
        </button>

        <p className="text-center text-xs text-gray-500 mt-4">
          By signing in, you agree to our Privacy Policy & Cookie Policy.
        </p>
      </div>
    </div>
  );
}
