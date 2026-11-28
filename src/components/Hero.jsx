import React from 'react';
import { motion } from 'framer-motion';
import {
  PERSONAL_INFO,
  SOCIAL_LINKS,
  RESUME_PATH,
  RESUME_NAME,
  HERO_HIGHLIGHTS,
  LEETCODE_COUNT,
  LEETCODE_SOLVED,
  PROJECTS_SHIPPED,
} from '../data/site';

const Hero = () => {
  return (
    <section className="FirstElement" id="home">
      <div className="container hero-container-layout">
        <motion.div
          className="profile-text"
          initial={{ opacity: 0, x: -35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          {/* Availability pill */}
          <div className="hero-status-pill">
            <span className="status-dot"></span>
            <span>Open to SDE Internships &bull; Full-Time from June 2027</span>
          </div>

          <p className="hero-greeting">Hello, I'm {PERSONAL_INFO.name}</p>
          
          <h1 className="hero-heading">
            {PERSONAL_INFO.roles[0]} &amp; <span className="text-gradient">Full Stack Developer</span>
          </h1>

          <h2 className="role-title">
            {PERSONAL_INFO.headline}
          </h2>

          <p className="hero-description">
            {PERSONAL_INFO.summary}
          </p>

          {/* Key Engineering Highlights Grid */}
          <div className="hero-highlights-wrap" aria-label="Key engineering highlights">
            {HERO_HIGHLIGHTS.map((item, idx) => (
              <div key={idx} className="hero-highlight-chip">
                <i className={`fa-solid ${item.icon}`} aria-hidden="true"></i>
                <span>{item.text}</span>
              </div>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="btn-group">
            <a href="#projects" className="contact-btn">
              <span>View Projects</span>
              <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
            </a>

            <a
              href={RESUME_PATH}
              className="resume-btn"
              download={RESUME_NAME}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Download Latest Resume (PDF)"
            >
              <i className="fa-solid fa-file-arrow-down" aria-hidden="true"></i>
              <span>Download Latest Resume</span>
            </a>

            <a href="#contact" className="contact-btn btn-secondary-contact">
              <span>Contact Me</span>
              <i className="fa-solid fa-envelope" aria-hidden="true"></i>
            </a>
          </div>

          {/* Social Links */}
          <div className="social">
            <a
              href={SOCIAL_LINKS.github}
              aria-label="GitHub Profile"
              target="_blank"
              rel="noopener noreferrer"
              title="GitHub Profile"
            >
              <i className="fa-brands fa-github" aria-hidden="true"></i>
              <span>GitHub</span>
            </a>
            <a
              href={SOCIAL_LINKS.linkedin}
              aria-label="LinkedIn Profile"
              target="_blank"
              rel="noopener noreferrer"
              title="LinkedIn Profile"
            >
              <i className="fa-brands fa-linkedin" aria-hidden="true"></i>
              <span>LinkedIn</span>
            </a>
            <a
              href={SOCIAL_LINKS.leetcode}
              aria-label={`LeetCode Profile (${LEETCODE_SOLVED} Solved)`}
              target="_blank"
              rel="noopener noreferrer"
              title={`LeetCode Profile (${LEETCODE_SOLVED} Solved)`}
            >
              <i className="fa-solid fa-code" aria-hidden="true"></i>
              <span>LeetCode ({LEETCODE_SOLVED})</span>
            </a>
            <a
              href={SOCIAL_LINKS.email}
              aria-label="Direct Email"
              title="Send Direct Email"
            >
              <i className="fa-solid fa-envelope" aria-hidden="true"></i>
              <span>Email</span>
            </a>
          </div>
        </motion.div>

        {/* Hero Visual Column */}
        <motion.div
          className="hero-visual-col"
          initial={{ opacity: 0, x: 35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          {/* Top Floating Badge */}
          <div className="floating-badge floating-badge-top">
            <div className="floating-badge-icon">&lt;&gt;</div>
            <div>
              <div className="floating-badge-label">Stack Specialization</div>
              <div className="floating-badge-val">MERN &bull; REST APIs &bull; Python</div>
            </div>
          </div>

          {/* Profile Photo Avatar Frame */}
          <div className="profile-photo-wrap">
            <img
              src="/files/photo.webp"
              alt="Vaibhav Verma - Software Development Engineer & Full Stack Developer"
              className="hero-avatar-img"
              width="900"
              height="900"
              fetchPriority="high"
              decoding="async"
            />
          </div>

          {/* Developer Code Window */}
          <div className="code-window">
            <div className="code-header">
              <div className="window-dots">
                <span className="window-dot dot-red"></span>
                <span className="window-dot dot-yellow"></span>
                <span className="window-dot dot-green"></span>
              </div>
              <div className="window-title">
                <i className="fa-solid fa-file-code" style={{ marginRight: '6px', opacity: 0.7 }}></i>
                <span>developer.json</span>
              </div>
              <div className="window-status">&bull; node v20 &bull; verified</div>
            </div>

            <div className="code-body">
              <span className="code-line"><span className="token-keyword">const</span> <span className="token-property">engineer</span> = &#123;</span>
              <span className="code-line">&nbsp;&nbsp;<span className="token-property">name</span>: <span className="token-string">"Vaibhav Verma"</span>,</span>
              <span className="code-line">&nbsp;&nbsp;<span className="token-property">role</span>: <span className="token-string">"Software Development Engineer"</span>,</span>
              <span className="code-line">&nbsp;&nbsp;<span className="token-property">education</span>: <span className="token-string">"B.Tech CSE (GLA Univ, 2027)"</span>,</span>
              <span className="code-line">&nbsp;&nbsp;<span className="token-property">coreStack</span>: [<span className="token-string">"MongoDB"</span>, <span className="token-string">"Express"</span>, <span className="token-string">"React"</span>, <span className="token-string">"Node"</span>, <span className="token-string">"Python"</span>],</span>
              <span className="code-line">&nbsp;&nbsp;<span className="token-property">optimizations</span>: <span className="token-string">"~25% to ~30% API Latency Reduction"</span>,</span>
              <span className="code-line">&nbsp;&nbsp;<span className="token-property">problemSolving</span>: &#123;</span>
              <span className="code-line">&nbsp;&nbsp;&nbsp;&nbsp;<span className="token-property">platform</span>: <span className="token-string">"LeetCode"</span>,</span>
              <span className="code-line">&nbsp;&nbsp;&nbsp;&nbsp;<span className="token-property">solved</span>: <span className="token-number">{LEETCODE_COUNT}</span>,</span>
              <span className="code-line">&nbsp;&nbsp;&nbsp;&nbsp;<span className="token-property">focus</span>: <span className="token-string">"DSA &amp; Concurrency Control"</span></span>
              <span className="code-line">&nbsp;&nbsp;&#125;,</span>
              <span className="code-line">&nbsp;&nbsp;<span className="token-property">security</span>: [<span className="token-string">"JWT"</span>, <span className="token-string">"RBAC"</span>, <span className="token-string">"HMAC-SHA256"</span>, <span className="token-string">"Bcrypt"</span>],</span>
              <span className="code-line">&nbsp;&nbsp;<span className="token-property">availability</span>: &#123;</span>
              <span className="code-line">&nbsp;&nbsp;&nbsp;&nbsp;<span className="token-property">internship</span>: <span className="token-string">"Immediate / Open"</span>,</span>
              <span className="code-line">&nbsp;&nbsp;&nbsp;&nbsp;<span className="token-property">fullTime</span>: <span className="token-string">"From June 2027"</span></span>
              <span className="code-line">&nbsp;&nbsp;&#125;</span>
              <span className="code-line">&#125;;</span>
            </div>
          </div>

          {/* Bottom Floating Badge */}
          <div className="floating-badge floating-badge-bottom">
            <div className="floating-badge-icon">⚡</div>
            <div>
              <div className="floating-badge-label">Algorithmic Competency</div>
              <div className="floating-badge-val">{LEETCODE_SOLVED} LeetCode Problems Solved</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
