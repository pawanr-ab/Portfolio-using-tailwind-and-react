import React from 'react';
import './Section.css';

const Skills = () => {
    const skills = [
        { category: "Programming & Frontend", items: ["Python", "C/C++", "HTML/CSS", "JavaScript", "React"] },
        { category: "Backend & Web", items: ["Flask", "Jinja2", "BeautifulSoup", "Selenium"] },
        { category: "Data Science & AI", items: ["Pandas", "NumPy", "Matplotlib", "Seaborn"] },
        { category: "Tools", items: ["Git", "GitHub", "VS Code", "Jupyter Notebook"] },
    ];

    return (
        <section id="skills" className="section-container">
            <h2 className="section-title">Technical Skills</h2>
            <div className="skills-grid">
                {skills.map((skillGroup, index) => (
                    <div key={index} className="skill-card">
                        <h3>{skillGroup.category}</h3>
                        <div className="skill-tags">
                            {skillGroup.items.map((skill, i) => (
                                <span key={i} className="skill-tag">{skill}</span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Skills;
