import { useState } from "react";
import styled from "styled-components";
import { FaChevronLeft, FaChevronRight, FaQuoteRight } from "react-icons/fa6";

export const Describtion = () => {
    // Current index track karne ke liye state (0 matlab pehle do cards, 1 matlab agle cards)
    const [currentIndex, setCurrentIndex] = useState(0);

    // Total steps kitne hain (Hamaray paas 3 cards hain aur screen par ek waqt mein 2 dikhte hain, to total 2 views banenge)
    const totalSteps = 2; 

    const handleNext = () => {
        if (currentIndex < totalSteps - 1) {
            setCurrentIndex(currentIndex + 1);
        }
    };

    const handlePrev = () => {
        if (currentIndex > 0) {
            setCurrentIndex(currentIndex - 1);
        }
    };

    return (
        <>
        <Wrapper>
            <div className="container">
                
                {/* --- LEFT SIDE: HEADER & BUBBLE IMAGES --- */}
                <div className="reviews--left">
                    <p className="sub-title">REVIEWS</p>
                    <h1>FROM YOU</h1>
                    
                    <div className="avatar--group">
                        <div className="avatar circle-1"><img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200" alt="user1"/></div>
                        <div className="avatar circle-2"><img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200" alt="user2"/></div>
                        <div className="avatar circle-3"><img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200" alt="user3"/></div>
                        <div className="avatar circle-4"><img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200" alt="user4"/></div>
                    </div>
                </div>

                {/* --- RIGHT SIDE: SLIDER CARDS --- */}
                <div className="reviews--right">
                    
                    {/* Slider window jiske andar cards move honge */}
                    <div className="slider--window">
                        <div 
                            className="slider--wrapper" 
                            style={{ transform: `translateX(-${currentIndex * 50}%)` }}
                        >
                            
                            {/* Card 1: Emily H. */}
                            <div className="review--card">
                                <div className="card--header">
                                    <h3>Emily H.</h3>
                                    <span className="quote-icon"><FaQuoteRight /></span>
                                </div>
                                <p>
                                  I've been a member of MURA for over a year, and I can't imagine my fitness routine without it. The group classes are my favorite — they're challenging, fun, and led by enthusiastic instructors.
                                </p>
                            </div>

                            {/* Card 2: Alexandra T. */}
                            <div className="review--card">
                                <div className="card--header">
                                    <h3>Alexandra T.</h3>
                                    <span className="quote-icon"><FaQuoteRight /></span>
                                </div>
                                <p>
                                  Joining MURA was the best decision I made for my fitness journey. The trainers are so supportive and knowledgeable. The community here is incredible, making every workout enjoyable.
                                </p>
                            </div>

                            {/* Card 3: Jessica M. */}
                            <div className="review--card">
                                <div className="card--header">
                                    <h3>Jessica M.</h3>
                                    <span className="quote-icon"><FaQuoteRight /></span>
                                </div>
                                <p>
                                  The facility is top-notch and always clean. But what truly sets MURA apart is the positive energy of the staff and other members. It feels like a second family here!
                                </p>
                            </div>


                               {/* Card 3: Jessica M. */}
                            <div className="review--card">
                                <div className="card--header">
                                    <h3>Jessica M.</h3>
                                    <span className="quote-icon"><FaQuoteRight /></span>
                                </div>
                                <p>
                                  The facility is top-notch and always clean. But what truly sets MURA apart is the positive energy of the staff and other members. It feels like a second family here!
                                </p>
                            </div>

                              <div className="review--card">
                                <div className="card--header">
                                    <h3>Alexandra T.</h3>
                                    <span className="quote-icon"><FaQuoteRight /></span>
                                </div>
                                <p>
                                  Joining MURA was the best decision I made for my fitness journey. The trainers are so supportive and knowledgeable. The community here is incredible, making every workout enjoyable.
                                </p>
                            </div>

                        </div>
                    </div>

                    {/* Navigation Buttons with click handlers */}
                    <div className="slider--navigation">
                        <button 
                            className={`nav-btn ${currentIndex === 0 ? "disabled" : ""}`} 
                            onClick={handlePrev}
                            disabled={currentIndex === 0}
                        >
                            <FaChevronLeft />
                        </button>
                        <button 
                            className={`nav-btn ${currentIndex === totalSteps - 1 ? "disabled" : "active"}`} 
                            onClick={handleNext}
                            disabled={currentIndex === totalSteps - 1}
                        >
                            <FaChevronRight />
                        </button>
                    </div>
                </div>

            </div>
        </Wrapper>
        </>
    )
}

const Wrapper = styled.section`
  padding: 100px 0;
  background-color: #ffffff;
  font-family: 'Segoe UI', Roboto, sans-serif;
  overflow: hidden;

  .container {
    width: 90%;
    max-width: 1200px;
    margin: 0 auto;
    display: grid;
    grid-template-columns: 400px 1fr;
    gap: 60px;
    align-items: flex-start;

    @media (max-width: 992px) {
      grid-template-columns: 1fr;
      gap: 40px;
    }
  }

  /* --- LEFT COLUMN --- */
  .reviews--left {
    display: flex;
    flex-direction: column;
  }

  .reviews--left .sub-title {
    color: #666666;
    font-size: 14px;
    font-weight: 700;
    letter-spacing: 2px;
    margin: 0 0 5px 0;
  }

  .reviews--left h1 {
    color: #111111;
    font-size: 48px;
    font-weight: 900;
    font-family: Impact, sans-serif;
    letter-spacing: 1px;
    margin: 0 0 40px 0;
    line-height: 1.1;
  }

  .avatar--group {
    position: relative;
    width: 280px;
    height: 250px;
    margin-top: 20px;

    @media (max-width: 992px) {
      margin: 0 auto 30px auto;
    }
  }

  .avatar {
    position: absolute;
    border-radius: 50%;
    overflow: hidden;
    background-color: #eee;
    box-shadow: 0 8px 25px rgba(0,0,0,0.08);
    
    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }

  .circle-1 { width: 90px; height: 90px; top: 10px; left: 10px; }
  .circle-2 { width: 70px; height: 70px; top: 20px; left: 120px; }
  .circle-3 { width: 100px; height: 100px; top: 100px; left: 60px; }
  .circle-4 { width: 65px; height: 65px; top: 120px; left: 180px; }

  /* --- RIGHT COLUMN (SLIDER LOGIC) --- */
  .reviews--right {
    display: flex;
    flex-direction: column;
    gap: 30px;
    width: 100%;
    overflow: hidden; /* Taki extra cards hide rahain */
  }

  /* Container jo cards ki window banta hai */
  .slider--window {
    width: 100%;
    overflow: hidden;
  }

  /* Main strip jo translateX se move karegi */
  .slider--wrapper {
    display: flex;
    gap: 25px;
    width: 200%; /* Strip ko lamba rakha hai taake extra cards horizontal line me rahain */
    transition: transform 0.5s cubic-bezier(0.25, 1, 0.5, 1); /* Premium smooth slide physics */
    
    @media (max-width: 768px) {
      width: 300%; /* Mobile par layout calculation auto adjust handles */
    }
  }

  /* Testimonial Cards */
  .review--card {
    width: calc(50% - 12.5px); /* Har card exact aadhi window ka size lega gap minus karke */
    border: 1px solid #e0e0e0;
    border-radius: 20px;
    padding: 35px 30px;
    background-color: #ffffff;
    display: flex;
    flex-direction: column;
    gap: 15px;
    box-sizing: border-box;

    @media (max-width: 768px) {
      width: 100%; /* Mobile par single card view */
    }
  }

  .card--header {
    display: flex;
    justify-content: space-between;
    align-items: center;

    h3 {
      margin: 0;
      font-size: 18px;
      font-weight: 700;
      color: #111111;
    }

    .quote-icon {
      color: #ff6b35;
      font-size: 20px;
      opacity: 0.8;
      display: flex;
      align-items: center;
    }
  }

  .review--card p {
    margin: 0;
    font-size: 14px;
    line-height: 1.6;
    color: #555555;
    font-weight: 500;
  }

  /* --- ARROW NAVIGATION --- */
  .slider--navigation {
    display: flex;
    gap: 12px;
    margin-top: 10px;

    @media (max-width: 992px) {
      justify-content: center;
    }
  }

  .nav-btn {
    width: 44px;
    height: 44px;
    border-radius: 50%;
    border: 1px solid #dddddd;
    background-color: #ffffff;
    color: #111111;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    font-size: 14px;
    transition: all 0.2s ease;

    &:hover:not(:disabled) {
      background-color: #111111;
      color: #ffffff;
      border-color: #111111;
    }
  }

  /* Active/Normal state for right arrow */
  .nav-btn.active {
    background-color: #111111;
    color: #ffffff;
    border-color: #111111;
  }

  /* Disabled state (jaise pehle card par back arrow disabled hoga) */
  .nav-btn:disabled {
    opacity: 0.3;
    cursor: not-allowed;
    background-color: #ffffff;
    color: #111111;
    border-color: #dddddd;
  }
`;

export default Describtion;