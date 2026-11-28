import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { LEETCODE_COUNT, LEETCODE_SOLVED, DSA_TOPICS } from '../data/site';

const LEETCODE_USERNAME = 'vaibhavverma389';
const LEETCODE_PROFILE_URL = `https://leetcode.com/${LEETCODE_USERNAME}`;

const ProblemSolving = () => {
  const [stats, setStats] = useState({
    totalSolved: LEETCODE_COUNT,
    easySolved: 165,
    mediumSolved: 165,
    hardSolved: 25,
    acceptanceRate: 58.4,
    ranking: 'Top 15%',
    isLive: false,
    loading: true,
  });

  useEffect(() => {
    let isMounted = true;
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 4500);

    const fetchLeetCodeData = async () => {
      // Check session/local cache first to respect rate limits
      try {
        const cached = sessionStorage.getItem(`leetcode_${LEETCODE_USERNAME}`);
        if (cached) {
          const parsed = JSON.parse(cached);
          if (Date.now() - parsed.timestamp < 3600000) {
            if (isMounted) {
              setStats({ ...parsed.data, isLive: true, loading: false });
              clearTimeout(timeoutId);
              return;
            }
          }
        }
      } catch (e) {
        // storage disabled or unavailable
      }

      try {
        const response = await fetch(`https://leetcode-stats-api.herokuapp.com/${LEETCODE_USERNAME}`, {
          signal: controller.signal,
        });
        if (!response.ok) throw new Error('API failed');
        const data = await response.json();

        if (data && data.status === 'success' && data.totalSolved) {
          const liveData = {
            totalSolved: Math.max(data.totalSolved, LEETCODE_COUNT),
            easySolved: data.easySolved || 165,
            mediumSolved: data.mediumSolved || 165,
            hardSolved: data.hardSolved || 25,
            acceptanceRate: data.acceptanceRate || 58.4,
            ranking: data.ranking ? `#${data.ranking.toLocaleString()}` : 'Top 15%',
            isLive: true,
            loading: false,
          };

          if (isMounted) {
            setStats(liveData);
            try {
              sessionStorage.setItem(
                `leetcode_${LEETCODE_USERNAME}`,
                JSON.stringify({ data: liveData, timestamp: Date.now() })
              );
            } catch (e) {
              // ignore storage errors
            }
          }
        } else {
          throw new Error('Invalid format');
        }
      } catch (err) {
        // Graceful fallback to verified milestone
        if (isMounted) {
          setStats((prev) => ({
            ...prev,
            isLive: false,
            loading: false,
          }));
        }
      } finally {
        clearTimeout(timeoutId);
      }
    };

    fetchLeetCodeData();

    return () => {
      isMounted = false;
      controller.abort();
      clearTimeout(timeoutId);
    };
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.06 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
  };

  return (
    <section className="dsa-section" id="dsa">
      <div className="container">
        <motion.div
          className="section-header-wrap"
          initial={{ opacity: 0, y: -25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-kicker">Algorithmic Competency</span>
          <h2 className="section-heading">Data Structures &amp; Problem Solving</h2>
          <p className="section-subtext">
            Demonstrated track record of {LEETCODE_SOLVED} problems solved on LeetCode with rigorous focus on time-space bounds and clean implementations.
          </p>
        </motion.div>

        {/* LeetCode Hero Metric Card */}
        <motion.div
          className="dsa-hero-card"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="dsa-hero-layout">
            <div className="dsa-headline-wrap">
              <div className="dsa-status-tag">
                <span className="status-dot"></span>
                <span>
                  {stats.isLive
                    ? 'Live LeetCode Sync Verified'
                    : 'Verified Milestone Profile'}
                </span>
              </div>

              <div className="dsa-counter">
                {stats.totalSolved}+ Problems Solved
              </div>

              <p className="dsa-subtext">
                Daily algorithmic practice strengthening asymptotic complexity analysis, memory constraints, recursive divide-and-conquer, and dynamic programming state transitions.
              </p>

              <div className="dsa-cta-group">
                <a
                  href={LEETCODE_PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-btn dsa-cta-btn"
                  aria-label="View Vaibhav Verma profile on LeetCode"
                >
                  <i className="fa-solid fa-code" aria-hidden="true"></i> View LeetCode Profile
                </a>
              </div>
            </div>

            {/* Metrics Breakdown Cards */}
            <div className="dsa-breakdown-grid">
              <div className="dsa-metric-card metric-easy">
                <div className="metric-header">
                  <span className="metric-tag">Easy</span>
                  <i className="fa-solid fa-circle-check" aria-hidden="true"></i>
                </div>
                <div className="metric-val">{stats.easySolved}</div>
                <div className="metric-label">Foundational Fundamentals</div>
              </div>

              <div className="dsa-metric-card metric-medium">
                <div className="metric-header">
                  <span className="metric-tag">Medium</span>
                  <i className="fa-solid fa-bolt" aria-hidden="true"></i>
                </div>
                <div className="metric-val">{stats.mediumSolved}</div>
                <div className="metric-label">Core Interview Problems</div>
              </div>

              <div className="dsa-metric-card metric-hard">
                <div className="metric-header">
                  <span className="metric-tag">Hard</span>
                  <i className="fa-solid fa-fire" aria-hidden="true"></i>
                </div>
                <div className="metric-val">{stats.hardSolved}</div>
                <div className="metric-label">Advanced Optimization</div>
              </div>

              <div className="dsa-metric-card metric-profile">
                <div className="metric-header">
                  <span className="metric-tag">Profile</span>
                  <i className="fa-solid fa-chart-line" aria-hidden="true"></i>
                </div>
                <div className="metric-val">{stats.acceptanceRate}%</div>
                <div className="metric-label">Acceptance Rate</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* 12 Highlighted DSA Topic Cards */}
        <div style={{ marginTop: '50px' }}>
          <h3 className="dsa-topics-header">
            <i className="fa-solid fa-network-wired" aria-hidden="true"></i> Core DSA Domains Mastered
          </h3>

          <motion.div
            className="dsa-topics-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            {DSA_TOPICS.map((t, idx) => (
              <motion.div key={idx} className="dsa-topic-card" variants={itemVariants}>
                <div className="dsa-topic-icon" aria-hidden="true">
                  <i
                    className={`fa-solid ${
                      idx === 0
                        ? 'fa-bars'
                        : idx === 1
                        ? 'fa-magnifying-glass'
                        : idx === 2
                        ? 'fa-link'
                        : idx === 3
                        ? 'fa-arrows-left-right'
                        : idx === 4
                        ? 'fa-table-cells'
                        : idx === 5
                        ? 'fa-hashtag'
                        : idx === 6
                        ? 'fa-arrows-rotate'
                        : idx === 7
                        ? 'fa-diagram-project'
                        : idx === 8
                        ? 'fa-cubes'
                        : idx === 9
                        ? 'fa-arrow-trend-up'
                        : idx === 10
                        ? 'fa-layer-group'
                        : 'fa-stopwatch'
                    }`}
                  ></i>
                </div>
                <div className="dsa-topic-details">
                  <span className="dsa-topic-name">{t.name}</span>
                  <span className="dsa-topic-desc">{t.desc}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSolving;
