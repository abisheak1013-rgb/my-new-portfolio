import React from "react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <p>© {new Date().getFullYear()} Abisheak. Built with React.</p>
        <div className="footer-links">
          <a href="https://github.com/abisheak1013-rgb" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/abisheak-r-152296335?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
}
