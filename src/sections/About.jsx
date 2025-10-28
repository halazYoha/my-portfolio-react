import { motion } from "framer-motion";
import "./About.css";


const About = () => {
    const skills=[
        {name:"Html",level:90},
        {name:"Css",level:85},
        {name:"javascript", level:80},
        {name:"react" ,level:85},
        {name:"css animations",level:70}

    ]
  return (
    <section id="about" className="about">
      <motion.div
        className="about-text"
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2>About Me</h2>
        <p>
          I’m a front-end developer passionate about crafting responsive, modern web applications.
          I love turning ideas into interactive user experiences using React and CSS animations.
        </p>
      </motion.div>

      <motion.div
        className="about-skills"
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h3>My Skills</h3>
        {skills.map((skill, index) => (
          <div key={index} className="skill">
            <span>{skill.name}</span>
            <div className="skill-bar">
              <motion.div
                className="skill-progress"
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                transition={{ duration: 1, delay: index * 0.2 }}
              ></motion.div>
            </div>
          </div>
        ))}
      </motion.div>
    </section>
  );
};

export default About;
