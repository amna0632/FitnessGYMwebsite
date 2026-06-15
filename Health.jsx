import { useState, useEffect } from "react"; // 1. useEffect import kiya
import styled from "styled-components";
import { FaArrowDown, FaXmark } from "react-icons/fa6";
import AOS from "aos"; // 2. AOS library import ki
import "aos/dist/aos.css"; // 3. AOS ki CSS import ki

export const Health = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedPlan, setSelectedPlan] = useState("");

    // 4. Scroll animation initialize karne ke liye useEffect lagaya
    useEffect(() => {
        AOS.init({
            duration: 1000, // Animation ki speed (1 second)
            once: true,     // Animation sirf ek baar chalegi jab user pehli dafa scroll karega
            offset: 100,    // Jab component screen se 100px upar aayega tab animation start hogi
        });
    }, []);

    const openFormHandler = (planName) => {
        setSelectedPlan(planName);
        setIsOpen(true);
    };

    const closeFormHandler = () => {
        setIsOpen(false);
    };

    return (
        <>
         <Wrapper>
            <div className="container">
                <div className="Health--section">
                    
                    {/* --- HEADER PART --- */}
                    <div className="section--header">
                        <div className="health-part" data-aos="fade-right">
                            <p>Personal Training</p>
                            <i><FaArrowDown /></i>
                        </div>

                        <div className="section-right" data-aos="fade-left">
                            <p className="sub-title">PRICING PLAN</p>
                            <h1>JOIN TODAY</h1>
                        </div>
                    </div>

                    {/* --- CARDS GRID SECTION --- */}
                    <div className="cards--grid">
                        
                        {/* Card 1: One Day Pass */}
                        {/* 5. data-aos="fade-up" aur dynamic delay set kiya taake cards ek ek karke aayein */}
                        <div className="cart-style" data-aos="fade-up" data-aos-delay="100" onClick={() => openFormHandler("ONE DAY PASS")}>
                            <div className="radio-circle"></div>
                            <h1>ONE DAY PASS</h1>
                            <h5>$15/Per Day</h5>
                            <p>
                              Whether you're visiting us on business or are just taking your personal fitness one day at a time, we'd like to invite you to experience all that we have to offer. You are always welcome!
                            </p>
                        </div>

                        {/* Card 2: Monthly Pass */}
                        <div className="cart-style active" data-aos="fade-up" data-aos-delay="200" onClick={() => openFormHandler("MONTHLY PASS")}>
                            <div className="radio-circle-active"></div>
                            <h1>MONTHLY PASS</h1>
                            <h5>$90/Per Month</h5>
                            <p>
                              Our monthly membership helps you to keep your fitness goals on track without a commitment of any kind, while still enjoying all of the premium amenities that our gym has to offer.
                            </p>
                        </div>

                        {/* Card 3: Yearly Pass */}
                        <div className="cart-style" data-aos="fade-up" data-aos-delay="300" onClick={() => openFormHandler("YEARLY PASS")}>
                            <div className="radio-circle"></div>
                            <h1>YEARLY PASS</h1>
                            <h5>$59/Per Month</h5>
                            <p>
                              With a 1-year commitment, we offer a monthly membership for only $59. When you pre-purchase a complete year individual membership, you get 2 months extension.
                            </p>
                            <button className="order-btn">Order Now</button>
                        </div>

                    </div>

                </div>
            </div>

            {/* --- BACKDROP BACKGROUND --- */}
            {isOpen && <div className="backdrop" onClick={closeFormHandler}></div>}

            {/* --- SIDE SLIDING FORM DRAWER --- */}
            <div className={`side--drawer ${isOpen ? "open" : ""}`}>
                <div className="drawer--header">
                    <h2>Checkout Plan</h2>
                    <button className="close-btn" onClick={closeFormHandler}><FaXmark /></button>
                </div>
                
                <div className="drawer--body">
                    <div className="selected-plan-badge">
                        Selected: <strong>{selectedPlan}</strong>
                    </div>

                    <form onSubmit={(e) => e.preventDefault()}>
                        <div className="input-field">
                            <label>Full Name</label>
                            <input type="text" placeholder="Enter your full name" required />
                        </div>
                        <div className="input-field">
                            <label>Email Address</label>
                            <input type="email" placeholder="name@example.com" required />
                        </div>
                        <div className="input-field">
                            <label>Phone Number</label>
                            <input type="tel" placeholder="+92 300 1234567" required />
                        </div>
                        <button type="submit" className="submit-btn">Proceed to Payment</button>
                    </form>
                </div>
            </div>

         </Wrapper>
        </>
    )
}

const Wrapper = styled.section`
  padding: 60px 0;
  background-color: #ffffff;
  font-family: 'Segoe UI', Roboto, sans-serif;
  position: relative;
  overflow: hidden; /* Important: Taake slide animations ke waqt horizontal scrollbar na aaye */

  .container {
    width: 98%;
    margin: 0 auto;
  }

  /* --- MAIN ORANGE CONTAINER --- */
  .Health--section {
    background-color: #ff6b35; 
    border-radius: 24px;
    padding: 50px;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    gap: 40px;

    @media (max-width: 768px) {
      padding: 30px 20px;
    }
  }

  /* --- HEADER LAYOUT --- */
  .section--header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;

    @media (max-width: 768px) {
      flex-direction: column-reverse;
      gap: 20px;
      text-align: center;
    }
  }

  .health-part {
    background-color: #ffffff;
    padding: 10px 20px;
    border-radius: 30px;
    display: flex;
    align-items: center;
    gap: 12px;
    box-shadow: 0 4px 15px rgba(0,0,0,0.05);
    cursor: pointer;
  }

  .health-part p {
    margin: 0;
    color: #111;
    font-size: 14px;
    font-weight: 600;
  }

  .health-part i {
    color: #111;
    font-size: 12px;
    display: flex;
    align-items: center;
  }

  .section-right {
    text-align: right;
    
    @media (max-width: 768px) {
      text-align: center;
    }
  }

  .section-right .sub-title {
    color: rgba(255, 255, 255, 0.8);
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 2px;
    margin: 0 0 5px 0;
  }

  .section-right h1 {
    color: #ffffff;
    font-size: 45px;
    font-weight: 900;
    font-family: Impact, sans-serif;
    letter-spacing: 1px;
    margin: 0;
  }

  /* --- CARDS GRID ARRANGEMENT --- */
  .cards--grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 25px;
    align-items: stretch;
  }

  /* --- CARDS BASE CSS --- */
  .cart-style {
    border: 1px solid rgba(255, 255, 255, 0.4);
    border-radius: 20px;
    padding: 35px 25px;
    display: flex;
    flex-direction: column;
    position: relative;
    box-sizing: border-box;
    color: #ffffff;
    cursor: pointer;
    transition: transform 0.3s ease, background-color 0.3s ease, color 0.3s ease;

    &:hover {
      transform: translateY(-5px);
    }
  }

  .cart-style h1 {
    font-family: Impact, sans-serif;
    font-size: 26px;
    letter-spacing: 1px;
    margin: 0 0 20px 0;
  }

  .cart-style h5 {
    font-size: 20px;
    font-weight: 700;
    margin: 0 0 15px 0;
  }

  .cart-style p {
    font-size: 14px;
    line-height: 1.6;
    color: rgba(255, 255, 255, 0.9);
    margin: 0;
  }

  .radio-circle {
    width: 24px;
    height: 24px;
    border: 2px solid rgba(255, 255, 255, 0.7);
    border-radius: 50%;
    margin-bottom: 25px;
  }

  /* --- ACTIVE CARD STYLE --- */
  .cart-style.active {
    background-color: #ffffff;
    border: none;
    color: #111111;
    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.15);
  }

  .cart-style.active p {
    color: #555555;
  }

  .radio-circle-active {
    width: 24px;
    height: 24px;
    border: 2px solid #ff6b35;
    border-radius: 50%;
    margin-bottom: 25px;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;

    &::after {
      content: '';
      width: 12px;
      height: 12px;
      background-color: #ff6b35;
      border-radius: 50%;
    }
  }

  .order-btn {
    position: absolute;
    bottom: 25px;
    right: 25px;
    background-color: #ffffff;
    color: #111111;
    border: none;
    padding: 8px 16px;
    border-radius: 20px;
    font-size: 12px;
    font-weight: 700;
    cursor: pointer;
  }

  /* --- SIDE DRAWER & BACKDROP STYLES --- */
  .backdrop {
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    background-color: rgba(0, 0, 0, 0.4);
    backdrop-filter: blur(4px);
    z-index: 100;
  }

  .side--drawer {
    position: fixed;
    top: 0;
    right: -450px;
    width: 420px;
    max-width: 100%;
    height: 100vh;
    background-color: #ffffff;
    box-shadow: -10px 0 30px rgba(0, 0, 0, 0.1);
    z-index: 101;
    transition: right 0.4s cubic-bezier(0.16, 1, 0.3, 1);
    padding: 40px 30px;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    gap: 30px;

    &.open {
      right: 0;
    }
  }

  .drawer--header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #eee;
    padding-bottom: 15px;

    h2 {
      margin: 0;
      font-size: 24px;
      font-weight: 800;
      color: #111;
    }

    .close-btn {
      background: none;
      border: none;
      font-size: 22px;
      cursor: pointer;
      color: #666;
      display: flex;
      align-items: center;
      transition: color 0.2s;

      &:hover {
        color: #ff6b35;
      }
    }
  }

  .selected-plan-badge {
    background-color: rgba(247, 107, 53, 0.1);
    color: #ff6b35;
    padding: 12px;
    border-radius: 10px;
    font-size: 14px;
    margin-bottom: 25px;
  }

  form {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  .input-field {
    display: flex;
    flex-direction: column;
    gap: 8px;

    label {
      font-size: 13px;
      font-weight: 700;
      color: #333;
      text-transform: uppercase;
    }

    input {
      padding: 14px;
      border: 1px solid #ddd;
      border-radius: 10px;
      font-size: 15px;
      outline: none;
      transition: border-color 0.2s;

      &:focus {
        border-color: #ff6b35;
      }
    }
  }

  .submit-btn {
    background-color: #111111;
    color: #ffffff;
    border: none;
    padding: 16px;
    font-size: 16px;
    font-weight: 600;
    border-radius: 12px;
    cursor: pointer;
    margin-top: 10px;
    transition: background-color 0.2s, transform 0.2s;

    &:hover {
      background-color: #ff6b35;
      transform: translateY(-1px);
    }
  }
`;

export default Health;