import { FaMapMarkerAlt, FaEnvelope, FaPhoneAlt, FaPaperPlane } from "react-icons/fa";

export default function ContactPage() {
  const handleSubmit = (e) => {
    e.preventDefault();
    // Prevent standard submit reload for clean single page feel
    console.log("Contact form submitted.");
  };

  return (
    <section className="contact">
      <div className="contact-container">

        <div className="contact-info">
          <h2>Get in Touch</h2>
          <p>
            Have a question about our wood species, timber grades, or forest conservation programs? We'd love to hear from you.
          </p>

          <div className="info-box">
            <h4><FaMapMarkerAlt style={{ marginRight: "8px", verticalAlign: "middle" }} /> Head Office</h4>
            <p>Connaught Place, New Delhi, India</p>
          </div>

          <div className="info-box">
            <h4><FaEnvelope style={{ marginRight: "8px", verticalAlign: "middle" }} /> Email Us</h4>
            <p>hello@thecanopyconcept.com</p>
          </div>

          <div className="info-box">
            <h4><FaPhoneAlt style={{ marginRight: "8px", verticalAlign: "middle" }} /> Call Us</h4>
            <p>+91 98765 43210</p>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <h2>Send Message</h2>

          <input type="text" placeholder="Your Name" required />

          <input type="email" placeholder="Your Email" required />

          <input type="text" placeholder="Subject" required />

          <textarea
            rows="5"
            placeholder="Write your message here..."
            required
          ></textarea>

          <button type="submit">
            <FaPaperPlane style={{ marginRight: "8px", fontSize: "14px", verticalAlign: "middle" }} />
            Send Message
          </button>
        </form>

      </div>
    </section>
  );
}