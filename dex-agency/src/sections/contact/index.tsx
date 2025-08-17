import "./index.scss";

const Contact = () => {
  return (
    <section className="contact" id="contact">
      <h2 className="title">Get In Touch</h2>
      <p className="subtitle">
        Have a project in mind or want to work with us? Drop a message and let’s
        make it happen.
      </p>

      <div className="contact-container">
        <form
          className="contact-form"
          action="https://getform.io/f/your-form-endpoint" 
          method="POST"
        >
          <input type="text" name="name" placeholder="Your Name" required />
          <input type="email" name="email" placeholder="Your Email" required />
          <textarea name="message" rows={5} placeholder="Your Message" required />
          <button type="submit">Send Message</button>
        </form>

        <div className="contact-info">
          <h3>Contact Details</h3>
          <p><strong>Email:</strong> hello@dfxagency.com</p>
          <p><strong>Phone:</strong> +234 800 123 4567</p>
          <p><strong>Address:</strong> 12 Victoria Island, Lagos, Nigeria</p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
