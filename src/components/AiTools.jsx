import React from 'react';
import { motion } from 'framer-motion';
import { AI_TOOLS_DATA } from '../data/site';

const AiTools = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
  };

  return (
    <section className="ai-section" id="ai-tools">
      <div className="container">
        <motion.div
          className="section-header-wrap"
          initial={{ opacity: 0, y: -25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-kicker">Modern Engineering Velocity</span>
          <h2 className="section-heading">{AI_TOOLS_DATA.headline}</h2>
          <p className="section-subtext">{AI_TOOLS_DATA.subheading}</p>
        </motion.div>

        <motion.div
          className="ai-section-card"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Engineering ethos banner */}
          <div className="ai-intro-grid">
            <div>
              <p className="ai-intro-text">{AI_TOOLS_DATA.description}</p>
            </div>
            <div className="ai-ethos-box">
              <i className="fa-solid fa-shield-halved" aria-hidden="true"></i>
              <div>
                <strong>Developer Governance Principle:</strong> AI tools assist and accelerate implementation, while architecture choices, cryptographic validation, security guardrails, database consistency, and algorithmic complexity remain strictly governed by disciplined human engineering.
              </div>
            </div>
          </div>

          {/* Practical Use Cases Grid */}
          <h3 className="ai-subheading">
            <i className="fa-solid fa-list-check" aria-hidden="true"></i> Practical Engineering Use Cases
          </h3>
          <div className="ai-capabilities-grid">
            {AI_TOOLS_DATA.useCases.map((uc, idx) => (
              <div key={idx} className="ai-cap-item">
                <span className="ai-cap-icon">&#10003;</span>
                <div>
                  <strong>{uc.title}:</strong> <span>{uc.desc}</span>
                </div>
              </div>
            ))}
          </div>

          {/* AI Tools Cards */}
          <h3 className="ai-subheading" style={{ marginTop: '30px' }}>
            <i className="fa-solid fa-toolbox" aria-hidden="true"></i> Integrated AI Toolset
          </h3>
          <motion.div
            className="ai-tools-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {AI_TOOLS_DATA.tools.map((t, idx) => (
              <motion.div key={idx} className="ai-tool-card" variants={itemVariants}>
                <div className="ai-tool-badge">
                  <i className={`fa-solid ${t.icon}`} aria-hidden="true"></i>
                  <span>{t.name}</span>
                </div>
                <span className="ai-tool-provider">{t.provider}</span>
                <span className="ai-tool-role">{t.role}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default AiTools;
