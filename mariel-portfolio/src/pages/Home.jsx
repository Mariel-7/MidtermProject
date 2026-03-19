import React from 'react';
import marielPhoto from '../assets/estigoy.jpg';

function Home() {
  return (
    <div className="min-h-screen bg-pink-50 p-8">
      <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl p-10">
        <div>
          <h1 className="text-pink-500 text-5xl font-bold mb-4 text-center">About Me</h1>
          <p className="text-base text-gray-700 leading-relaxed mb-8 text-center max-w-2xl mx-auto">
            Hi! I'm Mariel, a third-year Information Technology student.
            I may not be very strong in coding yet, but I am continuously learning and improving step by step.
          </p>
          
          <div className="flex justify-center my-8">
            <img src={marielPhoto} alt="Mariel L. Estigoy" className="w-64 h-64 rounded-full object-cover border-4 border-pink-400 shadow-lg" />
          </div>

          <div className="mt-12 space-y-6">
            <div className="bg-pink-50 p-5 rounded-2xl border-2 border-pink-300">
              <h3 className="text-pink-600 text-xl font-bold mb-2">Biggest Achievement</h3>
              <p className="text-gray-700 leading-relaxed text-sm">One of my biggest achievements so far is reaching my third year in college as an IT student. It hasn't been easy, but I am proud that I kept going despite the challenges.</p>
            </div>
            
            <div className="bg-purple-50 p-5 rounded-2xl border-2 border-purple-300">
              <h3 className="text-purple-600 text-xl font-bold mb-2">Area of Interest</h3>
              <p className="text-gray-700 leading-relaxed text-sm">I am more interested in designing websites, especially creating simple and clean layouts that are easy to understand and use.</p>
            </div>

            <div className="bg-pink-50 p-5 rounded-2xl border-2 border-pink-300">
              <h3 className="text-pink-600 text-xl font-bold mb-2">Career Goal</h3>
              <p className="text-gray-700 leading-relaxed text-sm">My goal is to become better in programming and eventually create my own application that can help people in the community solve their everyday problems.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
