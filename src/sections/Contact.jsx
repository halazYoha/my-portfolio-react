import { motion } from "framer-motion";
import "./Contact.css";

const Contact = () => {
  return (
    <section id="contact" className="contact">
      <motion.div
        className="contact-content"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2>Contact Me</h2>
        <p>
          Have a project in mind or just want to say hi? Reach out through the form
          below or via email.
        </p>

        <form
          className="contact-form"
        >
          <input type="text" name="name" placeholder="Your Name" required />
          <input type="email" name="email" placeholder="Your Email" required />
          <textarea name="message" rows="5" placeholder="Your Message" required />
          <button type="submit" className="contact-btn">
            Send Message
          </button>
        </form>

        <div className="contact-info">
          <p>Email: Hailemariamyohannes55@gmail.com</p>
          <p>Phone: +215938236272</p>
          <p>Location: Bahir Dar, Ethipia</p>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;
