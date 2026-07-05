import {
  FiScissors,
  FiInstagram,
  FiFacebook,
  FiTwitter,
  FiMapPin,
  FiPhone,
  FiMail,
  FiClock,
} from "react-icons/fi";

function Footer() {
  const goTo = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="#home" className="footer-logo" onClick={() => goTo("home")}>
              <FiScissors />
              <span>Veloura</span>
            </a>

            <p>
              A sanctuary of beauty and calm in the heart of the city.
              Elevating your natural radiance since 2014.
            </p>

            <div className="social-links">
              <a href="#instagram" aria-label="Instagram">
                <FiInstagram />
              </a>
              <a href="#facebook" aria-label="Facebook">
                <FiFacebook />
              </a>
              <a href="#twitter" aria-label="Twitter">
                <FiTwitter />
              </a>
            </div>
          </div>

          <div className="footer-links">
            <h4>QUICK LINKS</h4>

            <button onClick={() => goTo("home")}>Home</button>
            <button onClick={() => goTo("about")}>About Us</button>
            <button onClick={() => goTo("services")}>Services</button>
            <button onClick={() => goTo("gallery")}>Gallery</button>
            <button onClick={() => goTo("pricing")}>Pricing</button>
            <button onClick={() => goTo("contact")}>Contact</button>
          </div>

          <div className="footer-contact">
            <h4>CONTACT</h4>

            <p>
              <FiMapPin />
              <span>Mutharasanallur, Trichy</span>
            </p>

            <p>
              <FiPhone />
              <span>+91 98765 43210</span>
            </p>

            <p>
              <FiMail />
              <span>hello@velourabeauty.com</span>
            </p>

            <p>
              <FiClock />
              <span>Mon–Sat: 9:00 AM – 7:00 PM</span>
            </p>
          </div>

          <div className="footer-find">
            <h4>FIND US</h4>

            <div className="location-box">
              <FiMapPin />
              <span>Mutharasanallur, Trichy</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 Veloura Beauty Studio. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;