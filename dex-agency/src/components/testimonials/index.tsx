import "./index.scss";

const testimonials = [
  {
    name: "Amaka Johnson",
    role: "Fashion Designer",
    text: "DFX Agency transformed my career. Their models are professional, elegant, and always leave a lasting impression.",
    image: "/images/test 1.jpg",
  },
  {
    name: "David Kim",
    role: "Creative Director",
    text: "Working with DFX has been seamless. They understand creative vision and always deliver beyond expectations.",
    image: "/images/test 1.jpg",
  },
  {
    name: "Sophia Martins",
    role: "Photographer",
    text: "The agency is filled with talent. Every photoshoot becomes a masterpiece with their models.",
    image: "/images/test 1.jpg",
  },
];

const Testimonials = () => {
  return (
    <section className="testimonials">
      <h2 className="title">What Our Clients Say</h2>
      <div className="testimonials-container">
        {testimonials.map((t, i) => (
          <div key={i} className="testimonial-card">
            <img src={t.image} alt={t.name} className="profile-img" />
            <p className="text">“{t.text}”</p>
            <h4 className="name">{t.name}</h4>
            <span className="role">{t.role}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
