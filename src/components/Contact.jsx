import React from 'react';
import './Section.css';

const Contact = () => {
    return (
        <section id="contact" className="section-container contact-section">
            <h2 className="section-title">Get In Touch</h2>
            <p className="contact-text">
                I am currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </p>
            <a href="mailto:pawan@example.com" className="btn btn-primary contact-btn">Say Hello</a>
        </section>
    );
};

export default Contact;
