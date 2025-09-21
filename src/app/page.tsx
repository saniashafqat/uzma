'use client';
import React from 'react';

const HomePage = () => {
  return (
    <div className="text-center py-10">
      <img src="/home.jpg" alt="Home Banner" className="w-full h-64 object-cover mb-6" />
      <h1 className="text-4xl font-bold">Welcome to Our Website</h1>
      <p className="text-gray-600 mt-4">A simple Next.js 15 website with Tailwind CSS.</p>
    </div>
  );
};

export default HomePage;
