import React, { useRef, useState } from "react";
import { send } from "@emailjs/browser";

export default function Contact() {
  const formRef = useRef();
  const [status, setStatus] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("sending");

    // Replace these with your EmailJS values
    const SERVICE_ID = "service_d0djidl";
    const TEMPLATE_ID = "template_013o835";
    const PUBLIC_KEY = "MYV8XrJDrwmyuKK33"; // or USER_ID

    const formData = new FormData(formRef.current);
    const templateParams = Object.fromEntries(formData.entries());

    send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY)
      .then(() => {
        setStatus("sent");
        formRef.current.reset();
      })
      .catch((err) => {
        console.error(err);
        setStatus("error");
      });
  };

  return (
    <section id="contact" className="section">
      <h2 className="section-title">Contact</h2>

      <div className="contact-grid fade-in">
        <form ref={formRef} className="contact-form" onSubmit={handleSubmit}>
          <label>
            <span>Name</span>
            <input name="name" required />
          </label>

          <label>
            <span>Email</span>
            <input name="email" type="email" required />
          </label>

          <label>
            <span>Message</span>
            <textarea name="message" rows="6" required />
          </label>

          <div className="form-actions">
            <button className="btn" type="submit">
              Send Message
            </button>
            <div className="status">
              {status === "sending" && "Sending..."}
              {status === "sent" && "Message sent ✅"}
              {status === "error" && "Error. Try again."}
            </div>
          </div>
        </form>

        <div className="contact-info">
          <h3>Get in touch</h3>
          <p>Email: abisheak1013@gmail.com</p>
          <p>GitHub: github.com/abisheak1013-rgb</p>
          <p>LinkedIn: linkedin.com/in/abisheak-r</p>
        </div>
      </div>

      <p className="small-note">Tip: replace EmailJS placeholders with your service/template/public key in the code above.</p>
    </section>
  );
}
