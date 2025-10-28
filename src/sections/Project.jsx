import { motion } from "framer-motion";
import "./Project.css";
import image1 from "../assets/img1.jpg";
import image2 from "../assets/img2.jpg";
import image3 from "../assets/img3.png";



const projects = [
  {
    title: "Weather App",
    description: "A React app showing weather info using OpenWeather API.",
    image: image2,
    link: "#"
  },
  {
    title: "Animated Portfolio",
    description: "Interactive portfolio using React and CSS animations.",
    image: image3,
    link: "#"
  },
  
  {
    title: "My-Store",
    description: "An online shopping system built with React, including product listing, cart functionality, and checkout process.",
    image: image1,
    link: "#"
  },
];


const Project = () => {
  return (
    <section id="projects" className="projects">
      <h2>My Projects</h2>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <motion.a
            href={project.link}
            key={index}
            className="project-card"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.3 }}
          >
            <img src={project.image} alt={project.title} />
            <div className="project-info">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
};

export default Project;
