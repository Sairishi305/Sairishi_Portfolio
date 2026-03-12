import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import profile from "../assets/profile.jpg";

function Hero() {
  return (
    <section className="hero">

      <motion.img
        src={profile}
        alt="Rishi"
        className="profile-img"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
      />

      <h1 className="rishi">Hi, I'm Sairishi Velakurthi</h1>

      <TypeAnimation
        sequence={[
          "Full Stack Developer",
          2000,
          "React Developer",
          2000,
          "AI Builder",
          2000
        ]}
        wrapper="h2"
        repeat={Infinity}
      />

      <div className="social-buttons">

        <a
          href="https://github.com/Sairishi305"
          target="_blank"
          className="social-btn"
        >
          <FaGithub /> GitHub
        </a>

        <a
          href="https://www.linkedin.com/in/sairishivelakurthi"
          target="_blank"
          className="social-btn"
        >
          <FaLinkedin /> LinkedIn
        </a>

      </div>

    </section>
  );
}

export default Hero;