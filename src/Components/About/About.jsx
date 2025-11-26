import React from "react";
import "./About.css";

const About = () => {
  return (
    <section className="about"    id="about">
      <div className="about-container">
       

        <div className="about-right">
          <h2>About Me</h2>
          <p>
             Hi! I’m ABISHEAK R, a web developer who loves turning ideas into interactive websites and apps. I specialize in React.js and enjoy crafting experiences that are both functional and visually appealing. Learning new technologies and improving my skills is what drives me every day.


          </p>

          <p>
            My focus is on React JS, responsive web design and creating smooth UI
            experiences. I’m always learning and improving my skills every day.
          </p>

          <div className="about-buttons">
            <a href="/resume.pdf" download className="btn">
              Download Resume
            </a>
            <a href="#contact" className="btn btn-outline">
              Contact Me
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;