import { useState, useEffect } from 'react';

export default function ProjectSlide() {
  const images = [
    '/training/training1.jpg',
    '/training/training2.jpg',
    '/training/training3.jpg',
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative mx-3 h-[60vh] overflow-hidden rounded-xl">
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
        <h1 className="text-white text-6xl md:text-6xl font-bold drop-shadow-lg text-center mt-80">
          Our Training
          <h1 className="text-xl mt-2">For Women and Youth in Agriculture</h1>
        </h1>
      </div>
    </div>
  );
}
