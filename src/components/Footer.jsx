import { Link } from "react-router-dom";
import "./footer.css";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <nav className="footer-links" >
          <Link to="/">Home</Link>
          <Link to="/media">Media</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </nav>

        <div className="brand-copy">
          <h3>TizeStreaming</h3>
          <p>&copy; 2026 TizeStreaming. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;