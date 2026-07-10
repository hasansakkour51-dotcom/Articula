import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Footer.css";
import logo from "../../../assets/images/logo.png";
import { BsApple } from "react-icons/bs";
import { BsGooglePlay } from "react-icons/bs";
import { FooterColumns } from "../../data/footerServices.js";
import { SocialIcons } from "../../data/footerServices.js";

import { BsFacebook, BsTwitter, BsLinkedin, BsInstagram } from "react-icons/bs";
const iconsMap = {
  facebook: <BsFacebook />,
  twitter: <BsTwitter />,
  linkedin: <BsLinkedin />,
  instagram: <BsInstagram />,
};
function Footer() {
  return (
    <footer className="bg-purple text-light pt-5">
      <div className="container">
        <div className="row gy-4 align-items-start gap-md-4 gap-lg-0">
          {/* Logo + description */}
          <div className="col-12 col-md-4">
            <div className="d-flex align-items-center mb-3">
              <span className="logo-feather me-2" aria-hidden="true">
                🪶
              </span>
              <h4 className="m-0 fw-bold d-flex align-items-center">
                <img src={logo} alt="Company Logo" className="logo-img me-2" />
              </h4>
            </div>
            <p className="text mb-3">
              Aliquam finibus ligula est, nec pulvinar elit convallis nec. Donec
              mattis odio et...
            </p>
            <div className="socialIcons d-flex align-items-center gap-2">
              {SocialIcons.map((item) => (
                <a
                  key={item.id}
                  href={item.link}
                  className="text-light social-link d-flex justify-content-center align-items-center"
                  aria-label={item.label}
                >
                  {iconsMap[item.icon]}{" "}
                </a>
              ))}
            </div>
          </div>

          {FooterColumns.map((col, idx) => (
            <div key={idx} className="col-6 col-md-2">
              <h6 className="text-uppercase mb-3">{col.title}</h6>
              <ul className="listUnstyled text-muted">
                {col.links.map((link, i) => (
                  <li key={i}>
                    <a href="#" className="footer-link">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Download Our App */}
          <div className="col-12 col-lg-2 col-md-4">
            <h6 className="text-uppercase mb-3">Download Our App</h6>
            <div className="btns d-flex flex-column gap-3">
              <a
                href="#"
                className="storeBtn btn btn-light d-flex align-items-center gap-2"
              >
                <BsApple size={32} color="#000000" />
                <div className="text d-flex gap-1 align-items-center">
                  <small>Download on the</small>
                  <span>App Store</span>
                </div>
              </a>

              <a
                href="#"
                className="storeBtn btn btn-light d-flex align-items-center gap-2"
              >
                <BsGooglePlay size={32} color="#34A853" />
                <div className="text d-flex gap-1 align-items-center">
                  <small>Get it on</small>
                  <span>Google Play</span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom strip */}
      <div className="bg-beige text-dark mt-4">
        <div className="container">
          <div className="pFooter py-3 text-center small">
            © 2025 - All rights reserved
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
