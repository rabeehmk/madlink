import { motion } from 'framer-motion';
import './About.css';

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <section className="section about-section" id="about">
      <div className="container">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div variants={itemVariants} className="about-header">
            <span className="section-tag">
              Who We Are
            </span>
            <h2 className="about-title">
              CRAFTING <span>STORIES</span> THAT CONNECT BRANDS WITH PEOPLE.
            </h2>
          </motion.div>

          <motion.div variants={itemVariants} className="about-main-text">
            <p style={{ marginBottom: '20px' }}>
              Madlink is a creative production and storytelling studio dedicated to helping brands stand out in a highly competitive digital landscape. In today’s content-driven world, brands need more than just visuals—they need meaningful stories that connect with their audiences. 
            </p>
            <p style={{ marginBottom: '20px' }}>
              Madlink focuses on creating those stories through thoughtful design, creative direction, and high-quality visual production. The studio collaborates with founders, startups, and creative teams to transform ideas into engaging content experiences.
            </p>
            <p style={{ marginBottom: '20px' }}>
              From brand storytelling to campaign visuals and short-form social media content, Madlink aims to create work that captures attention and leaves a lasting impression. With a minimal and modern design philosophy, Madlink emphasizes clarity, creativity, and visual impact. The goal is not only to produce content but to craft creative experiences that represent a brand’s personality and vision.
            </p>
            <p>
              Madlink seeks to establish itself as a creative partner for innovative brands that value originality, design thinking, and storytelling. By continuously exploring new visual styles and creative approaches, the studio strives to shape the future of digital brand communication.
            </p>
          </motion.div>

          <div className="about-grid">
            <motion.div variants={itemVariants} className="about-item">
              <h3>OUR VISION</h3>
              <p>
                To become a leading creative studio recognized for its distinctive approach to visual storytelling and design-driven content production. The studio aims to build a reputation for creating bold and memorable work that helps brands communicate their ideas effectively in the digital world. We seek to establish ourselves as a creative partner for innovative brands that value originality, design thinking, and storytelling.
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="about-item">
              <h3>OUR MISSION</h3>
              <p>
                To help brands express their identity through thoughtful design, powerful storytelling, and visually engaging content. We believe that every brand has a unique story, and the role of creative production is to translate that story into compelling visuals that resonate with audiences. We focus on delivering work that is creative, minimal, and impactful.
              </p>
            </motion.div>
          </div>

          <motion.div variants={itemVariants} className="about-quote">
            <p>
              "The goal is not only to produce content but to craft creative experiences that represent a brand’s personality and vision."
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
