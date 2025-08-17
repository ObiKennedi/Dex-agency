import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/swiper-bundle.css";
import "./index.scss";

const models = [
  {
    name: "Model One",
    description: "A confident and stylish personality ready for campaigns.",
    images: ["/images/image 1.jpg", "/images/image 2.jpg", "/images/image 3.jpeg"],
  },
  {
    name: "Model Two",
    description: "Graceful and versatile with a strong runway presence.",
    images: ["/images/image b1.jpeg", "/images/image b2.webp", "/images/image b3.webp"],
  },
  {
    name: "Model Three",
    description: "Creative and bold with editorial and fashion skills.",
    images: ["/images/image c1.jpeg", "/images/image c2.jpeg", "/images/image c3.jpeg"],
  },
  {
    name: "Model Four",
    description: "Dynamic and adaptable, perfect for commercial shoots.",
    images: ["/images/image d1.jpeg", "/images/image d2.jpeg", "/images/image d3.jpeg"],
  },
];

const Models = () => {
  return (
    <section className="models-section" id="models">
      <h2>Our Models</h2>
      <div className="models-grid">
        {models.map((model, index) => (
          <div className="model-card" key={index}>
            <Swiper
              modules={[Navigation, Pagination, Autoplay]}
              spaceBetween={10}
              slidesPerView={1}
              navigation
              pagination={{ clickable: true }}
              autoplay={{ delay: 3000 }}
              loop={true}
              className="model-swiper"
            >
              {model.images.map((src, idx) => (
                <SwiperSlide key={idx}>
                  <img src={src} alt={model.name} />
                </SwiperSlide>
              ))}
            </Swiper>
            <h3>{model.name}</h3>
            <p>{model.description}</p>
          </div>
        ))}
      </div>

      <div className="view-more">
        <button>View More Models</button>
      </div>
    </section>
  );
};

export default Models;
