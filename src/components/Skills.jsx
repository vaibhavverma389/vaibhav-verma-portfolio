import React from 'react';
import { motion } from 'framer-motion';
import { SKILL_CATEGORIES } from '../data/site';

const Skills = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  };

  return (
    <section className="skills-area" id="skills">
      <div className="container">
        <motion.div
          className="section-header-wrap"
          initial={{ opacity: 0, y: -25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-kicker">Technical Competency</span>
          <h2 className="section-heading">Technical Skills &amp; Stack</h2>
          <p className="section-subtext">
            Comprehensive skill matrix organized across programming, backend architecture, security, database engineering, and computer science foundations.
          </p>
        </motion.div>

        <motion.div
          className="skills-wrapper"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {SKILL_CATEGORIES.map((category) => (
            <motion.div
              key={category.id}
              className="skills-card"
              variants={itemVariants}
            >
              <div className="skills-card-header">
                <div className="skills-card-icon" aria-hidden="true">
                  <i className={`fa-solid ${category.icon}`}></i>
                </div>
                <div>
                  <h3 className="skills-card-title">{category.title}</h3>
                  <p className="skills-card-desc">{category.description}</p>
                </div>
              </div>

              <div className="skills-grid">
                {category.skills.map((skill, sIdx) => (
                  <span key={sIdx} className="skill-pill">
                    {skill.name}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
