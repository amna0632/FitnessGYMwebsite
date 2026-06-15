import { useState } from "react";
import styled from "styled-components";
import { CgProfile } from "react-icons/cg";
import { FaBars, FaXmark } from "react-icons/fa6"; 
import LoginPage from "./LoginPage";
import About from "./About"; 
import Section from "./Section";
import Hero from "./Hero";
import Health from "./Health";
import Describtion from "./Describtion";
import ContactForm from "./ContactForm"; 
import Footer from "./Footer";

export const Home = ({ startOnLogin = false }) => {
  const [showLogin, setShowLogin] = useState(startOnLogin); 
  const [showContact, setShowContact] = useState(false);
  const [isNavOpen, setIsNavOpen] = useState(false); 

  const isBackgroundBlurred = showLogin || showContact;

  return (
    <>
      <Wrapper isBlurred={isBackgroundBlurred}>
        
        {/* ---- NAVBAR SECTION ---- */}
        <div className="nav--item">
          
          {/* LEFT: Contact & Profile */}
          <div className="nav-left-space">
            <div className="nav-contact" onClick={() => setShowContact(true)}>
              <p>Contact Us</p>
            </div>
            <div className="nav-login" onClick={() => setShowLogin(true)}>
              <i><CgProfile /></i>
            </div>
          </div>

          {/* CENTER: Logo Branding */}
          <div className="nav-logo-center">
            <h5>RepZone</h5>
          </div>

          {/* RIGHT: Desktop Navigation Links */}
          <div className="nav-list">
            <ul>
              {nav_item.map((curElem, index) => (
                <li key={index}>{curElem.name}</li>
              ))}
            </ul>
          </div>

          {/* HAMBURGER BUTTON */}
          <button className="hamburger-btn" onClick={() => setIsNavOpen(true)}>
            <FaBars />
          </button>
        </div>

        {/* ---- MOBILE SLIDE-IN SIDEBAR DRAWER ---- */}
        {isNavOpen && <div className="nav-backdrop" onClick={() => setIsNavOpen(false)}></div>}
        <MobileDrawer className={isNavOpen ? "open" : ""}>
          <div className="drawer-header">
            <h5>RepZone</h5>
            <button className="close-btn" onClick={() => setIsNavOpen(false)}>
              <FaXmark />
            </button>
          </div>
          <ul className="mobile-nav-links">
            {nav_item.map((curElem, index) => (
              <li key={index} onClick={() => setIsNavOpen(false)}>{curElem.name}</li>
            ))}
          </ul>
        </MobileDrawer>

        {/* Sections flow */}
        <About triggerAnim={!showLogin} />
        <Section/>
        <Hero/>
        <Health/>
        <Describtion/>
        <Footer />
        
      </Wrapper>

      {/* --- LOGIN POPUP LAYER --- */}
      {showLogin && (
        <ModalOverlay onClick={() => setShowLogin(false)}>
          <div className="modal-login-box" onClick={(e) => e.stopPropagation()}>
            <LoginPage onClose={() => setShowLogin(false)} />
          </div>
        </ModalOverlay>
      )}

      {/* --- CONTACT FORM POPUP LAYER --- */}
      {showContact && (
        <ModalOverlay onClick={() => setShowContact(false)}>
          <div className="modal-content-box" onClick={(e) => e.stopPropagation()}>
            <button className="close-contact-btn" onClick={() => setShowContact(false)}>&times;</button>
            <ContactForm />
          </div>
        </ModalOverlay>
      )}
    </>
  );
};

const Wrapper = styled.section`
  filter: ${(props) => (props.isBlurred ? "blur(8px)" : "none")};
  transition: filter 0.3s ease;
  min-height: 100vh;
  background-color: #fff;
  display: flex;
  flex-direction: column;

  .nav--item {
    height: 80px;
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 40px;
    box-sizing: border-box;
    position: relative;

    @media (max-width: 768px) {
      padding: 0 20px;
    }
  }

  .nav-left-space { 
    width: 250px; 
    display: flex; 
    align-items: center; 
    gap: 15px; 

    @media (max-width: 768px) {
      width: auto; 
    }
  }
  
  .nav-contact { height: 40px; width: 100px; background-color: #000; color: #fff; border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 14px; cursor: pointer; }
  .nav-login { height: 40px; width: 40px; background-color: #f37f0b; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; cursor: pointer; }
  
  /* --- FIX: Logo Center section and H5 Responsive behavior --- */
  .nav-logo-center { 
    display: flex; 
    align-items: center; 
    gap: 10px; 

    @media (max-width: 768px) {
      position: absolute;
      left: 50%;
      transform: translateX(-50%);
    }

    h5 {
      position: relative;
      left: 30px;
      color: #000;
      margin: 0;
      font-size: 24px;

      /* Yeh query mobile par h5 ko mukammal gayab kar degi */
      @media (max-width: 768px) {
        display: none; 
      }
    }
  }
  
  .nav-logo-center img { height: 60px; object-fit: contain; }
  
  .nav-list { 
    width: 250px; 

    @media (max-width: 768px) {
      display: none; 
    }
  }
  .nav-list ul { display: flex; gap: 20px; align-items: center; justify-content: flex-end; padding: 0; margin: 0; }
  .nav-list li { list-style: none; color: #000; font-weight: 500; cursor: pointer; }

  .hamburger-btn {
    display: none;
    background: none;
    border: none;
    font-size: 24px;
    color: #111;
    cursor: pointer;

    @media (max-width: 768px) {
      display: flex;
      align-items: center;
    }
  }

  .nav-backdrop {
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    background: rgba(0, 0, 0, 0.3);
    backdrop-filter: blur(2px);
    z-index: 999;
  }
`;

const MobileDrawer = styled.div`
  position: fixed;
  top: 0;
  right: -300px;
  width: 280px;
  height: 100vh;
  background-color: #ffffff;
  box-shadow: -5px 0 25px rgba(0,0,0,0.15);
  z-index: 1000;
  display: flex;
  flex-direction: column;
  padding: 30px 20px;
  box-sizing: border-box;
  transition: right 0.4s cubic-bezier(0.16, 1, 0.3, 1);

  &.open {
    right: 0; 
  }

  .drawer-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #f0f0f0;
    padding-bottom: 15px;
    margin-bottom: 25px;

    h5 {
      margin: 0;
      font-size: 22px;
      font-weight: 800;
      color: #ff6b35;
    }

    .close-btn {
      background: none;
      border: none;
      font-size: 22px;
      color: #333;
      cursor: pointer;
      display: flex;
      align-items: center;
      
      &:hover {
        color: #ff6b35;
      }
    }
  }

  .mobile-nav-links {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 20px;

    li {
      font-size: 18px;
      font-weight: 600;
      color: #111;
      padding: 10px 5px;
      border-bottom: 1px solid #fafafa;
      cursor: pointer;
      transition: color 0.2s;

      &:hover {
        color: #ff6b35;
        padding-left: 10px; 
      }
    }
  }
`;

const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100vh;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
  padding: 20px;
  box-sizing: border-box;

  .modal-login-box {
    position: relative;
    max-width: 400px;
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .modal-content-box {
    position: relative;
    background: #fff;
    border-radius: 24px;
    max-width: 1100px;
    width: 100%;
    max-height: 90vh;
    overflow-y: auto;
    box-shadow: 0 20px 60px rgba(0,0,0,0.3);
  }

  .close-contact-btn {
    position: absolute;
    top: 20px;
    right: 25px;
    background: #111;
    color: #fff;
    border: none;
    width: 35px;
    height: 35px;
    border-radius: 50%;
    font-size: 22px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 10;
    transition: background 0.2s;

    &:hover {
      background: #ff6b35;
    }
  }
`;

const nav_item = [
  { label: "home", name: "Home" },
  { label: "membership", name: "Membership" },
  { label: "about", name: "About" },
  { label: "Blog", name: "Blog" },
];

export default Home;