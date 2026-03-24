import React from "react";
import "./Gallery.css";

// ✅ Different image imports (add your real images here)
import img1 from "../../assets/labpic.png";
import img2 from "../../assets/doctorpic1.png";
import img3 from "../../assets/step1.png";
import img4 from "../../assets/step2.png";
import img5 from "../../assets/step3.png";
import img6 from "../../assets/step4.png";
import img7 from "../../assets/teampic.jpg";
import img8 from "../../assets/hospitalpic2.png";

const Gallery = () => {
  // ✅ Different images repeated to make ~200
  const images = Array(25)
    .fill([img1, img2, img3, img4, img5, img6, img7, img8])
    .flat();

  return (
    <>
      {/* ===== Top Banner Section ===== */}
      <section className="gallery-hero">
        <div className="overlay">
          <h1>This is a Gallery</h1>
          <p>Genome Lab Gallery</p>
        </div>
      </section>

      {/* ===== Masonry Grid Gallery ===== */}
      <section className="gallery-grid">
        {images.map((img, index) => (
          <div
            key={index}
            className={`gallery-item ${
              index % 7 === 0 ? "large" : "small"
            }`}
          >
            <img src={img} alt={`Gallery ${index + 1}`} />
          </div>
        ))}
      </section>
    </>
  );
};

export default Gallery;
