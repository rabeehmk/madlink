import { motion } from 'framer-motion';
import { Mail, Phone, Instagram, Send, MessageCircle } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <div className="contact-grid">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="section-tag">
              Get In Touch
            </span>
            <h2 className="contact-info-title">
              LET'S <br />
              <span>COLLABORATE</span>.
            </h2>
            <div style={{ marginTop: '40px', color: 'var(--primary-color)', fontWeight: 700, fontSize: '0.9rem', letterSpacing: '0.1em' }}>
              CONTACT DETAILS:
            </div>
            <p className="contact-desc">
              We're always looking for new stories to tell. Ready to transform your brand content?
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="contact-methods"
          >
            <div className="contact-method">
              <div className="contact-icon-box">
                <Mail size={20} />
              </div>
              <div>
                <div className="contact-method-label">Email</div>
                <div className="contact-method-value">hello@madlink.in</div>
              </div>
            </div>

            <div className="contact-method">
              <div className="contact-icon-box">
                <Phone size={20} />
              </div>
              <div>
                <div className="contact-method-label">Phone</div>
                <div className="contact-method-value">+91 98765 43210</div>
              </div>
            </div>

            <div className="contact-method">
              <div className="contact-icon-box">
                <Instagram size={20} />
              </div>
              <div>
                <div className="contact-method-label">Instagram</div>
                <div className="contact-method-value">@madlink_studio</div>
              </div>
            </div>

            <div className="contact-method">
              <div className="contact-icon-box">
                <MessageCircle size={20} />
              </div>
              <div>
                <div className="contact-method-label">WhatsApp</div>
                <div className="contact-method-value">+91 98765 43210</div>
              </div>
            </div>

            <motion.a 
              href="mailto:hello@madlink.in"
              className="primary-btn contact-btn" 
              whileHover={{ scale: 1.05 }}
            >
              Send a Message <Send size={18} />
            </motion.a>
          </motion.div>
        </div>
      </div>
      
      {/* Footer copyright */}
      <div className="container footer-copyright">
        © {new Date().getFullYear()} MADLINK CREATIVE STUDIO. ALL RIGHTS RESERVED.
      </div>
    </section>
  );
};

export default Contact;
