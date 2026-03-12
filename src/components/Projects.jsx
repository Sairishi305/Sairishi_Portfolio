import { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";

function Projects() {

  const [repos, setRepos] = useState([]);

  useEffect(() => {
    axios
      .get("https://api.github.com/users/Sairishi305/repos")
      .then((res) => setRepos(res.data))
      .catch((error) => console.error(error));
  }, []);

  return (
    <section id="projects">
      <h2>My Projects</h2>

      <div className="projects">
        {repos.slice(0, 6).map((repo) => (
          <motion.div
            key={repo.id}
            className="card"
            whileHover={{ scale: 1.05 }}
          >
            <h3>{repo.name}</h3>

            <p>{repo.description || "No description available"}</p>

            <a 
              href={repo.html_url} 
              target="_blank" 
              rel="noopener noreferrer"
            >
              View Code
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Projects;