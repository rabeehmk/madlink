import { motion } from 'framer-motion';
import { Video, Sparkles, Megaphone, Monitor, PenTool } from 'lucide-react';
import './Services.css';

const services = [
  {
    icon: <Sparkles size={32} />,
    title: "Brand Storytelling & Creative Concept Development",
    desc: "Developing compelling narratives and creative ideas that communicate a brand’s identity and values."
  },
  {
    icon: <Megaphone size={32} />,
    title: "Creative Campaign Visuals & Launch Content",
    desc: "Designing visually striking campaign assets and launch materials that capture attention and create a strong brand presence."
  },
  {
    icon: <Video size={32} />,
    title: "Short-Form Video Production & Reels",
    desc: "Producing engaging short-form videos optimized for social media platforms to increase reach and audience engagement."
  },
  {
    icon: <Monitor size={32} />,
    title: "Visual Content for Digital Platforms",
    desc: "Creating high-quality visual assets tailored for websites, social media, and digital marketing channels."
  },
  {
    icon: <PenTool size={32} />,
    title: "Creative Direction for Brand Campaigns",
    desc: "Providing strategic creative direction to ensure brand campaigns are visually consistent, impactful, and aligned with the brand’s overall vision."
  }
];

const Services = () => {
  return (
    <section className="section services-section" id="services">
      <div className="container">
        <div className="services-header">
          <span className="section-tag">
            How We Help
          </span>
          <h2 className="services-title">
            DESIGN-DRIVEN <span>PRODUCTION</span> SERVICES
          </h2>
          <p style={{ color: 'var(--text-gray)', marginTop: '20px', maxWidth: '700px', margin: '20px auto 0', fontSize: '1.1rem' }}>
            Madlink’s services are designed to help brands tell their stories in a creative and meaningful way while maintaining a strong and modern visual identity.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="service-card"
            >
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
