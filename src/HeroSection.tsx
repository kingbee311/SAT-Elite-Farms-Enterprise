import { useState, useEffect } from 'react';

export default function HeroSlider() {
  const images = [
    '/slides/slide1.jpg',
    '/slides/slide2.jpg',
    '/slides/slide3.jpg',
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-[50vh] overflow-hidden rounded-xl">
      {images.map((src, index) => (
        <img
          key={index}
          src={src}
          className={`absolute w-full h-full object-cover transition-opacity duration-700 ease-in-out ${
            index === current ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ))}
      <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
        <h1 className="text-white text-4xl md:text-6xl font-bold drop-shadow-lg text-center mt-50">
          Welcome to SAT Elite Farms
          <h1 className="text-xl">Quality Farm produce for Healthier Future</h1>
        </h1>
      </div>
    </div>
  );
}
