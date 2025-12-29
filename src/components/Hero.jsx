import React, { useEffect, useState } from 'react';
import './Hero.css';
import heroImage from '../assets/processed_image.png';

const Hero = () => {
    const [text, setText] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);
    const [loopNum, setLoopNum] = useState(0);
    const [typingSpeed, setTypingSpeed] = useState(150);

    const toRotate = [ "Frontend developer using React", "Backend developer using Python Flask" ];

    useEffect(() => {
        const handleTyping = () => {
            const i = loopNum % toRotate.length;
            const fullText = toRotate[i];

            setText(isDeleting 
                ? fullText.substring(0, text.length - 1) 
                : fullText.substring(0, text.length + 1)
            );

            setTypingSpeed(isDeleting ? 30 : 150);

            if (!isDeleting && text === fullText) {
                setTimeout(() => setIsDeleting(true), 2000); // Pause at end
            } else if (isDeleting && text === '') {
                setIsDeleting(false);
                setLoopNum(loopNum + 1);
                setTypingSpeed(500); // Pause before starting new word
            }
        };

        const timer = setTimeout(handleTyping, typingSpeed);

        return () => clearTimeout(timer);
    }, [text, isDeleting, loopNum, typingSpeed, toRotate]);

    // Mouse parallax effect (optional, kept simple for now)
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    useEffect(() => {
        const handleMouseMove = (e) => setMousePosition({ x: e.clientX, y: e.clientY });
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <section id="home" className="hero-section">
            <div className="hero-content">
                <span className="hero-greeting">Hi, my name is</span>
                <h1 className="hero-name">Pawan.</h1>
                <h2 className="hero-subtitle">
                    I am a <span style={{ color: '#ccd6f6' }}>{text}</span>
                    <span className="cursor">|</span>
                </h2>
                <p className="hero-description">
                    Full-stack developer working with React and Flask to build accessible, scalable, and user-focused web applications.
                </p>
                <div className="hero-cta">
                    <a href="#work" className="btn btn-primary">Check out my work!</a>
                    <a href="#contact" className="btn btn-secondary">Contact Me</a>
                </div>
            </div>

            <div className="hero-visual">
                <div className="image-container">
                     <div className="image-wrapper">
                        <img src={heroImage} alt="Profile" className="hero-img" />
                     </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
