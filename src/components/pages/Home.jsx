import React, { useEffect, useRef } from "react";
import "./Home.css";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import labPic from "../../assets/labpic.png";
import doctorPic from "../../assets/doctorpic1.png";
import teampic from "../../assets/teampic.jpg";
import hospitalPic from "../../assets/hospitalpic2.png";
import logo from "../../assets/logo1.png";
import step1 from "../../assets/step1.png";
import step2 from "../../assets/step2.png";
import step3 from "../../assets/step3.png";
import step4 from "../../assets/step4.png";
import homeVideo from "../../assets/home.mp4";


gsap.registerPlugin(ScrollTrigger);

const steps = [
  { id: "01", img: step1, title: "Contact To Test" },
  { id: "02", img: step2, title: "Lab Generates Report" },
  { id: "03", img: step3, title: "Get Clean & Fresh" },
  { id: "04", img: step4, title: "Enjoy Our Service" },
];

const servicesData = [
  {
    img: labPic,
    title: "Real-time PCR Cepheid GeneXpert FDA Approved",
    desc: "Genome Center houses two GeneXpert (Cepheid USA) systems that are FDA approved for advanced diagnostics.",
  },
  {
    img: labPic,
    title: "Real-time PCR Sa’ Cycler 96",
    desc: "Our lab houses the latest Sa Cycler 96 instrument for accurate and efficient sample testing.",
  },
  {
    img: labPic,
    title: "Real-time PCR Cepheid USA Smart Cycler II",
    desc: "We use Smart Cycler II technology for rapid, high-precision diagnostic results.",
  },
  {
    img: labPic,
    title: "Molecular Diagnostics Center",
    desc: "Equipped with advanced molecular diagnostic tools for comprehensive health testing.",
  },
  {
    img: labPic,
    title: "High-End Laboratory Instruments",
    desc: "State-of-the-art instruments ensuring precision and reliability in every test.",
  },
  {
    img: labPic,
    title: "Sample Management Automation",
    desc: "Automated sample handling for higher efficiency and reduced error rate.",
  },
];

const Home = () => {
  const cardsRef = useRef([]);

  useEffect(() => {
    gsap.fromTo(
      cardsRef.current,
      {
        opacity: 0,
        y: 100,
        rotateY: 25,
        scale: 0.9,
      },
      {
        opacity: 1,
        y: 0,
        rotateY: 0,
        scale: 1,
        duration: 1,
        stagger: 0.25,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".services-section",
          start: "top 80%",
        },
      }
    );
  }, []);

  return (
    <>
      {/* Hero Section */}
      <section className="home">
  {/* Left Side Text */}
  <div className="home-content">
    <h2>
      Welcome to <span>Health</span> Wealth Lab
    </h2>
    <p>
      We combine innovation and care to design digital experiences that
      make healthcare simple, modern, and efficient. Experience the
      perfect balance of technology and trust.
    </p>
    <button>Explore More</button>
  </div>

  {/* Right Side Video */}
 <div className="home-video">
  <video autoPlay loop muted playsInline>
    <source src={homeVideo} type="video/mp4" />
    Your browser does not support the video tag.
  </video>
</div>
</section>


      {/* Services Section */}
      <section className="services-section">
        <div className="services-header">
          <h2>Our Services</h2>
          <p>
            We deliver top-notch laboratory diagnostics with modern technology,
            ensuring accuracy, speed, and patient satisfaction.
          </p>
        </div>

        <div className="services-grid">
          {servicesData.map((service, index) => (
            <div
              className="service-card"
              key={index}
              ref={(el) => (cardsRef.current[index] = el)}
            >
              <div className="service-img">
                <img src={service.img} alt={service.title} />
              </div>
              <div className="service-info">
                <h4>{service.title}</h4>
                <p>{service.desc}</p>
                <button className="read-more">Read More</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section className="about-section">
        <div className="about-container">
          <div className="about-content">
            <h2>About Us</h2>
            <h1>Reliable Medical Testing Laboratory</h1>
            <p>
              To provide quality PCR tests at affordable prices, Genome Center
              for Molecular Diagnostics (GCMD) was established in August 2011 to
              ensure reliable molecular diagnostic services for all.
            </p>
            <button className="about-btn">About Us</button>
          </div>

          <div className="about-image">
            <img src={doctorPic} alt="Doctor" />
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team">
        <div className="team-text">
          <h2>Our Team</h2>
          <h1>Focusing Your Mind, with The Best Expert.</h1>
        </div>

        <div className="team-container">
          {[1, 2, 3].map((_, i) => (
            <div className="team-member" key={i}>
              <img src={teampic} alt="Team Member" />
              <div className="role">
                <h3>Ahmed Raza</h3>
                <p>Senior Lab Technician</p>
                <div className="social-icons">
                  <a href="#">
                    <i className="fab fa-facebook-f"></i>
                  </a>
                  <a href="#">
                    <i className="fab fa-linkedin-in"></i>
                  </a>
                  <a href="#">
                    <i className="fab fa-instagram"></i>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Hospital Section */}
      <section
        className="hospital-section"
        style={{ backgroundImage: `url(${hospitalPic})` }}
      >
        <div className="hospital-content">
          <h3>Testimonials</h3>
          <h2>What Our Patient Say?</h2>
          <p>
            Our hospital is equipped with state-of-the-art technology and a team
            of dedicated professionals ensuring top-quality patient care.
          </p>
          <button>Learn More</button>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="stats-container">
          <div className="stat-box">
            <h3>Experience Doctors</h3>
            <div className="progress-bar">
              <div className="progress" style={{ width: "70%" }}></div>
            </div>
            <span className="percent">70%</span>
          </div>

          <div className="stat-box">
            <h3>Clinical Decisions</h3>
            <div className="progress-bar">
              <div className="progress" style={{ width: "80%" }}></div>
            </div>
            <span className="percent">80%</span>
          </div>

          <div className="stat-box">
            <h3>Top Global Providers</h3>
            <div className="progress-bar">
              <div className="progress" style={{ width: "90%" }}></div>
            </div>
            <span className="percent">90%</span>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="process-section">
        <h2 className="section-title">Medicine and Health Science Topic</h2>
        <div className="process-steps">
          {steps.map((step) => (
            <div className="process-card" key={step.id}>
              <div className="image-wrapper">
                <img src={step.img} alt={step.title} />
                <div className="step-number">{step.id}</div>
              </div>
              <h3>{step.title}</h3>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default Home;
