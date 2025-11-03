"use client";

import { useState } from "react";

export default function Gallery() {
  const [mainImage, setMainImage] = useState("/1.png");
  const [thumbnails, setThumbnails] = useState(["/2.png", "/3.png", "/4.png"]);

  const handleClick = (i) => {
    // عکس انتخاب‌شده
    const clickedImage = thumbnails[i];

    // عوض کردن عکس اصلی با عکس کلیک‌شده
    const newThumbnails = [...thumbnails];
    newThumbnails[i] = mainImage;

    setMainImage(clickedImage);
    setThumbnails(newThumbnails);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-6">
      {/* عکس اصلی بالا */}
      <div className="w-full max-w-lg mb-6">
        <img
          src={mainImage}
          alt="Main"
          className="w-full h-80 object-cover rounded-2xl shadow-xl transition-all duration-500 ease-in-out"
        />
      </div>

      {/* سه تا عکس پایین */}
      <div className="flex gap-4">
        {thumbnails.map((img, index) => (
          <img
            key={index}
            src={img}
            alt={`Thumbnail ${index + 1}`}
            onClick={() => handleClick(index)}
            className="w-28 h-28 object-cover rounded-xl cursor-pointer border-2 border-transparent hover:border-blue-400 hover:scale-105 transition-all duration-300"
          />
        ))}
      </div>
    </div>
  );
}
