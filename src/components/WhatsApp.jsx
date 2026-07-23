import { FaWhatsapp } from "react-icons/fa";
import "./../styles/WhatsApp.css";

function WhatsApp() {
  return (
    <a
      href="https://wa.me/918149698970"
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-btn"
      title="Chat on WhatsApp"
    >
      <FaWhatsapp />
    </a>
  );
}

export default WhatsApp;