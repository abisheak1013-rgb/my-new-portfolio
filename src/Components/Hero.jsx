import React from "react";

export default function Hero() {
  return (
    <section className="hero section fade-in">
      <div className="hero-inner">
        <div className="hero-text">
          <h1>Hi, I'm Abisheak 👋</h1>
          <p>Frontend Developer • React JS • Node JS</p>

          <div className="hero-actions">
            <a className="btn" href="#projects">View My Work</a>
            {/* Put resume.pdf in public/ folder */}
            <a className="btn btn-outline" href="/resume.pdf" download>
              Download Resume
            </a>
          </div>
        </div>

        <div className="hero-image slide-up">
          {/* Replace with your profile image in src/assets/profile.jpg */}
          <img src={process.env.PUBLIC_URL +"/profile.jpg"} alt="profile" />
        </div>
      </div>
    </section>
  );
}
