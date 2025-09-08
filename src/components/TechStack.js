import React from 'react';

const TechStack = () => {
  const technologies = [
    { name: 'React', icon: 'fab fa-react', color: '#61DAFB' },
    { name: 'Node.js', icon: 'fab fa-node-js', color: '#339933' },
    { name: 'MongoDB', icon: 'fas fa-database', color: '#47A248' },
    { name: 'Express', icon: 'fas fa-server', color: '#000000' },
    { name: 'Firebase', icon: 'fas fa-fire', color: '#FFCA28' }
  ];

  return (
    <section className="tech-stack">
      <div className="container">
        <h2 className="section-title">Our Technology Stack</h2>
        <div className="tech-cards">
          {technologies.map((tech, index) => (
            <div key={index} className="tech-card">
              <i className={tech.icon} style={{ color: tech.color, fontSize: '48px' }}></i>
              <h3>{tech.name}</h3>
            </div>
          ))}
        </div>
        
        <div className="tech-explanation">
          <h3>Why This Stack?</h3>
          <p>We chose this technology stack because it's:</p>
          <ul>
            <li>Fast to develop with</li>
            <li>Beginner-friendly for students learning web development</li>
            <li>Widely documented with extensive community support</li>
            <li>Scalable for future enhancements</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default TechStack;