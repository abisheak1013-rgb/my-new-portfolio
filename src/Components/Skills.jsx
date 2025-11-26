import React from "react";

export default function Skills() {
  const skills = ["React JS", "React Native", "JavaScript", "HTML5", "CSS3", "REST APIs", "Git", "GitHub", "Node JS", "Express JS", "MongoDB", "Redux"];

  return (
    <section id="skills" className="section">
      <h2 className="section-title">Skills</h2>
      <div className="skills-grid">
        {skills.map((s) => (
          <span className="skill-pill" key={s}>{s}</span>
        ))}
      </div>
    </section>
  );
}
