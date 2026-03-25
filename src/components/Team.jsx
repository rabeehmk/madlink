import { motion } from 'framer-motion';
import './Team.css';

const team = [
  {
    name: "Muhammed Fayas",
    role: "Founder / Brand Strategist",
    bio: "Muhammed Fayas is the founder of Madlink and a brand strategist with over five years of experience in creative branding and digital storytelling. With an academic background in Multimedia (BA Multimedia), he specializes in building strong brand narratives and strategic concepts that help businesses communicate their identity effectively.",
    exp: "Before founding Madlink, he worked as a Creative Head for one year, leading creative teams and developing brand-driven campaigns. His expertise lies in brand strategy, customer understanding, and creative concept development, focusing on crafting meaningful brand stories that connect with modern audiences."
  },
  {
    name: "Sahal T V",
    role: "Co-Founder / Creative Head",
    bio: "Sahal T V is the Co-Founder and Creative Head of Madlink, responsible for leading the studio’s creative vision and visual direction. With a strong passion for visual storytelling and digital media production, he plays a key role in shaping the creative concepts behind Madlink’s projects.",
    exp: "As Creative Head, Sahal oversees the entire creative process—from concept development to production and post-production—ensuring that every project reflects strong visual quality and impactful storytelling. His expertise in videography and video editing helps transform creative ideas into engaging visual content designed for modern digital platforms."
  },
  {
    name: "Shalina Sherin",
    role: "Co-Founder / Brand Analyst",
    bio: "Shalina Sherin is a co-founder of Madlink and serves as a Brand Analyst, contributing to the strategic and creative direction of the studio. She plays an important role in understanding brand positioning and helping shape ideas that align with the vision and goals of each project.",
    exp: "With a strong interest in brand communication and creative storytelling, Shalina works closely with the team in planning content, analyzing brand perspectives, and supporting the development of creative concepts. Her role focuses on ensuring that every project reflects a clear brand message and meaningful visual storytelling."
  }
];

const Team = () => {
  return (
    <section className="section team-section" id="team">
      <div className="container">
        <div className="team-header">
          <span className="section-tag">
            Expertise
          </span>
          <h2 className="team-title">
            THE <span>TEAM</span> BEHIND THE VISION
          </h2>
          <p style={{ color: 'var(--text-gray)', marginTop: '20px', maxWidth: '800px', fontSize: '1.1rem' }}>
            Madlink is powered by a group of creative professionals who specialize in design, storytelling, and visual production. The team collaborates closely to transform creative ideas into impactful visual content.
          </p>
        </div>

        <div className="team-grid">
          {team.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="team-member"
            >
              <h3>{member.name}</h3>
              <div className="team-role">
                {member.role}
              </div>
              <p className="team-exp" style={{ fontWeight: 700, marginBottom: '10px', color: 'var(--text-white)' }}>{member.bio}</p>
              <p className="team-exp">{member.exp}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
