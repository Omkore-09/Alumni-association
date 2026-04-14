import React from "react";

export default function Dashboard() {
  return (
    <div className="fade-in">

      {/* Hero */}
      <section className="bg-white rounded-xl shadow p-10 mb-10">
        <h1 className="text-4xl font-bold text-blue-900">Alumni Dashboard</h1>
        <p className="text-gray-600 text-lg mt-3 max-w-2xl">
          Overview of alumni activities, events, job updates, and contributions.
        </p>
      </section>

      {/* Cards */}
      <div className="grid md:grid-cols-3 gap-8">
        
        <div className="bg-white shadow rounded-xl p-6 card-hover">
          <h2 className="text-xl font-semibold text-blue-900">Total Registered Alumni</h2>
          <p className="text-4xl font-bold mt-4">1240+</p>
        </div>

        <div className="bg-white shadow rounded-xl p-6 card-hover">
          <h2 className="text-xl font-semibold text-blue-900">Upcoming Events</h2>
          <p className="text-4xl font-bold mt-4">5</p>
        </div>

        <div className="bg-white shadow rounded-xl p-6 card-hover">
          <h2 className="text-xl font-semibold text-blue-900">Jobs Posted</h2>
          <p className="text-4xl font-bold mt-4">32</p>
        </div>

      </div>

      {/* News Section */}
      <section className="mt-10">
        <h2 className="text-3xl font-bold text-blue-900 mb-4">Latest Alumni News</h2>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white p-6 shadow rounded-xl card-hover">
            <img src="https://source.unsplash.com/900x400?tech" className="rounded-lg" />
            <h3 className="text-xl font-semibold mt-4">Alumni Develops AI Startup</h3>
            <p className="text-gray-600 mt-2">2020 alumnus launches innovative AI platform.</p>
          </div>

          <div className="bg-white p-6 shadow rounded-xl card-hover">
            <img src="https://source.unsplash.com/900x400?college" className="rounded-lg" />
            <h3 className="text-xl font-semibold mt-4">Annual Meet Successfully Conducted</h3>
            <p className="text-gray-600 mt-2">Over 500 alumni attended the event this year.</p>
          </div>
        </div>
      </section>

    </div>
  );
}
