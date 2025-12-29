import React from 'react';
import './Section.css';

const Projects = () => {
  const projects = [
    {
      title: "Price Comparison Web App",
      tech: "Python Flask, React, GenAI",
      desc: "A modular web application comparing prices across Amazon and Flipkart using Gemini 2.0 and Flash.",
      link: "#"
    },
    {
      title: "AI Assistant (Upcoming)",
      tech: "GenAI, Voice Command, Cache",
      desc: "Context-aware AI assistant that remembers chat history and executes voice commands without redundant API calls.",
      link: "#"
    },
    {
      title: "Portfolio Website",
      tech: "React, CSS",
      desc: "Responsive personal portfolio to showcase projects and skills, featuring typing effects and premium UI.",
      link: "https://github.com/pawanr-ab/portfolio-site"
    },
    {
      title: "Weather App",
      tech: "Python Flask",
      desc: "A weather forecasting application built with Python Flask.",
      link: "#"
    }
  ];

  return (
    <section id="work" className="section-container">
      <h2 className="section-title">Projects</h2>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <div key={index} className="project-card">
            <h3 className="project-title">{project.title}</h3>
            <p className="project-tech">{project.tech}</p>
            <p className="project-desc">{project.desc}</p>
            {project.link !== "#" && (
                <a href={project.link} target="_blank" rel="noopener noreferrer" className="project-link">View Project</a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
