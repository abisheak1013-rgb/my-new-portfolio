import React from "react";

/*
 Put project images in public/projects/ e.g. public/projects/food-app.jpg
*/

const projects = [
  {
    name: "Food Delivery App",
    desc: "React Native app with login, cart and checkout.",
    img: "/food-app.jpg",
    link: "https://food-4-foodies.netlify.app/"
  },
  {
    name: "Portfolio Website",
    desc: "Personal portfolio built with React JS.",
    img: "/portfolio.jpg",
    link: "#"
  },
  // Add more projects here
];

export default function Projects() {
  return (
    <section id="projects" className="section">
      <h2 className="section-title">Projects</h2>

      <div className="project-grid">
        {projects.map((p) => (
          <a className="project-card fade-in" key={p.name} href={p.link}>
            <div className="project-media">
              <img src={ process.env.PUBLIC_URL + '/' +p.img} alt={p.name} />
              <div className="project-overlay">
                <h3>{p.name}</h3>
                <p>{p.desc}</p>
              </div>
            </div>

            <div className="project-body">
              <h3>{p.name}</h3>
              <p>{p.desc}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
