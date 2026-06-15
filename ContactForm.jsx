import React, { useState } from "react";
import styled from "styled-components";
import { FaPaperPlane, FaPhone, FaEnvelope, FaLocationDot } from "react-icons/fa6";

export const ContactForm = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: ""
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle form submission logic here (e.g., Formspree, EmailJS, or backend API)
        alert("Thank you! Your message has been sent successfully.");
        setFormData({ name: "", email: "", subject: "", message: "" });
    };

    return (
        <ContactWrapper>
            <div className="contact--container">
                
                {/* --- LEFT SIDE: INFO CARDS --- */}
                <div className="info--panel">
                    <span className="sub-title">GET IN TOUCH</span>
                    <h1>LET'S TALK ABOUT YOUR FITNESS GOALS</h1>
                    <p className="desc-text">
                        Have questions about memberships, personal training, or group classes? Drop us a line and our expert team will get back to you within 24 hours.
                    </p>

                    <div className="info--list">
                        <div className="info--item">
                            <div className="icon--box"><FaPhone /></div>
                            <div>
                                <label>Call Us Directly</label>
                                <a href="tel:+12348005678">+1 (234) 800-5678</a>
                            </div>
                        </div>

                        <div className="info--item">
                            <div className="icon--box"><FaEnvelope /></div>
                            <div>
                                <label>Email Support</label>
                                <a href="mailto:support@mura.com">support@mura.com</a>
                            </div>
                        </div>

                        <div className="info--item">
                            <div className="icon--box"><FaLocationDot /></div>
                            <div>
                                <label>Main Headquarter</label>
                                <span>Rotonda Giuliano S.Blasco, Bergamo</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* --- RIGHT SIDE: INTERACTIVE FORM --- */}
                <div className="form--panel">
                    <form onSubmit={handleSubmit}>
                        <div className="input--grid">
                            <div className="input--group">
                                <label>Your Name</label>
                                <input 
                                    type="text" 
                                    name="name" 
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="John Doe" 
                                    required 
                                />
                            </div>

                            <div className="input--group">
                                <label>Email Address</label>
                                <input 
                                    type="email" 
                                    name="email" 
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="example@mail.com" 
                                    required 
                                />
                            </div>
                        </div>

                        <div className="input--group">
                            <label>Subject</label>
                            <input 
                                type="text" 
                                name="subject" 
                                value={formData.subject}
                                onChange={handleChange}
                                placeholder="How can we help you?" 
                                required 
                            />
                        </div>

                        <div className="input--group">
                            <label>Message</label>
                            <textarea 
                                name="message" 
                                rows="5" 
                                value={formData.message}
                                onChange={handleChange}
                                placeholder="Type your message here..." 
                                required 
                            ></textarea>
                        </div>

                        <button type="submit" className="submit--btn">
                            <span>Send Message</span>
                            <FaPaperPlane />
                        </button>
                    </form>
                </div>

            </div>
        </ContactWrapper>
    );
};

const ContactWrapper = styled.section`
  padding: 100px 0;
  background-color: #ffffff;
  font-family: 'Segoe UI', Roboto, sans-serif;
  box-sizing: border-box;

  .contact--container {
    width: 90%;
    max-width: 1200px;
    margin: 0 auto;
    display: grid;
    grid-template-columns: 1.1fr 1.3fr;
    gap: 80px;
    align-items: center;

    @media (max-width: 992px) {
      grid-template-columns: 1fr;
      gap: 50px;
    }
  }

  /* ==========================================
     --- LEFT COLUMN: TEXT & INFORMATION ---
     ========================================== */
  .info--panel {
    display: flex;
    flex-direction: column;

    .sub-title {
      color: #ff6b35; /* Orange signature accent color */
      font-size: 14px;
      font-weight: 700;
      letter-spacing: 2px;
      margin-bottom: 10px;
    }

    h1 {
      color: #111111;
      font-size: 42px;
      font-weight: 900;
      font-family: Impact, sans-serif;
      line-height: 1.1;
      letter-spacing: 0.5px;
      margin: 0 0 20px 0;

      @media (max-width: 576px) {
        font-size: 32px;
      }
    }

    .desc-text {
      font-size: 15px;
      line-height: 1.6;
      color: #666666;
      margin: 0 0 40px 0;
    }
  }

  .info--list {
    display: flex;
    flex-direction: column;
    gap: 25px;
  }

  .info--item {
    display: flex;
    align-items: center;
    gap: 20px;

    .icon--box {
      width: 50px;
      height: 50px;
      border-radius: 12px;
      background-color: #f8f9fa;
      color: #111111;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 18px;
      border: 1px solid #eeeeee;
    }

    div {
      display: flex;
      flex-direction: column;
      gap: 4px;

      label {
        font-size: 12px;
        text-transform: uppercase;
        color: #999999;
        font-weight: 700;
        letter-spacing: 0.5px;
      }

      a, span {
        font-size: 16px;
        color: #111111;
        font-weight: 600;
        text-decoration: none;
        transition: color 0.2s;
      }

      a:hover {
        color: #ff6b35;
      }
    }
  }

  /* ==========================================
     --- RIGHT COLUMN: MODERN FORM COMPONENT ---
     ========================================== */
  .form--panel {
    background-color: #ffffff;
    border: 1px solid #e0e0e0;
    padding: 45px;
    border-radius: 24px;
    box-shadow: 0 10px 35px rgba(0, 0, 0, 0.03);

    @media (max-width: 576px) {
      padding: 25px;
    }

    form {
      display: flex;
      flex-direction: column;
      gap: 24px;
    }
  }

  .input--grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;

    @media (max-width: 576px) {
      grid-template-columns: 1fr;
    }
  }

  .input--group {
    display: flex;
    flex-direction: column;
    gap: 8px;

    label {
      font-size: 14px;
      font-weight: 600;
      color: #333333;
    }

    input, textarea {
      width: 100%;
      padding: 14px 16px;
      border-radius: 12px;
      border: 1px solid #cccccc;
      background-color: #ffffff;
      color: #111111;
      font-size: 14px;
      font-family: inherit;
      box-sizing: border-box;
      transition: all 0.2s ease;

      &::placeholder {
        color: #aaaaaa;
      }

      &:focus {
        outline: none;
        border-color: #111111;
        box-shadow: 0 0 0 3px rgba(17, 17, 17, 0.05);
      }
    }

    textarea {
      resize: none;
    }
  }

  /* Interactive Form Action Trigger Button */
  .submit--btn {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    padding: 16px;
    border-radius: 12px;
    background-color: #111111;
    color: #ffffff;
    border: none;
    font-size: 15px;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.2s ease;
    margin-top: 10px;

    &:hover {
      background-color: #ff6b35; /* Orange transitions on mouse interaction */
      transform: translateY(-2px);
      box-shadow: 0 5px 15px rgba(255, 107, 53, 0.3);
    }

    &:active {
      transform: translateY(0);
    }
  }
`;

export default ContactForm;