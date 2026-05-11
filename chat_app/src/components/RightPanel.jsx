import React, { useEffect, useState } from "react";

function RightPanel() {
  const feed = [
    "Captain America: Iron Man, you still owe me shawarma 😂",
    "Iron Man: New suit upgrade incoming ⚡",
    "Hulk: HULK IS FIGHTING AGAIN 💥😤",
    "Thor: I am not coming to this group chat anymore ⚡",
    "Spider-Man: Who leaked my memes?? 🕷️",
    "Thanos: Perfect balance is still loading…",
  ];

  const images = [
    "/images/avengers1.webp",
    "/images/avengers2.webp",
    "/images/avengers3.webp",
  ];

  const [index, setIndex] = useState(0);
  const [imgIndex, setImgIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % feed.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  
  useEffect(() => {
    const imgInterval = setInterval(() => {
      setImgIndex((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(imgInterval);
  }, []);

  return (
    <div className="h-screen flex flex-col bg-white/5 backdrop-blur-md border-l border-white/10 text-white">

   
      <div className="p-4 border-b border-white/10">
        <h1 className="text-2xl font-bold">Avengers Feed</h1>
        <p className="text-xs text-gray-400">
          Live updates from Avengers HQ ⚡
        </p>
      </div>

    
      <div className="p-4">
        <div className="bg-white/10 p-4 rounded-2xl border border-white/10 transition-all duration-500">
          <p className="text-lg">{feed[index]}</p>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-4">
        <img
          src={images[imgIndex]}
          alt="avengers"
          className="w-full h-full object-cover rounded-2xl border border-white/10 shadow-xl transition-all duration-700 opacity-90 hover:opacity-100"
        />
      </div>

    </div>
  );
}

export default RightPanel;