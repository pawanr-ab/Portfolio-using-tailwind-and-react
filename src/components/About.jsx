import React, { useEffect, useRef } from 'react';
import './Section.css'; // Shared section styles

const About = () => {
  return (
    <section id="about" className="section-container">
      <h2 className="section-title">About Me</h2>
      <div className="about-content">
        <div className="about-text">
          <p>
            I am a Master of Computer Applications (MCA) student at Invertis University, passionate about building full-stack web applications and exploring the potential of AI. With a strong foundation in Python and React, I aim to create scalable and user-focused digital solutions.
          </p>
          
          <h3 className="subsection-title">Education</h3>
          <ul className="timeline">
            <li className="timeline-item">
              <span className="year">2024 - 2026</span>
              <div className="timeline-info">
                <h4>Master of Computer Application (MCA)</h4>
                <p>Invertis University | Score: 78.66%</p>
              </div>
            </li>
            <li className="timeline-item " >
              <span className="year">2021 - 2024</span>
              <div className="timeline-info">
                <h4>Bachelor of Computer Application (BCA)</h4>
                <p>Bareilly College, Bareilly | Score: 69.66%</p>
              </div>
            </li>
          </ul>

          <h3 className="subsection-title">Certifications & Awards</h3>
           <ul className="cert-list">
                <li><strong>Research Paper Published:</strong> &quot;Emotionally Intelligent Human-Computer Interaction...&quot; (DOI: 10.71143/h83m9285)</li>
                <li><strong>Python 101 for Data Science</strong> - IBM Cognitive Class (Feb 2025)</li>
                <li><strong>Certified Python Full Stack Developer</strong> - Eduskills & Invertis University (2025)</li>
                <li><strong>1nd Runner-up</strong>: &quot;Tejas Radiate Brilliance&quot; Presentation Showdown.</li>
           </ul>
        </div>
      </div>
    </section>
  );
};

export default About;
