import { motion } from 'framer-motion';
import './Strategy.css';

const Strategy = () => {
  return (
    <section className="section strategy-section" id="strategy">
      <div className="container">
        <div className="strategy-header" style={{ marginBottom: '60px' }}>
          <span className="section-tag">
            Strategic Focus
          </span>
          <h2 className="services-title">
            AUDIENCE & <span>STRATEGY</span>
          </h2>
        </div>

        <div className="strategy-grid">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="strategy-item"
          >
            <h3>TARGET AUDIENCE</h3>
            <ul className="strategy-list">
              <li>Designers and creative professionals</li>
              <li>Startup founders and entrepreneurs</li>
              <li>Emerging brands looking for visual identity</li>
              <li>Businesses seeking creative storytelling</li>
              <li>Primarily focused on the Indian market</li>
            </ul>
            <p className="personality-text" style={{ marginTop: '20px' }}>
              Madlink primarily collaborates with individuals and companies who value creativity and modern visual communication. We work closely with designers, founders, and brand teams to deliver solutions that reflect innovation.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="strategy-item"
          >
            <h3>CONTENT STRATEGY</h3>
            <ul className="strategy-list">
              <li>Brand storytelling for identity and vision</li>
              <li>Short-form social media content for engagement</li>
              <li>Creative campaigns highlighting personality</li>
            </ul>
            <p className="personality-text" style={{ marginTop: '20px' }}>
              Designed to build a strong visual presence on platforms like Instagram. By combining storytelling with engaging design, we attract brands that appreciate strong visual direction.
            </p>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ marginTop: '80px', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '60px' }}
        >
          <h3>BRAND PERSONALITY</h3>
          <div className="strategy-grid" style={{ marginTop: '30px', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
            <p className="personality-text">
              The personality of Madlink is centered around minimalism and modern creativity. The brand aesthetic focuses on simple yet powerful visual communication. Rather than using complex or cluttered designs, the studio prefers bold typography, clean layouts, and striking visual compositions that communicate ideas clearly.
            </p>
            <p className="personality-text">
              This minimal approach allows the content to feel sophisticated and contemporary, while also maintaining a strong creative identity. The goal is to create visuals that immediately feel different, memorable, and aligned with modern digital culture.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Strategy;
