import { useState, useEffect } from 'react';

export function Slider() {
  const [activeSlide, setActiveSlide] = useState(0);

  const slides = [
    {
      title: 'Discover Amazing Products',
      subtitle: 'Curated subscription boxes delivered to your door',
      bgColor: 'bg-gradient-to-r from-purple-500 to-pink-500',
      image: 'https://images.unsplash.com/photo-1513885535751-59a686bb6ee5?w=800&h=400&fit=crop'
    },
    {
      title: 'Monthly Surprises',
      subtitle: 'Fresh and exciting items selected just for you',
      bgColor: 'bg-gradient-to-r from-blue-500 to-cyan-500',
      image: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?w=800&h=400&fit=crop'
    },
    {
      title: 'Join Our Community',
      subtitle: 'Thousands of happy subscribers worldwide',
      bgColor: 'bg-gradient-to-r from-green-500 to-teal-500',
      image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&h=400&fit=crop'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="carousel w-full h-96 md:h-screen rounded-lg overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={index}
          id={`slide${index}`}
          className={`carousel-item relative w-full h-full ${
            activeSlide === index ? 'block' : 'hidden'
          }`}
          style={{
            backgroundImage: `url('${slide.image}')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <div className="text-center text-white px-4">
              <h2 className="text-4xl md:text-6xl font-bold mb-4">{slide.title}</h2>
              <p className="text-xl md:text-2xl mb-8">{slide.subtitle}</p>
              <button className="btn btn-primary">Get Started</button>
            </div>
          </div>

          <div className="absolute flex justify-between transform -translate-y-1/2 left-5 right-5 top-1/2">
            <button
              onClick={() =>
                setActiveSlide(
                  activeSlide === 0 ? slides.length - 1 : activeSlide - 1
                )
              }
              className="btn btn-circle bg-white text-black hover:bg-gray-200"
            >
              ❮
            </button>
            <button
              onClick={() => setActiveSlide((activeSlide + 1) % slides.length)}
              className="btn btn-circle bg-white text-black hover:bg-gray-200"
            >
              ❯
            </button>
          </div>

          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveSlide(index)}
                className={`w-3 h-3 rounded-full ${
                  activeSlide === index ? 'bg-white' : 'bg-gray-400'
                }`}
              ></button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
