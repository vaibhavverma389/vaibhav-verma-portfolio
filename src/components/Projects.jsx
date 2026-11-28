import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FEATURED_PROJECTS, ADDITIONAL_PROJECTS } from '../data/site';

const Projects = () => {
  const [activeModalProject, setActiveModalProject] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  };

  const openModal = (project) => {
    setActiveModalProject(project);
    setActiveTab('overview');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setActiveModalProject(null);
    document.body.style.overflow = 'auto';
  };

  return (
    <section className="project-content" id="projects">
      <div className="container">
        {/* Main Section Header */}
        <motion.div
          className="section-header-wrap"
          initial={{ opacity: 0, y: -25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-kicker">Engineered For Production</span>
          <h2 className="section-heading">Featured Engineering Projects</h2>
          <p className="section-subtext">
            Production-grade full-stack applications showcasing concurrency control, distributed RESTful APIs, secure authentication, payment integration, and database indexing.
          </p>
        </motion.div>

        {/* Featured Projects Grid */}
        <motion.div
          className="featured-projects-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
        >
          {FEATURED_PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              className="featured-project-card"
              variants={itemVariants}
            >
              {/* Card Header & Badge */}
              <div className="project-card-top-bar">
                <div className="project-badge-group">
                  <span className="badge badge-featured">Featured Project #{idx + 1}</span>
                  {project.duration && (
                    <span className="project-duration-pill">
                      <i className="fa-regular fa-calendar-check" aria-hidden="true"></i> {project.duration}
                    </span>
                  )}
                </div>
                {project.performanceHighlight && (
                  <div className="project-perf-highlight">
                    <i className="fa-solid fa-gauge-high" aria-hidden="true"></i>
                    <span>{project.performanceHighlight}</span>
                  </div>
                )}
              </div>

              {/* Title & Tagline */}
              <h3 className="featured-project-name">{project.name}</h3>
              <p className="featured-project-tagline">{project.tagline}</p>

              {/* Tech Stack Chips */}
              <div className="project-tech-chips" aria-label="Technology Stack">
                {project.techStack.map((tech, tIdx) => (
                  <span key={tIdx} className="tech-chip">
                    {tech}
                  </span>
                ))}
              </div>

              {/* Description */}
              <p className="project-body-desc">{project.description}</p>

              {/* Key Features Highlights */}
              <div className="project-highlights-box">
                <h4 className="project-box-heading">
                  <i className="fa-solid fa-star" aria-hidden="true"></i> Core Technical Capabilities
                </h4>
                <ul className="project-bullet-list">
                  {project.keyFeatures.slice(0, 4).map((feature, fIdx) => (
                    <li key={fIdx}>
                      <i className="fa-solid fa-check" aria-hidden="true"></i>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Security & Concurrency summary */}
              {project.securityFeatures && (
                <div className="project-security-tag">
                  <i className="fa-solid fa-shield-halved" aria-hidden="true"></i>
                  <span><strong>Security Architecture:</strong> {project.securityFeatures[0]}</span>
                </div>
              )}

              {/* Action Buttons */}
              <div className="project-card-actions">
                <a
                  href={project.liveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-btn live"
                  aria-label={`View live demo of ${project.name}`}
                >
                  <i className="fa-solid fa-globe" aria-hidden="true"></i> Live Demo
                </a>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-btn github"
                  aria-label={`View source code of ${project.name} on GitHub`}
                >
                  <i className="fa-brands fa-github" aria-hidden="true"></i> GitHub
                </a>
                <button
                  type="button"
                  onClick={() => openModal(project)}
                  className="project-btn details"
                  aria-label={`View architecture and engineering details for ${project.name}`}
                >
                  <i className="fa-solid fa-layer-group" aria-hidden="true"></i> View Details &amp; Architecture
                </button>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* Additional Projects Section */}
        <div className="additional-projects-wrap" style={{ marginTop: '70px' }}>
          <motion.div
            className="section-header-wrap"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="section-kicker">Specialized Engineering</span>
            <h3 className="section-heading" style={{ fontSize: '1.85rem' }}>Additional Engineering Projects</h3>
            <p className="section-subtext">
              Targeted implementations covering analytics micro-dashboards, CRUD data workflows, and dynamic SVG utilities.
            </p>
          </motion.div>

          <motion.div
            className="additional-projects-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            {ADDITIONAL_PROJECTS.map((proj) => (
              <motion.article
                key={proj.id}
                className="additional-project-card"
                variants={itemVariants}
              >
                <div className="add-proj-icon" aria-hidden="true">
                  <i
                    className={`fa-solid ${
                      proj.id === 'link-shortener'
                        ? 'fa-link'
                        : proj.id === 'student-management'
                        ? 'fa-user-graduate'
                        : 'fa-chart-pie'
                    }`}
                  ></i>
                </div>
                <h4 className="add-proj-title">{proj.name}</h4>
                <div className="project-tech-chips">
                  {proj.techStack.map((tech, i) => (
                    <span key={i} className="tech-chip">
                      {tech}
                    </span>
                  ))}
                </div>
                <p className="add-proj-desc">{proj.description}</p>
                <ul className="add-proj-features">
                  {proj.keyFeatures.map((kf, kIdx) => (
                    <li key={kIdx}>
                      <i className="fa-solid fa-angle-right" aria-hidden="true"></i> {kf}
                    </li>
                  ))}
                </ul>
                <div className="project-links add-proj-links">
                  <a
                    href={proj.liveDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-btn live"
                  >
                    <i className="fa-solid fa-globe" aria-hidden="true"></i> Live Demo
                  </a>
                  <a
                    href={proj.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-btn github"
                  >
                    <i className="fa-brands fa-github" aria-hidden="true"></i> GitHub
                  </a>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Project Details & Architecture Modal */}
      <AnimatePresence>
        {activeModalProject && (
          <div
            className="project-modal-backdrop"
            onClick={closeModal}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
          >
            <motion.div
              className="project-modal-content"
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.94, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 30 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
            >
              {/* Modal Header */}
              <div className="modal-header">
                <div>
                  <span className="modal-badge">{activeModalProject.status}</span>
                  <h3 id="modal-project-title" className="modal-title">
                    {activeModalProject.name}
                  </h3>
                  <p className="modal-duration">
                    <i className="fa-regular fa-calendar-check" aria-hidden="true"></i> {activeModalProject.duration}
                  </p>
                </div>
                <button
                  type="button"
                  className="modal-close-btn"
                  onClick={closeModal}
                  aria-label="Close project details modal"
                >
                  <i className="fa-solid fa-xmark" aria-hidden="true"></i>
                </button>
              </div>

              {/* Modal Navigation Tabs */}
              <div className="modal-tabs">
                <button
                  type="button"
                  className={`modal-tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
                  onClick={() => setActiveTab('overview')}
                >
                  <i className="fa-solid fa-circle-info" aria-hidden="true"></i> Overview &amp; Features
                </button>
                <button
                  type="button"
                  className={`modal-tab-btn ${activeTab === 'architecture' ? 'active' : ''}`}
                  onClick={() => setActiveTab('architecture')}
                >
                  <i className="fa-solid fa-sitemap" aria-hidden="true"></i> System Architecture
                </button>
                <button
                  type="button"
                  className={`modal-tab-btn ${activeTab === 'engineering' ? 'active' : ''}`}
                  onClick={() => setActiveTab('engineering')}
                >
                  <i className="fa-solid fa-screwdriver-wrench" aria-hidden="true"></i> Challenges &amp; Security
                </button>
              </div>

              {/* Modal Body */}
              <div className="modal-body-scroll">
                {activeTab === 'overview' && (
                  <div className="modal-tab-pane">
                    <div className="modal-highlight-banner">
                      <i className="fa-solid fa-bolt" aria-hidden="true"></i>
                      <span><strong>Performance Achievement:</strong> {activeModalProject.performanceHighlight}</span>
                    </div>

                    <h4 className="modal-subheading">Technical Overview</h4>
                    <p className="modal-text">{activeModalProject.description}</p>

                    <h4 className="modal-subheading">Comprehensive Features</h4>
                    <ul className="modal-feature-list">
                      {activeModalProject.keyFeatures.map((kf, i) => (
                        <li key={i}>
                          <i className="fa-solid fa-circle-check" aria-hidden="true"></i>
                          <span>{kf}</span>
                        </li>
                      ))}
                    </ul>

                    <h4 className="modal-subheading">Production Technology Stack</h4>
                    <div className="project-tech-chips">
                      {activeModalProject.techStack.map((tech, i) => (
                        <span key={i} className="tech-chip">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'architecture' && (
                  <div className="modal-tab-pane">
                    <h4 className="modal-subheading">Architecture Diagram &amp; Flow</h4>
                    
                    {/* Visual Architecture Flowchart */}
                    <div className="modal-arch-diagram">
                      <div className="arch-flow-box arch-client">
                        <div className="arch-box-title">Client Layer</div>
                        <div className="arch-box-body">{activeModalProject.architecture.frontend}</div>
                      </div>

                      <div className="arch-flow-arrow">
                        <i className="fa-solid fa-arrow-down" aria-hidden="true"></i>
                        <span>HTTPS / REST JSON</span>
                      </div>

                      <div className="arch-flow-box arch-server">
                        <div className="arch-box-title">Backend API &amp; Security Middleware</div>
                        <div className="arch-box-body">{activeModalProject.architecture.backend}</div>
                      </div>

                      <div className="arch-flow-arrow">
                        <i className="fa-solid fa-arrows-split-up-and-left" aria-hidden="true"></i>
                        <span>Service Orchestration</span>
                      </div>

                      <div className="arch-flow-grid">
                        <div className="arch-flow-box arch-data">
                          <div className="arch-box-title">Database Tier</div>
                          <div className="arch-box-body">{activeModalProject.architecture.database || activeModalProject.architecture.storage}</div>
                        </div>

                        <div className="arch-flow-box arch-service">
                          <div className="arch-box-title">Integrated Services</div>
                          <div className="arch-box-body">
                            {activeModalProject.architecture.payment ||
                              activeModalProject.architecture.aiEngine ||
                              activeModalProject.architecture.observability}
                          </div>
                        </div>
                      </div>
                    </div>

                    <h4 className="modal-subheading" style={{ marginTop: '20px' }}>
                      Technical Implementation Deep Dive
                    </h4>
                    <p className="modal-text">{activeModalProject.technicalImplementation}</p>
                  </div>
                )}

                {activeTab === 'engineering' && (
                  <div className="modal-tab-pane">
                    <h4 className="modal-subheading">Engineering Challenges &amp; Solutions</h4>
                    <div className="modal-challenges-list">
                      {activeModalProject.engineeringChallenges.map((ec, i) => (
                        <div key={i} className="challenge-item">
                          <div className="challenge-num">#{i + 1}</div>
                          <div className="challenge-desc">{ec}</div>
                        </div>
                      ))}
                    </div>

                    <h4 className="modal-subheading" style={{ marginTop: '24px' }}>
                      Security &amp; Concurrency Guardrails
                    </h4>
                    <ul className="modal-security-list">
                      {activeModalProject.securityFeatures.map((sec, i) => (
                        <li key={i}>
                          <i className="fa-solid fa-shield-halved" aria-hidden="true"></i>
                          <span>{sec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Modal Footer */}
              <div className="modal-footer">
                <a
                  href={activeModalProject.liveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-btn live"
                >
                  <i className="fa-solid fa-globe" aria-hidden="true"></i> Open Live Demo
                </a>
                <a
                  href={activeModalProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-btn github"
                >
                  <i className="fa-brands fa-github" aria-hidden="true"></i> View Source Code
                </a>
                <button
                  type="button"
                  className="modal-action-close"
                  onClick={closeModal}
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
