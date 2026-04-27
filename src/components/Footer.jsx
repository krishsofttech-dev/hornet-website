import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-logo">
              <span className="logo-h">H</span>
              <span className="logo-text">ONDA HORNET</span>
            </div>
            <p className="footer-tagline">Power Reassembled.</p>
            <div className="red-line" />
            <p className="footer-desc">
              The CB350F Hornet — engineered for riders who refuse to compromise.
              Feel the road. Own the moment.
            </p>
          </div>

          <div className="footer-nav">
            <div className="footer-col">
              <h4>Explore</h4>
              <ul>
                <li><a href="#engine">Engine</a></li>
                <li><a href="#fuel">Fuel System</a></li>
                <li><a href="#cooling">Cooling</a></li>
                <li><a href="#gearbox">Gearbox</a></li>
                <li><a href="#brakes">Brakes</a></li>
                <li><a href="#suspension">Suspension</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Connect</h4>
              <ul>
                <li><a href="#">Book Test Ride</a></li>
                <li><a href="#">Find Dealer</a></li>
                <li><a href="#">Service</a></li>
                <li><a href="#">Accessories</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Honda</h4>
              <ul>
                <li><a href="#">About Honda</a></li>
                <li><a href="#">Motorcycles</a></li>
                <li><a href="#">News</a></li>
                <li><a href="#">Contact</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span className="footer-copy">
            © {new Date().getFullYear()} Honda Motor Co., Ltd. All rights reserved.
          </span>
          <span className="footer-mono">
            HORNET · CB350F · 184.4cc · 2024
          </span>
        </div>
      </div>

      {/* Large background text */}
      <div className="footer-bg-text" aria-hidden="true">HORNET</div>
    </footer>
  );
}
