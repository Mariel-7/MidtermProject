import React from 'react';

function Projects() {
  const projects = [
    {
      title: 'Portfolio Website',
      description: 'This is my personal portfolio website where I show my skills, background, and simple projects.',
      role: 'I worked on this project by myself. I designed the layout and created a responsive website that can be viewed on different screen sizes.',
      technologies: ['React.js', 'Tailwind CSS', 'Vite', 'Git/GitHub']
    }
  ];

  return (
    <div className="min-h-screen bg-pink-50 p-8">
      <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl p-10">
        <h1 className="text-pink-500 text-5xl font-bold text-center mb-10">My Projects</h1>
        
        <div className="grid gap-6">
          {projects.map((project, index) => (
            <div key={index} className="bg-pink-50 p-6 rounded-2xl border-2 border-pink-300 hover:-translate-y-2 hover:shadow-xl transition-all">
              <h2 className="text-pink-600 text-3xl font-bold mb-4">{project.title}</h2>
              
              <div className="space-y-3">
                <div>
                  <h3 className="text-pink-600 text-lg font-bold mb-1">Description</h3>
                  <p className="text-gray-700 leading-relaxed text-sm">{project.description}</p>
                </div>
                
                <div>
                  <h3 className="text-pink-600 text-lg font-bold mb-1">My Role</h3>
                  <p className="text-gray-700 leading-relaxed text-sm">{project.role}</p>
                </div>
                
                <div>
                  <h3 className="text-pink-600 text-lg font-bold mb-2">Technologies Used</h3>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, idx) => (
                      <span key={idx} className="bg-white text-pink-600 px-4 py-2 rounded-full text-xs font-semibold border-2 border-pink-300">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Projects;
