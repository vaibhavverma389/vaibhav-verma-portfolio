import React from 'react';
import { motion } from 'framer-motion';
import {
  PERSONAL_INFO,
  LEETCODE_SOLVED,
  PROJECTS_SHIPPED,
  RESUME_PATH,
  RESUME_NAME,
} from '../data/site';

const Footer = () => {
  return (
    <motion.footer
      className="footer"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <div className="container footer-container">
        <div className="footer-top">
          <div className="footer-brand">
            <span className="footer-title">{PERSONAL_INFO.name}</span>
            <span className="footer-tagline">
              Software Development Engineer &bull; Full Stack MERN &bull; {PROJECTS_SHIPPED} Projects Shipped &bull; {LEETCODE_SOLVED} LeetCode Solved
            </span>
          </div>

          <ul className="footer-links" aria-label="Footer navigation">
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#achievements">Achievements</a></li>
            <li><a href="#certifications">Certifications</a></li>
            <li><a href="#education">Education</a></li>
            <li><a href="#dsa">Problem Solving</a></li>
            <li><a href="#ai-tools">AI Tools</a></li>
            <li><a href="#contact">Contact</a></li>
            <li>
              <a
                href={RESUME_PATH}
                download={RESUME_NAME}
                target="_blank"
                rel="noopener noreferrer"
              >
                Resume (PDF)
              </a>
            </li>
          </ul>
        </div>

        <div className="footer-bottom">
          <div>
            &copy; {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.
          </div>

          <div className="footer-built-badge">
            <span>&lt;/&gt;</span>
            <span>Engineered with React 18, Vite, Framer Motion &amp; Dark Glassmorphism</span>
          </div>

          <div>
            <a href="#home" className="back-to-top" aria-label="Back to top of page">
              <span>Back to top</span>
              <i className="fa-solid fa-arrow-up" aria-hidden="true"></i>
            </a>
          </div>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
