import React, { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import SignInModal from "./SignInModal";
import RegisterModal from "./RegisterModal";

export default function Navbar() {
  const [openLogin, setOpenLogin] = useState(false);
  const [openRegister, setOpenRegister] = useState(false);

  // Open register from login modal
  useEffect(() => {
    function openReg() {
      setOpenRegister(true);
    }
    window.addEventListener("open-register", openReg);
    return () => window.removeEventListener("open-register", openReg);
  }, []);

  // Open login from register modal
  useEffect(() => {
    function openLog() {
      setOpenLogin(true);
    }
    window.addEventListener("open-login", openLog);
    return () => window.removeEventListener("open-login", openLog);
  }, []);

  return (
    <>
      <header className="w-full bg-white shadow-md sticky top-0 z-50 fade-in">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <img src="/kitlogo.png" className="h-12" />
          </Link>

          {/* Navlinks */}
          <nav className="hidden md:flex gap-6">
            {[
              { to: "/", label: "Home" },
              { to: "/directory", label: "Directory" },
              { to: "/jobs", label: "Jobs" },
              { to: "/events", label: "Events" },
              { to: "/donation", label: "Donate" },
              // { to: "/dashboard", label: "Dashboard" },
            ].map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  `text-lg font-medium px-2 py-1 rounded ${
                    isActive
                      ? "bg-blue-700 text-white"
                      : "text-gray-700 hover:bg-gray-100 hover:text-blue-800"
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>

          <button
            onClick={() => setOpenLogin(true)}
            className="hidden md:block bg-blue-700 hover:bg-blue-800 text-white px-5 py-2 rounded-lg text-lg shadow"
          >
            Sign In
          </button>
        </div>
      </header>

      <SignInModal open={openLogin} onClose={() => setOpenLogin(false)} />
      <RegisterModal open={openRegister} onClose={() => setOpenRegister(false)} />
    </>
  );
}
