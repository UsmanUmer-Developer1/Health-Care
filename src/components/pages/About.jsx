import React from 'react'
import './About.css'
import aboutImg from "../../assets/aboutpic.png"
import about from "../../assets/aboutpic2.png"
import step1 from "../../assets/step1.png"
import step2 from "../../assets/step2.png"
import step3 from "../../assets/step3.png"
import step4 from "../../assets/step4.png"


const About = () => {

    const steps = [
        { id: "01", img: step1, title: "Contact To Test" },
        { id: "02", img: step2, title: "Lab Generates Report" },
        { id: "03", img: step3, title: "Get Clean & Fresh" },
        { id: "04", img: step4, title: "Enjoy Our Service" },
      ];
    
    


  return (
    <div>
   <section className="gallery-hero">
        <div className="overlay">
          <h1>This is  About Page</h1>
        </div>
      </section>



        <section className="about-section">
      <div className="about-container">
        
        {/* Left Image */}
        <div className="about-image">
          <img src={aboutImg} alt="Genome Centre" />
        </div>

        {/* Right Content */}
        <div className="about-content">
          <h2>About Genome</h2>
          <h3>
            Genome Centre For Molecular Based Diagnostics & Research
          </h3>
          <p>
            To provide quality PCR tests on affordable prices, Genome Centre for
            Molecular Diagnostics (GCMD) was established and became functional
            in August 2011 for the providence of quality Molecular Diagnostic
            services. The advisors of GCMD have long been recognized for their
            expertise in Molecular and Medical Diagnostics, and have now
            extended the use of molecular technologies to the highly sensitive,
            specific, and rapid detection of clinical infections.
          </p>
          <p>
            The GCMS is a state-of-the-art dedicated facility to infectious and
            genetic disease diagnostics using exclusively high-quality
            Real-time Polymerase Chain Reaction (RT-PCR) DNA amplification
            technology in Real-time. Molecular infectious disease testing by
            RT-PCR directly detects pathogen-specific nucleic acid rather than
            relying on cultures, immunize activity or serology to identify the
            organism that generates both false positive and false negative or
            are time-consuming.
          </p>
        </div>
      </div>
    </section>


<section className="advanced-section">
  <div className="advanced-container">
    {/* Left Side Text */}
    <div className="advanced-content">
      <h2 className="advanced-title">Professional Molecular </h2>
      <h3 className="advanced-subtitle">Precision. Innovation. Reliability.</h3>
      <p>
        DNA amplification-based methodology for detection of bacteria, viruses,
        and parasites in Real-time offers increased sensitivity over traditional
        methods, particularly for viruses and difficult-to-culture organisms.
        Since the assay detects specific genetic sequences unique to viruses and
        microorganisms, the infectious agent is definitively identified. The
        organism need not be capable of growth to be detected.This is particularly important in patients who have been treated with
        antimicrobial drugs prior to sampling — especially anti-viral drugs in
        case of HCV & HBV.
          Although it had been financially a great task to establish a quality
        Molecular Diagnostic Center in private sector meeting the international
        quality standards to produce effective and accurate results, but with
        the grace of ALLAH, the dream became a reality and we were able to
        establish this Center.  A Molecular Lab requires certain pre-requisites, ignoring which may not
        provide accuracy in the results. Because of these reasons, GCMD has been
        set in a highly conducive place in four separate rooms in Johar Town,
        Lahore.
      </p>
      
    </div>

    {/* Right Side Image */}
    <div className="advanced-image">
      <img src={about} alt="Genome Diagnostics Lab" />
    </div>
  </div>
</section>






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



    <section className="stats-section">
  <div className="stats-container">
    <div className="stat-box">
      <h3>Permanent Staff</h3>
      <div className="progress-bar">
        <div className="progress" style={{ width: "70%" }}></div>
      </div>
      <span className="percent">70%</span>
    </div>

    <div className="stat-box">
      <h3>Test Completed</h3>
      <div className="progress-bar">
        <div className="progress" style={{ width: "80%" }}></div>
      </div>
      <span className="percent">80%</span>
    </div>

      <div className="stat-box">
      <h3>Years Of Exps.</h3>
      <div className="progress-bar">
        <div className="progress" style={{ width: "80%" }}></div>
      </div>
      <span className="percent">80%</span>
    </div>

    <div className="stat-box">
      <h3>Wining Awards</h3>
      <div className="progress-bar">
        <div className="progress" style={{ width: "90%" }}></div>
      </div>
      <span className="percent">90%</span>
    </div>
  </div>
</section>

</div>
  )
}

export default About
