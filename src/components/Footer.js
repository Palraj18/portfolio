import "../styles/Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-line"></div>

      <p className="footer-main">
        © {new Date().getFullYear()} Zetsu. All rights reserved.
      </p>

      <p className="footer-sub">
        All content, designs, code, and visuals on this website are protected.
        Unauthorized use, reproduction, or distribution without prior written
        permission is strictly prohibited.
      </p>
    </footer>
  );
}

export default Footer;
