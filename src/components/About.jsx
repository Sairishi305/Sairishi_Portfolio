import { motion } from "framer-motion";

function About() {
  return (
    <section id="about">
      <motion.div
        className="about-container"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h2>About Me</h2>
        <p>
          Hi! I'm <strong>Rishi Velakurthi</strong>, a passionate Full Stack Developer and Graphic Designer 
          with over <strong>3 years of experience</strong> in IEEE activities.  
          <br /><br />
          Currently, I serve as <strong>Chair of IEEE SPCOM Joint Societies</strong> and have co-convened 
          events like <strong>SPYRO 7.0</strong>. I have also participated in several 24-hour hackathons, 
          volunteered for my college’s <strong>VIBA Incubation Cell</strong>, and received awards in various events.  
          <br /><br />
          I specialize in building modern web applications using <strong>React, Node.js, MongoDB, and MySQL</strong>, 
          and I enjoy creating scalable, user-friendly solutions. Additionally, I have experience in 
          <strong>UI/UX design</strong> using Figma, Canva, and Adobe tools.  
          <br /><br />
          I’m always excited to learn new technologies, solve challenging problems, and contribute to meaningful projects.
        </p>
      </motion.div>
    </section>
  );
}

export default About;