import React from 'react';

function Skills() {
  const programmingLanguages = [
    'HTML',
    'CSS',
    'JavaScript'
  ];

  const toolsFrameworks = [
    'React.js (Beginner)',
    'Tailwind CSS',
    'PHP (Basic)',
    'SQL (Basic)',
    'Git/GitHub',
    'MySQL'
  ];

  return (
    <div className="min-h-screen bg-purple-50 p-8">
      <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl p-10">
        <h1 className="text-purple-500 text-5xl font-bold text-center mb-10">Skills</h1>
        
        <div className="grid gap-8">
          <div className="bg-pink-50 p-6 rounded-2xl border-2 border-pink-300">
            <h2 className="text-pink-600 text-3xl font-bold mb-5 text-center">Programming Languages</h2>
            <div className="flex flex-wrap gap-3 justify-center">
              {programmingLanguages.map((lang, index) => (
                <div key={index} className="bg-white px-5 py-2.5 rounded-xl shadow-md hover:-translate-y-1 hover:shadow-lg transition-all border-2 border-pink-300">
                  <span className="text-pink-600 font-semibold text-sm">{lang}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-purple-50 p-6 rounded-2xl border-2 border-purple-300">
            <h2 className="text-purple-600 text-3xl font-bold mb-5 text-center">Tools & Technologies</h2>
            <div className="flex flex-wrap gap-3 justify-center">
              {toolsFrameworks.map((tool, index) => (
                <div key={index} className="bg-white px-5 py-2.5 rounded-xl shadow-md hover:-translate-y-1 hover:shadow-lg transition-all border-2 border-purple-300">
                  <span className="text-purple-600 font-semibold text-sm">{tool}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Skills;
