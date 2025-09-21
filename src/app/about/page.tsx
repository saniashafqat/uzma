'use client';
import React from 'react';

const AboutPage = () => {
  return (
    <div className="text-center py-10">
      <img src="/about.jpg" alt="About Us" className="w-middle h-70 object-cover mb-6" />
      <h1 className="text-4xl font-bold">About the AI Engineer</h1>
      <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
        I am an AI Engineer with a passion for building intelligent systems that solve real-world problems. 
        My expertise includes natural language processing, machine learning, and full-stack web development. 
        This website is a demonstration of clean, efficient frontend built using Next.js 15 and Tailwind CSS.
      </p>
    </div>
  );
};

export default AboutPage;
