import { useState } from "react";
import { FiStar } from "react-icons/fi";

function Contact() {
  const [sent, setSent] = useState(false);

  function submitForm(event) {
    event.preventDefault();
    setSent(true);
    event.currentTarget.reset();
  }

  return (
    <section className="section contact" id="contact">
      <div className="section-head">
        <p className="eyebrow">BOOK YOUR VISIT</p>
        <h2 className="section-title">Reserve Your Beauty Ritual</h2>
        <p className="section-subtitle">
          Fill in your details and our team will confirm your preferred appointment within 24 hours.
        </p>
      </div>

      <form className="booking-form" onSubmit={submitForm}>
        <div className="form-row">
          <label>FULL NAME<input required placeholder="Your name" /></label>
          <label>PHONE NUMBER<input required placeholder="+91 98765 43210" /></label>
        </div>

        <label>EMAIL ADDRESS<input required type="email" placeholder="you@email.com" /></label>

        <label>
          SELECT SERVICE
          <select required defaultValue="">
            <option value="" disabled>Choose a service...</option>
            <option>Hair Styling</option>
            <option>Bridal Makeup</option>
            <option>Facial & Skin Care</option>
            <option>Nail Art</option>
            <option>Hair Colour</option>
            <option>Spa Ritual</option>
          </select>
        </label>

        <div className="form-row">
          <label>PREFERRED DATE<input required type="date" /></label>
          <label>
            PREFERRED TIME
            <select required defaultValue="">
              <option value="" disabled>Select a time slot...</option>
              <option>10:00 AM</option>
              <option>12:00 PM</option>
              <option>3:00 PM</option>
              <option>5:00 PM</option>
            </select>
          </label>
        </div>

        <button className="primary-btn form-button" type="submit">
          <FiStar /> Book My Appointment
        </button>

        {sent && <p className="success-message">Thank you! Your appointment request has been received.</p>}
      </form>
    </section>
  );
}

export default Contact;