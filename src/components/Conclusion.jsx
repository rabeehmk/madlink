import { motion } from 'framer-motion';

const Conclusion = () => {
  return (
    <section className="section" style={{ backgroundColor: '#0A0A0A', textAlign: 'center' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <h2 style={{ fontSize: 'clamp(2rem, 5vw, 4rem)', marginBottom: '40px' }}>
            A FINAL <span style={{ color: '#AC0504' }}>NOTE</span>.
          </h2>
          <div style={{ maxWidth: '800px', margin: '0 auto', color: 'var(--text-gray)', fontSize: '1.2rem', lineHeight: 1.8 }}>
            <p style={{ marginBottom: '30px' }}>
              Madlink is built on the belief that powerful visuals and meaningful storytelling can transform the way brands communicate with their audiences. In an era where content moves fast and attention is limited, brands need creative partners who understand both strategy and visual impact.
            </p>
            <p style={{ marginBottom: '30px' }}>
              With a focus on minimal design, strong storytelling, and modern digital content, Madlink aims to create work that not only captures attention but also builds lasting connections between brands and people.
            </p>
            <p>
              As Madlink continues to grow, the goal remains the same: to collaborate with visionary brands, push creative boundaries, and produce visual stories that inspire, engage, and leave a lasting impression.
            </p>
          </div>
          
          <div style={{ marginTop: '60px' }}>
            <h3 style={{ color: '#AC0504', fontSize: '1.5rem', marginBottom: '20px' }}>Thank You</h3>
            <p style={{ opacity: 0.6 }}>Thank you for your time and interest in Madlink.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Conclusion;
