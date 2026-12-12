
import { motion } from "motion/react";
import { ArrowUpRight, Mail, Code2, Users } from "lucide-react";
import "./Contact.css";

const socialLinks = [
  {
    name: "GitHub",
    handle: "VidwathViddu",
    url: "https://github.com/VidwathViddu",
    icon: Code2,
  },
  {
    name: "LinkedIn",
    handle: "Connect with me",
    url: "https://www.linkedin.com/in/sreevidwath",
    icon: Users,
  },
];

function Contact() {
  return (
    <section className="contact section" id="contact">
      <motion.div
        className="contact-container"
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
      >
        <span className="section-label">
          <span className="label-line" />
          GET IN TOUCH
        </span>

        <h2 className="contact-heading">
          Have an idea?
          <br />
          <span>Let's build it.</span>
        </h2>

        <p className="contact-description">
          I'm always interested in building meaningful products,
          exploring AI-powered ideas, and collaborating on exciting projects.
          Let's connect and create something valuable.
        </p>

        <motion.a
          href="https://mail.google.com/mail/?view=cm&fs=1&to=vidwathtulasi@gmail.com&su=Let's%20Work%20Together"
          className="contact-email-button"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
        >
          <Mail size={19} />
          Say Hello
          <ArrowUpRight size={18} />
        </motion.a>

        <div className="contact-socials">
          {socialLinks.map((social, index) => {
            const Icon = social.icon;

            return (
              <motion.a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noreferrer"
                className="social-card"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                whileHover={{ y: -5 }}
              >
                <Icon size={21} />
                <div>
                  <h4>{social.name}</h4>
                  <p>{social.handle}</p>
                </div>
                <ArrowUpRight className="social-arrow" size={18} />
              </motion.a>
            );
          })}
        </div>

        <div className="contact-availability">
          <span className="availability-dot" />
          Open to internships, freelance projects & collaborations
        </div>
      </motion.div>

      <footer className="portfolio-footer">
        <p>© {new Date().getFullYear()} Vidwath. Built with curiosity.</p>
        <a href="#home">
        Back to top <ArrowUpRight size={15} />
        </a>
      </footer>
    </section>
  );
}

export default Contact;
