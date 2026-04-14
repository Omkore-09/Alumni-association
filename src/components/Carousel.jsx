import React, { useState, useEffect } from "react";

const slides = [
  {
    title: "40+ Years of Academic Excellence",
    text: "KITCOEK has been shaping engineers and innovators since 1983.",
    img: "https://source.unsplash.com/1600x600?university,campus"
  },
  {
    title: "12,000+ Alumni Worldwide",
    text: "A strong and diverse alumni network across various industries.",
    img: "https://source.unsplash.com/1600x600?technology,students"
  },
  {
    title: "Top Recruiters Visit KIT Every Year",
    text: "Companies like TCS, Infosys, Bosch, Tata Motors and more hire from KIT.",
    img: "https://source.unsplash.com/1600x600?corporate,office"
  }
];

export default function Carousel() {
  const [current, setCurrent] = useState(0);

  // Auto-slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  return (
    <div className="relative w-full h-[350px] md:h-[450px] overflow-hidden rounded-xl shadow-lg mb-16 fade-in">

      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-all duration-700 ease-in-out ${
            index === current ? "opacity-100" : "opacity-0"
          }`}
        >
          <img
            src={slide.img}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50 flex flex-col justify-center items-center text-center px-6">
            <h2 className="text-white text-3xl md:text-4xl font-bold">
              {slide.title}
            </h2>
            <p className="text-white text-lg md:text-xl mt-4 max-w-2xl">
              {slide.text}
            </p>
          </div>
        </div>
      ))}

      {/* Left Arrow */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-white bg-black/40 hover:bg-black/60 p-3 rounded-full"
      >
        ❮
      </button>

      {/* Right Arrow */}
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 text-white bg-black/40 hover:bg-black/60 p-3 rounded-full"
      >
        ❯
      </button>
    </div>
  );
}
