import { Rocket, Palette, Globe } from "lucide-react"; // example icons
import "./index.scss";

const Features = () => {
  const features = [
    {
      icon: <Rocket size={32} />,
      title: "Fast & Reliable",
      text: "We build blazing fast websites and apps with smooth performance."
    },
    {
      icon: <Palette size={32} />,
      title: "Creative Design",
      text: "Minimal, modern, and bold visuals that stand out and match your brand."
    },
    {
      icon: <Globe size={32} />,
      title: "Global Reach",
      text: "Our solutions scale seamlessly, connecting you with the world."
    }
  ];

  return (
    <section className="features">
      <div className="container">
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;