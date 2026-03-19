import React from 'react';

function Reflection() {
  return (
    <div className="min-h-screen bg-purple-50 p-8">
      <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl p-10">
        <h1 className="text-purple-500 text-5xl font-bold text-center mb-10">Reflection</h1>
        
        <div className="space-y-10">
          <div>
            <h2 className="text-purple-600 text-3xl font-bold text-center mb-6">What I Learned</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-pink-50 p-5 rounded-2xl border-2 border-pink-300 hover:-translate-y-1 hover:shadow-lg transition-all">
                <h3 className="text-pink-600 text-xl font-bold mb-2">Basic React Routing</h3>
                <p className="text-gray-700 text-sm leading-relaxed">Learned how to navigate between pages using React Router for single-page application experiences.</p>
              </div>

              <div className="bg-purple-50 p-5 rounded-2xl border-2 border-purple-300 hover:-translate-y-1 hover:shadow-lg transition-all">
                <h3 className="text-purple-600 text-xl font-bold mb-2">Using Tailwind CSS with Vite</h3>
                <p className="text-gray-700 text-sm leading-relaxed">Learned how to integrate and use Tailwind CSS in a Vite project for fast and modern styling.</p>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-purple-600 text-3xl font-bold text-center mb-6">Concepts to Learn Further</h2>
            
            <div className="space-y-3">
              <div className="bg-pink-50 p-5 rounded-2xl border-2 border-pink-300 hover:-translate-y-1 hover:shadow-lg transition-all">
                <h3 className="text-pink-600 text-xl font-bold mb-2">Introduction to TypeScript with React</h3>
                <p className="text-gray-700 text-sm leading-relaxed">Want to integrate TypeScript for better type safety and developer experience in React projects.</p>
              </div>

              <div className="bg-purple-50 p-5 rounded-2xl border-2 border-purple-300 hover:-translate-y-1 hover:shadow-lg transition-all">
                <h3 className="text-purple-600 text-xl font-bold mb-2">Basic Testing and Debugging</h3>
                <p className="text-gray-700 text-sm leading-relaxed">Eager to learn basic testing and debugging techniques for writing more reliable code.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Reflection;
