import React from 'react';
import { motion } from 'framer-motion';
import { EDUCATION_DATA } from '../data/site';

const Education = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  };

  return (
    <section className="education-content" id="education">
      <div className="container">
        <motion.div
          className="section-header-wrap"
          initial={{ opacity: 0, y: -25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-kicker">Academic Background</span>
          <h2 className="section-heading">Education</h2>
          <p className="section-subtext">
            Formal technical education and engineering foundation spanning computer science, electrical systems, and sciences.
          </p>
        </motion.div>

        {/* 4 Separate Education Cards Grid */}
        <motion.div
          className="education-cards-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {EDUCATION_DATA.map((edu, idx) => (
            <motion.article
              key={edu.id}
              className="education-card"
              variants={itemVariants}
            >
              <div className="education-card-top">
                <div className="education-card-icon" aria-hidden="true">
                  <i
                    className={`fa-solid ${
                      idx === 0
                        ? 'fa-graduation-cap'
                        : idx === 1
                        ? 'fa-microchip'
                        : 'fa-book-open'
                    }`}
                  ></i>
                </div>
                <span className="education-status-badge">{edu.status}</span>
              </div>

              <h3 className="education-degree">{edu.degree}</h3>
              <h4 className="education-institution">
                <i className="fa-solid fa-building-columns" aria-hidden="true"></i> {edu.institution}
              </h4>
              <div className="education-duration">
                <i className="fa-regular fa-calendar-check" aria-hidden="true"></i> {edu.duration}
              </div>

              <ul className="education-highlights-list">
                {edu.highlights.map((item, hIdx) => (
                  <li key={hIdx}>
                    <i className="fa-solid fa-angle-right" aria-hidden="true"></i>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
