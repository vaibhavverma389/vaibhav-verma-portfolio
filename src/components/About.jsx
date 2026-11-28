import React from 'react';
import { motion } from 'framer-motion';
import {
  PERSONAL_INFO,
  LEETCODE_SOLVED,
  PROJECTS_SHIPPED,
} from '../data/site';

const About = () => {
  return (
    <section className="about-area" id="about">
      <div className="container">
        <motion.div
          className="section-header-wrap"
          initial={{ opacity: 0, y: -25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-kicker">Professional Summary</span>
          <h2 className="section-heading">Engineering Scalable, Reliable Software Systems</h2>
          <p className="section-subtext">
            B.Tech Computer Science student specializing in full-stack MERN engineering, backend architecture, and algorithmic problem-solving.
          </p>
        </motion.div>

        <div className="about-grid-layout">
          {/* Avatar Profile Card */}
          <motion.div
            className="about-avatar-card"
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <div className="about-avatar-wrapper">
              <img
                src="/files/photo.webp"
                alt="Vaibhav Verma - Software Development Engineer & Full Stack Developer"
                className="about-avatar-img"
                width="900"
                height="900"
                loading="lazy"
                decoding="async"
              />
            </div>
            <h3 className="about-avatar-name">{PERSONAL_INFO.name}</h3>
            <p className="about-avatar-title">Software Development Engineer | Full Stack</p>
            <div className="about-avatar-meta">
              <span className="badge badge-indigo">Full Stack MERN</span>
              <span className="badge badge-cyan">Backend Systems</span>
              <span className="badge badge-emerald">DSA Practitioner</span>
            </div>

            <div className="about-info-list">
              <div className="info-row">
                <span className="info-lbl"><i className="fa-solid fa-graduation-cap" aria-hidden="true"></i> Education:</span>
                <span className="info-val">{PERSONAL_INFO.degree}</span>
              </div>
              <div className="info-row">
                <span className="info-lbl"><i className="fa-solid fa-building-columns" aria-hidden="true"></i> University:</span>
                <span className="info-val">{PERSONAL_INFO.university}</span>
              </div>
              <div className="info-row">
                <span className="info-lbl"><i className="fa-solid fa-calendar" aria-hidden="true"></i> Graduation:</span>
                <span className="info-val">Expected {PERSONAL_INFO.graduationDate}</span>
              </div>
              <div className="info-row">
                <span className="info-lbl"><i className="fa-solid fa-location-dot" aria-hidden="true"></i> Location:</span>
                <span className="info-val">{PERSONAL_INFO.location}</span>
              </div>
              <div className="info-row">
                <span className="info-lbl"><i className="fa-solid fa-envelope" aria-hidden="true"></i> Email:</span>
                <span className="info-val">{PERSONAL_INFO.email}</span>
              </div>
              <div className="info-row">
                <span className="info-lbl"><i className="fa-solid fa-briefcase" aria-hidden="true"></i> Availability:</span>
                <span className="info-val text-available">Internships Now &bull; Full-Time Jun 2027</span>
              </div>
            </div>
          </motion.div>

          {/* Bio and Engineering Highlights */}
          <motion.div
            className="about-content-column"
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <p className="about-lead">
              I am a <strong>B.Tech Computer Science student at GLA University, Mathura</strong> (graduating in June 2027), focused on building and deploying scalable, production-ready full-stack applications with high-performance backends.
            </p>

            <p className="about-text">
              My engineering core centers on <strong>Full-Stack MERN development</strong> (MongoDB, Express.js, React.js, Node.js) and <strong>RESTful API architecture</strong>. I implement secure, stateless authentication using JSON Web Tokens (JWT) and Role-Based Access Control (RBAC), and integrate fraud-resistant payment gateways using <strong>Razorpay with server-side HMAC-SHA256 signature verification</strong>.
            </p>

            <p className="about-text">
              In database engineering, I design <strong>concurrency-safe MongoDB operations</strong> utilizing atomic update operators (<code>$push</code>, <code>$inc</code>, <code>$pull</code>) to prevent race conditions and eliminate double-booking in high-traffic scenarios. Through deliberate database indexing and query restructuring, I have achieved <strong>approximately 25% to 30% API performance improvements</strong> across my deployed systems.
            </p>

            <p className="about-text">
              I also engineer AI-powered software solutions by integrating the <strong>Google Gemini API</strong> with deterministic fallback heuristics written in Python, ensuring continuous uptime during upstream rate-limiting or network degradation. Supported by <strong>{LEETCODE_SOLVED} LeetCode problems solved</strong> in Data Structures and Algorithms, I apply rigorous time and space complexity trade-offs across every phase of software development and cloud deployment.
            </p>

            {/* Key Statistics Grid */}
            <div className="stats-grid">
              <div className="stat-card">
                <span className="stat-number">{LEETCODE_SOLVED}</span>
                <span className="stat-label">LeetCode Problems</span>
              </div>
              <div className="stat-card">
                <span className="stat-number">{PROJECTS_SHIPPED}</span>
                <span className="stat-label">Projects Shipped</span>
              </div>
              <div className="stat-card">
                <span className="stat-number">~25-30%</span>
                <span className="stat-label">API Latency Cut</span>
              </div>
              <div className="stat-card">
                <span className="stat-number">MERN</span>
                <span className="stat-label">Core Architecture</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
