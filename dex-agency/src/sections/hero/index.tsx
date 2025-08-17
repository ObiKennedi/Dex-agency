import { useState, useEffect } from "react";
import "./index.scss";

const Hero = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const isMobile = window.innerWidth < 768;

  const mobileVideos = [
    "/videos/hero1.mp4",
    "/videos/hero2.mp4",
  ];

  const desktopGifs = [
    "/gifs/hero1.gif",
    "/gifs/hero2.gif",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % (isMobile ? mobileVideos.length : desktopGifs.length));
    }, 8000); 

    return () => clearInterval(interval);
  }, [desktopGifs.length, isMobile, mobileVideos.length]);

  return (
    <section className="hero">
      <div className="hero-bg">
        {isMobile ? (
          <video
            key={currentIndex}
            src={mobileVideos[currentIndex]}
            autoPlay
            loop
            muted
            playsInline
          />
        ) : (
          <img
            key={currentIndex}
            src={desktopGifs[currentIndex]}
            alt="Background"
          />
        )}
        <div className="overlay"></div>
      </div>

      <div className="hero-content">
        <h1>Welcome to <span>DEX Agency</span></h1>
        <p>Minimal. Bold. Creative.</p>
      </div>
    </section>
  );
};

export default Hero;
