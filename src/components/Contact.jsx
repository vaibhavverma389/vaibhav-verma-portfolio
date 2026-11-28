import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import emailjs from '@emailjs/browser';
import {
  PERSONAL_INFO,
  SOCIAL_LINKS,
  RESUME_PATH,
  RESUME_NAME,
  LEETCODE_SOLVED,
} from '../data/site';

const Contact = () => {
  const form = useRef();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    honeypot: '', // Spam protection trap
  });
  const [errors, setErrors] = useState({});
  const [msg, setMsg] = useState({ text: '', type: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [lastSubmitTime, setLastSubmitTime] = useState(0);
  const [showResumeModal, setShowResumeModal] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      newErrors.name = 'Please enter a valid name (at least 2 characters).';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      newErrors.message = 'Please enter a message of at least 10 characters.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const sendEmail = (e) => {
    e.preventDefault();

    // Honeypot spam check: if filled, quietly drop without alerting bot
    if (formData.honeypot) {
      setMsg({ text: 'Message delivered successfully.', type: 'success' });
      return;
    }

    // Rate limiting: 30 seconds cooldown between submissions
    const now = Date.now();
    if (now - lastSubmitTime < 30000) {
      const waitSec = Math.ceil((30000 - (now - lastSubmitTime)) / 1000);
      setMsg({
        text: `Rate limit active. Please wait ${waitSec}s before sending another message.`,
        type: 'error',
      });
      return;
    }

    if (!validate()) {
      setMsg({ text: 'Please resolve form validation errors above.', type: 'error' });
      return;
    }

    setIsSubmitting(true);
    setMsg({ text: 'Transmitting message securely... ⏳', type: 'info' });

    // Send via EmailJS service
    emailjs
      .sendForm('service_nlb44xl', 'template_abypae6', form.current, 'pw5NJqkOetfOeDEQS')
      .then(
        () => {
          setMsg({ text: 'Message sent successfully! Vaibhav will respond promptly. ✅', type: 'success' });
          setFormData({ name: '', email: '', subject: '', message: '', honeypot: '' });
          setLastSubmitTime(Date.now());
          setIsSubmitting(false);
          setTimeout(() => setMsg({ text: '', type: '' }), 6000);
        },
        (error) => {
          console.error('EmailJS transmission error:', error);
          setMsg({
            text: 'Unable to deliver message right now. Please reach out directly at vaibhav.verma.sde@gmail.com.',
            type: 'error',
          });
          setIsSubmitting(false);
        }
      );
  };

  return (
    <section className="contact-content" id="contact">
      <div className="container">
        <motion.div
          className="section-header-wrap"
          initial={{ opacity: 0, y: -25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-kicker">Get In Touch</span>
          <h2 className="section-heading">Contact &amp; SDE Inquiries</h2>
          <p className="section-subtext">
            Available for Software Development Engineer internships and full-time software engineering roles starting June 2027.
          </p>
        </motion.div>

        <div className="contact-grid-wrap">
          {/* Left Column: Direct Contact Info Cards */}
          <motion.div
            className="contact-info-cards"
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <a href={`mailto:${PERSONAL_INFO.email}`} className="contact-info-card">
              <div className="contact-card-icon" aria-hidden="true">
                <i className="fa-solid fa-envelope"></i>
              </div>
              <div className="contact-card-text">
                <span className="contact-card-label">Direct Email</span>
                <span className="contact-card-value">{PERSONAL_INFO.email}</span>
              </div>
            </a>

            <a
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-info-card"
            >
              <div className="contact-card-icon" aria-hidden="true">
                <i className="fa-brands fa-linkedin"></i>
              </div>
              <div className="contact-card-text">
                <span className="contact-card-label">LinkedIn</span>
                <span className="contact-card-value">linkedin.com/in/vaibhavverma389</span>
              </div>
            </a>

            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-info-card"
            >
              <div className="contact-card-icon" aria-hidden="true">
                <i className="fa-brands fa-github"></i>
              </div>
              <div className="contact-card-text">
                <span className="contact-card-label">GitHub</span>
                <span className="contact-card-value">github.com/vaibhavverma389</span>
              </div>
            </a>

            <a
              href={SOCIAL_LINKS.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-info-card"
            >
              <div className="contact-card-icon" aria-hidden="true">
                <i className="fa-solid fa-code"></i>
              </div>
              <div className="contact-card-text">
                <span className="contact-card-label">LeetCode</span>
                <span className="contact-card-value">leetcode.com/vaibhavverma389 ({LEETCODE_SOLVED})</span>
              </div>
            </a>

            <div className="contact-info-card contact-info-card-static">
              <div className="contact-card-icon" aria-hidden="true">
                <i className="fa-solid fa-location-dot"></i>
              </div>
              <div className="contact-card-text">
                <span className="contact-card-label">Location</span>
                <span className="contact-card-value">{PERSONAL_INFO.location}</span>
              </div>
            </div>

            <div className="contact-info-card contact-info-card-static">
              <div className="contact-card-icon" aria-hidden="true">
                <i className="fa-solid fa-phone"></i>
              </div>
              <div className="contact-card-text">
                <span className="contact-card-label">Phone (Direct)</span>
                <span className="contact-card-value">{PERSONAL_INFO.phone}</span>
              </div>
            </div>

            {/* Resume actions card */}
            <div className="contact-resume-card">
              <div className="resume-card-title">
                <i className="fa-solid fa-file-pdf" aria-hidden="true"></i>
                <span>Official SDE Resume</span>
              </div>
              <p className="resume-card-desc">
                Latest resume updated with GLA University B.Tech, 6 production projects, and 8 Cognizant certifications.
              </p>
              <div className="resume-card-actions">
                <a
                  href={RESUME_PATH}
                  download={RESUME_NAME}
                  className="project-btn live"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="fa-solid fa-download" aria-hidden="true"></i> Download PDF
                </a>
                <button
                  type="button"
                  className="project-btn details"
                  onClick={() => setShowResumeModal(true)}
                >
                  <i className="fa-solid fa-eye" aria-hidden="true"></i> Preview Resume
                </button>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Functional Form */}
          <motion.div
            className="contact-form-card"
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <form ref={form} onSubmit={sendEmail} id="contact-form" noValidate>
              {/* Spam protection honeypot */}
              <div style={{ display: 'none' }} aria-hidden="true">
                <label htmlFor="user-honeypot">Leave blank</label>
                <input
                  type="text"
                  id="user-honeypot"
                  name="honeypot"
                  value={formData.honeypot}
                  onChange={handleChange}
                  tabIndex="-1"
                  autoComplete="off"
                />
              </div>

              <div className="form-group-field">
                <label htmlFor="user-name">
                  Full Name <span>*</span>
                </label>
                <input
                  type="text"
                  id="user-name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Recruiters / Engineering Leads"
                  className={errors.name ? 'input-error' : ''}
                  required
                />
                {errors.name && <span className="field-error-msg">{errors.name}</span>}
              </div>

              <div className="form-group-field">
                <label htmlFor="user-email">
                  Work Email <span>*</span>
                </label>
                <input
                  type="email"
                  id="user-email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="e.g. engineering@company.com"
                  className={errors.email ? 'input-error' : ''}
                  required
                />
                {errors.email && <span className="field-error-msg">{errors.email}</span>}
              </div>

              <div className="form-group-field">
                <label htmlFor="user-subject">Subject</label>
                <input
                  type="text"
                  id="user-subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="e.g. SDE Opportunity / Technical Interview"
                />
              </div>

              <div className="form-group-field">
                <label htmlFor="user-message">
                  Message <span>*</span>
                </label>
                <textarea
                  id="user-message"
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Hi Vaibhav, we are impressed by your full-stack projects and algorithmic track record. We would like to connect regarding..."
                  className={errors.message ? 'input-error' : ''}
                  required
                ></textarea>
                {errors.message && <span className="field-error-msg">{errors.message}</span>}
              </div>

              <button
                type="submit"
                className="contact-btn submit-btn"
                disabled={isSubmitting}
                style={{
                  opacity: isSubmitting ? 0.75 : 1,
                  cursor: isSubmitting ? 'not-allowed' : 'pointer',
                  width: '100%',
                }}
              >
                {isSubmitting ? (
                  <>
                    <span>Sending...</span>
                    <i className="fa-solid fa-spinner fa-spin" aria-hidden="true"></i>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <i className="fa-solid fa-paper-plane" aria-hidden="true"></i>
                  </>
                )}
              </button>

              {msg.text && (
                <div
                  id="msg"
                  className={`form-feedback-banner ${msg.type}`}
                  role="status"
                  aria-live="polite"
                >
                  <i
                    className={`fa-solid ${
                      msg.type === 'success'
                        ? 'fa-circle-check'
                        : msg.type === 'error'
                        ? 'fa-triangle-exclamation'
                        : 'fa-circle-info'
                    }`}
                    aria-hidden="true"
                  ></i>
                  <span>{msg.text}</span>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>

      {/* Optional Resume Preview Modal */}
      <AnimatePresence>
        {showResumeModal && (
          <div
            className="project-modal-backdrop"
            onClick={() => setShowResumeModal(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Resume Preview Modal"
          >
            <motion.div
              className="project-modal-content resume-preview-modal"
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25 }}
            >
              <div className="modal-header">
                <div>
                  <span className="modal-badge">Latest Verified Resume</span>
                  <h3 className="modal-title">Vaibhav Verma — FullStack SDE Resume</h3>
                </div>
                <button
                  type="button"
                  className="modal-close-btn"
                  onClick={() => setShowResumeModal(false)}
                  aria-label="Close resume preview"
                >
                  <i className="fa-solid fa-xmark" aria-hidden="true"></i>
                </button>
              </div>

              <div className="resume-iframe-wrap">
                <iframe
                  src={RESUME_PATH}
                  title="Vaibhav Verma Latest Resume PDF"
                  className="resume-preview-iframe"
                />
              </div>

              <div className="modal-footer">
                <a
                  href={RESUME_PATH}
                  download={RESUME_NAME}
                  className="project-btn live"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="fa-solid fa-download" aria-hidden="true"></i> Download PDF
                </a>
                <button
                  type="button"
                  className="modal-action-close"
                  onClick={() => setShowResumeModal(false)}
                >
                  Close Preview
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Contact;
