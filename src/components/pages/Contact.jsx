import React, { useState } from "react";
import "./Contact.css";
import Contactpic from "../../assets/Contactpic.png"

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    last: "",
    email: "",
    message: "",
  });

  const [error, setError] = useState("");

  // Update form fields
  const handleChange = (e) => {
    const { name, value } = e.target;

    // Message length validation (max 70 chars)
    if (name === "message") {
      if (value.length > 70) {
        setError(" Message cannot be more than 70 characters!");
        return; 
      } else {
        setError("");
      }
    }

    setFormData({ ...formData, [name]: value });
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault(); // prevent page reload

    // Frontend double-check
    if (formData.message.length > 70) {
      setError("Message too long!");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        alert("✅ Message sent successfully!");
        setFormData({ name: "", last: "", email: "", message: "" });
        setError("");
      } else {
        alert("❌ " + data.message);
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Server error, please try again later.");
    }
  };

  return (
    <div>
      <section className="gallery-hero">
        <div className="overlay">
          <h1>This is Contact Page</h1>
        </div>
      </section>

      <section className="contact-section">
        <div className="contact-container">
          <h2 className="contact-title">Contact Form</h2>
          <p className="contact-subtitle">
            We’d love to hear from you! Fill out the form below and we’ll get
            back to you shortly.
          </p>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="last">Last Name</label>
              <input
                type="text"
                id="last"
                name="last"
                placeholder="Enter your last name"
                value={formData.last}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                placeholder="Type your message here..."
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>

              {/* Show error if exists */}
              {error && (
                <p style={{ color: "red", fontSize: "14px", marginTop: "5px" }}>
                  {error}
                </p>
              )}

              {/* Live character counter */}
              <p style={{ fontSize: "12px", color: "#555", marginTop: "5px" }}>
                {formData.message.length}/70 characters
              </p>
            </div>

            <button type="submit" className="btn-submit">
              Send Message
            </button>
          </form>
        </div>

        <div className="image">
          <img src={Contactpic} alt="" />
        </div>
      </section> 


    {/* 
      <div className="Contact-pic">
        <img src="" alt="" />
      </div> */}
    </div> 
  );
};

export default Contact;
