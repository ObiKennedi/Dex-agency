import { useEffect, useRef } from "react";
import gsap from "gsap";
import "./index.scss";

const AboutSection = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const textRef = useRef<HTMLDivElement | null>(null);
  const imageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(textRef.current, {
        opacity: 0,
        x: -100,
        duration: 1,
        scrollTrigger: {
          trigger: textRef.current,
          start: "top 80%",
        },
      });

      gsap.from(imageRef.current, {
        opacity: 0,
        x: 100,
        duration: 1,
        delay: 0.2,
        scrollTrigger: {
          trigger: imageRef.current,
          start: "top 80%",
        },
      });

      gsap.from(".about-stats .stat", {
        opacity: 0,
        y: 50,
        stagger: 0.2,
        duration: 1,
        scrollTrigger: {
          trigger: ".about-stats",
          start: "top 85%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="about" ref={sectionRef} id="about">
      <div className="about-content">
        <div className="about-text" ref={textRef}>
          <h2>About Us</h2>
          <p>
            At <strong>DEX Agency</strong>, we redefine modern modeling with
            creativity, diversity, and innovation. Our models bring unique
            personality and style, representing a new wave in fashion and
            branding.
          </p>
          <p>
            We collaborate with forward-thinking brands to craft unforgettable
            campaigns that stand out and inspire.
          </p>
        </div>

        <div className="about-image" ref={imageRef}>
          <img src="/logos/dex-agency-full.png" alt="About Dex Agency" />
        </div>
      </div>

      <div className="about-stats">
        <div className="stat">
          <h3>8+</h3>
          <p>Professional Models</p>
        </div>
        <div className="stat">
          <h3>20+</h3>
          <p>Successful Campaigns</p>
        </div>
        <div className="stat">
          <h3>5+</h3>
          <p>Years Experience</p>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
