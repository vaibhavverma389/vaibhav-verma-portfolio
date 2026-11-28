import React from 'react';
import { motion } from 'framer-motion';
import { ACHIEVEMENTS } from '../data/site';

const Achievements = () => {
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
    <section className="achievements-section" id="achievements">
      <div className="container">
        <motion.div
          className="section-header-wrap"
          initial={{ opacity: 0, y: -25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-kicker">Track Record</span>
          <h2 className="section-heading">Engineering Achievements &amp; Activities</h2>
          <p className="section-subtext">
            Quantified engineering milestones, architectural achievements, optimization benchmarks, and technical activities.
          </p>
        </motion.div>

        <motion.div
          className="achievements-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
        >
          {ACHIEVEMENTS.map((item) => (
            <motion.div
              key={item.id}
              className="achievement-card"
              variants={itemVariants}
            >
              <div className="achievement-card-top">
                <div className="achievement-icon-wrap" aria-hidden="true">
                  <i className={`fa-solid ${item.icon}`}></i>
                </div>
                <div className="achievement-badge-wrap">
                  <span className="badge badge-achievement">{item.badge}</span>
                  <span className="achievement-metric">{item.metric}</span>
                </div>
              </div>

              <h3 className="achievement-title">{item.title}</h3>
              <p className="achievement-desc">{item.description}</p>

              {item.link && (
                <div className="achievement-link-wrap">
                  <a
                    href={item.link}
                    className="achievement-action-link"
                    target={item.link.startsWith('http') ? '_blank' : '_self'}
                    rel={item.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                  >
                    <span>{item.linkLabel}</span>
                    <i
                      className={`fa-solid ${
                        item.link.startsWith('http')
                          ? 'fa-arrow-up-right-from-square'
                          : 'fa-arrow-right'
                      }`}
                      aria-hidden="true"
                    ></i>
                  </a>
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Achievements;
