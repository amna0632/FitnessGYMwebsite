import styled from "styled-components";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaArrowUp } from "react-icons/fa6";

export const Footer = () => {
    // Smooth scroll back to top function
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <FooterWrapper>
            <div className="footer--container">
                
                {/* --- LEFT SECTION: BRANDING & LOGO --- */}
                <div className="footer--brand">
                    <div className="logo--box">
                        {/* Custom SVG icon reflecting the geometric 'M' brand shape from the screenshot */}
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M4 4L9 12L4 20H7.5L12 12.5L16.5 20H20L15 12L20 4H16.5L12 11.5L7.5 4H4Z" fill="#ff6b35"/>
                        </svg>
                        <h2>MURA</h2>
                    </div>
                    <p className="address">
                        Rotonda Giuliano S.Blasco<br />
                        veneto, 32332 Bergamo (vs)
                    </p>
                    <a href="mailto:info@mura.com" className="email--link">info@mura.com</a>
                    
                    {/* Tiny social icons row */}
                    <div className="social--icons">
                        <a href="#facebook" className="icon-circle"><FaFacebookF /></a>
                        <a href="#twitter" className="icon-circle"><FaTwitter /></a>
                        <a href="#instagram" className="icon-circle"><FaInstagram /></a>
                        <a href="#linkedin" className="icon-circle"><FaLinkedinIn /></a>
                    </div>
                </div>

                {/* --- CENTER LEFT SECTION: MENU LINKS --- */}
                <div className="footer--links">
                    <h3>Menu</h3>
                    <ul>
                        <li><a href="#home">Home</a></li>
                        <li><a href="#membership">Membership</a></li>
                        <li><a href="#about">About</a></li>
                        <li><a href="#blog">Blog</a></li>
                    </ul>
                </div>

                {/* --- CENTER RIGHT SECTION: QUICK LINKS --- */}
                <div className="footer--links">
                    <h3>Quick Links</h3>
                    <ul>
                        <li><a href="#login">Login</a></li>
                        <li><a href="#register">Register</a></li>
                        <li><a href="#contact">Contact Us</a></li>
                        <li><a href="#privacy">Privacy Policy</a></li>
                    </ul>
                </div>

                {/* --- RIGHT SECTION: OPERATIONAL HOURS & CTA --- */}
                <div className="footer--operational">
                    <h3>Operational</h3>
                    <p className="timing-detail">Every day: 6:00 – 22:00</p>
                    <p className="timing-detail">Sat - Sun: 8:00 – 20:00</p>
                    
                    <div className="schedule--block">
                        <span className="sub-tag">New Schedule?</span>
                        <a href="tel:+12348005678900" className="phone--number">+1 (234) 800-567-8900</a>
                    </div>
                </div>

            </div>

            {/* --- BOTTOM BAR: COPYRIGHT & SCROLL TO TOP --- */}
            <div className="footer--bottom">
                <p className="copyright">Copyright © MURA. All Rights Reserved.</p>
                <button className="scroll-top-btn" onClick={scrollToTop} aria-label="Scroll to top">
                    <FaArrowUp />
                </button>
            </div>
        </FooterWrapper>
    );
};

const FooterWrapper = styled.footer`
  background-color: #111111; /* Sharp dark layout background matching screenshot */
  color: #ffffff;
  padding: 70px 50px 30px 50px;
  border-radius: 32px 32px 0 0; /* Smooth elegant upper panel rounding */
  font-family: 'Segoe UI', Roboto, sans-serif;
  margin-top: -40px;
  box-sizing: border-box;

  @media (max-width: 768px) {
    padding: 50px 20px 20px 20px;
    border-radius: 24px 24px 0 0;
  }

  /* ==========================================
     --- MAIN LINKS LAYOUT GRID ---
     ========================================== */
  .footer--container {
    max-width: 1300px;
    margin: 0 auto;
    display: grid;
    grid-template-columns: 1.5fr 1fr 1fr 1.2fr; /* Perfect modular column layout ratios */
    gap: 50px;
    padding-bottom: 50px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.08); /* Sophisticated subtle line separation */

    @media (max-width: 992px) {
      grid-template-columns: repeat(2, 1fr); /* 2x2 cluster split for tablets */
      gap: 40px;
    }

    @media (max-width: 576px) {
      grid-template-columns: 1fr; /* Full clean stack flow on standard smartphones */
      gap: 35px;
    }
  }

  /* --- BRAND BLOCK (LEFT) --- */
  .footer--brand {
    display: flex;
    flex-direction: column;
    gap: 16px;

    .logo--box {
      display: flex;
      align-items: center;
      gap: 10px;

      h2 {
        font-family: 'Impact', sans-serif;
        font-size: 26px;
        letter-spacing: 1.5px;
        margin: 0;
        color: #ffffff;
      }
    }

    .address {
      font-size: 14px;
      line-height: 1.6;
      color: rgba(255, 255, 255, 0.6); /* Soft dimmed silver typographic color hierarchy */
      margin: 0;
    }

    .email--link {
      font-size: 14px;
      color: #ffffff;
      text-decoration: none;
      font-weight: 500;
      transition: color 0.2s ease;

      &:hover {
        color: #ff6b35;
      }
    }

    .social--icons {
      display: flex;
      gap: 10px;
      margin-top: 10px;

      .icon-circle {
        width: 32px;
        height: 32px;
        border-radius: 50%;
        border: 1px solid rgba(255, 255, 255, 0.2);
        color: rgba(255, 255, 255, 0.7);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 13px;
        text-decoration: none;
        transition: all 0.2s ease;

        &:hover {
          background-color: #ffffff;
          color: #111111;
          border-color: #ffffff;
          transform: translateY(-2px);
        }
      }
    }
  }

  /* --- MENU & QUICK LINKS COLUMNS --- */
  .footer--links {
    display: flex;
    flex-direction: column;
    gap: 20px;

    h3 {
      font-size: 14px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 1px;
      color: rgba(255, 255, 255, 0.4); /* Accent muted tone header label */
      margin: 0;
    }

    ul {
      list-style: none;
      padding: 0;
      margin: 0;
      display: flex;
      flex-direction: column;
      gap: 12px;

      li a {
        font-size: 14px;
        color: rgba(255, 255, 255, 0.8);
        text-decoration: none;
        font-weight: 500;
        transition: color 0.2s ease;

        &:hover {
          color: #ff6b35; /* Signature brand highlights on mouse hover actions */
        }
      }
    }
  }

  /* --- OPERATIONAL INFO COLUMN --- */
  .footer--operational {
    display: flex;
    flex-direction: column;
    gap: 15px;

    h3 {
      font-size: 14px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 1px;
      color: rgba(255, 255, 255, 0.4);
      margin: 0;
    }

    .timing-detail {
      font-size: 14px;
      color: rgba(255, 255, 255, 0.8);
      margin: 0;
    }

    .schedule--block {
      display: flex;
      flex-direction: column;
      gap: 4px;
      margin-top: 10px;

      .sub-tag {
        font-size: 12px;
        color: rgba(255, 255, 255, 0.4);
        font-weight: 600;
      }

      .phone--number {
        font-size: 16px;
        font-weight: 700;
        color: #ffffff;
        text-decoration: none;
        letter-spacing: 0.5px;
        transition: color 0.2s ease;

        &:hover {
          color: #ff6b35;
        }
      }
    }
  }

  /* ==========================================
     --- LOWER BOTTOM BAR SECTION ---
     ========================================== */
  .footer--bottom {
    max-width: 1300px;
    margin: 0 auto;
    padding-top: 30px;
    display: flex;
    justify-content: space-between;
    align-items: center;

    .copyright {
      font-size: 12px;
      color: rgba(255, 255, 255, 0.4);
      margin: 0;
    }

    /* Absolute circle white navigation anchor */
    .scroll-top-btn {
      width: 42px;
      height: 42px;
      border-radius: 50%;
      background-color: #ffffff;
      color: #111111;
      border: none;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      font-size: 14px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
      transition: transform 0.2s ease, background-color 0.2s ease;

      &:hover {
        background-color: #ff6b35;
        color: #ffffff;
        transform: translateY(-3px);
      }
    }
  }
`;

export default Footer;