import React, { useState } from "react";

export default function Donation() {
  const previousWorks = [
    {
      title: "Student Scholarship Program",
      desc: "Supported 120+ economically challenged students through alumni-funded scholarships.",
      img: "/donation.jpg",
    },
    {
      title: "Library Modernization",
      desc: "New books, digital learning resources, and quiet study spaces funded by alumni donations.",
      img: "/donation.jpg",
    },
    {
      title: "Innovation & Startup Cell Support",
      desc: "Funds helped student teams build prototypes and file patents.",
      img: "/donation.jpg",
    },
    {
      title: "Campus Infrastructure Upgrade",
      desc: "New seminar halls, smart classrooms, and improved campus facilities.",
      img: "/donation.jpg",
    },
  ];

  const [amount, setAmount] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function handlePayment() {
    if (!amount || !name || !email) {
      alert("Please enter all required fields.");
      return;
    }

    alert(`Redirecting to Razorpay…\nAmount: ₹${amount}\nName: ${name}`);
    // Integrate real Razorpay here later
  }

  return (
    <div className="fade-in">

      {/* HERO SECTION */}
      <section className="bg-gradient-to-r from-[#e8f9fd] to-white rounded-xl shadow p-10 mt-6 flex flex-col md:flex-row items-center gap-10">

        <div className="flex-1">
          <h1 className="text-5xl font-bold text-blue-900 leading-tight">
            Support the <span className="text-blue-600">Next Generation</span>
            <br /> of KITCOEK Students
          </h1>

          <p className="text-gray-600 text-lg mt-4 max-w-xl">
            Your contribution helps fund scholarships, campus development,
            student activities, and innovation programs. Together, we build
            a better future.
          </p>

          <button className="mt-6 bg-blue-700 hover:bg-blue-800 text-white text-lg px-6 py-3 rounded-lg shadow">
            Donate Now
          </button>
        </div>

        <img
          src="/dnt.jpg"
          className="w-full md:w-1/2 rounded-lg shadow-xl"
        />
      </section>



      {/* WHERE WE USE YOUR DONATION */}
      <section className="mt-16">
        <h2 className="text-3xl font-bold text-blue-900 mb-4">Where Your Donation is Used</h2>
        <p className="text-gray-600 max-w-3xl">
          Every contribution is used transparently to support student development,
          infrastructure upgrades, and academic initiatives. Below are some areas
          where alumni donations have already made a strong impact.
        </p>

        <div className="grid md:grid-cols-2 gap-10 mt-10">
          {previousWorks.map((work, i) => (
            <div key={i} className="bg-white rounded-xl shadow p-6 card-hover">
              <img src={work.img} className="w-full h-52 object-cover rounded-xl" />
              <h3 className="text-xl font-semibold text-blue-900 mt-4">{work.title}</h3>
              <p className="text-gray-700 mt-2">{work.desc}</p>
            </div>
          ))}
        </div>
      </section>



      {/* CTA BLOCK */}
      <section className="mt-20 bg-blue-700 text-white p-10 rounded-xl text-center shadow">
        <h2 className="text-3xl font-bold">Every Rupee Makes an Impact</h2>
        <p className="mt-3 text-lg">
          Help students achieve their dreams. Be a part of their journey.
        </p>
        <button className="mt-5 bg-white text-blue-700 px-6 py-3 rounded-lg font-semibold">
          Donate Now
        </button>
      </section>




      {/* DONATION FORM (RAZORPAY STYLE) */}
      <section className="mt-16">
        <h2 className="text-3xl font-bold text-blue-900 mb-6">Make a Donation</h2>

        <div className="bg-white shadow rounded-xl p-8 max-w-2xl">

          <div className="grid md:grid-cols-2 gap-4">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your Name *"
              className="border px-4 py-3 rounded-lg"
            />

            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your Email *"
              className="border px-4 py-3 rounded-lg"
            />

            <input
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Amount (₹) *"
              className="border px-4 py-3 rounded-lg"
            />
          </div>

          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Message (Optional)"
            className="border px-4 py-3 rounded-lg w-full mt-4 h-28"
          />

          <button
            onClick={handlePayment}
            className="mt-6 bg-blue-700 hover:bg-blue-800 text-white w-full py-3 rounded-lg text-lg"
          >
            Donate Securely with Razorpay
          </button>

          <p className="text-gray-500 text-sm text-center mt-3">
            Your payment is 100% secure & encrypted.
          </p>

        </div>
      </section>

    </div>
  );
}
