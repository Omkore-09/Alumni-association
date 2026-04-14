import React from "react";
import { NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside className="hidden md:block w-64 bg-white shadow-md p-6 slide-left h-screen sticky top-0">

      <h2 className="text-xl font-bold text-blue-900 mb-6">Dashboard</h2>

      <ul className="space-y-3">
        {[
          { to: "/", label: "Home" },
          { to: "/directory", label: "Alumni Directory" },
          { to: "/jobs", label: "Job Portal" },
          { to: "/events", label: "Events" },
          { to: "/donation", label: "Donation" },
        ].map((item) => (
          <li key={item.to}>
            <NavLink
              to={item.to}
              className={({ isActive }) =>
                `block px-4 py-2 rounded-lg text-lg font-medium transition ${
                  isActive
                    ? "bg-blue-700 text-white shadow"
                    : "text-gray-700 hover:bg-gray-100"
                }`
              }
            >
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </aside>
  );
}
