import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function AppLayout() {
  return (
    <div>
      <Navbar />

      <main className="p-8 max-w-7xl mx-auto fade-in">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}
