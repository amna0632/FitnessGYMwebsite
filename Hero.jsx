import { useEffect } from "react"; 
import styled from "styled-components";
import AOS from "aos"; 
import "aos/dist/aos.css"; 

export const Hero = () => {
    
    useEffect(() => {
        AOS.init({
            duration: 1000, 
            once: true,     
            offset: 50,     
        });
    }, []);

    return (
        <>
        <Wrapper>
            <div className="hero--section">
                
                {/* RIGHT SECTION (TEXT CONTENT) */}
                <div className="right--section" data-aos="fade-right">
                    <h3>ARE YOU LOOKING FOR A MENTOR ?</h3>
                    <h1>COACHES</h1>
                    <p className="desktop-text">
                        Our team of certified and experienced is dedicated to helping you<br/> 
                        achieve your fitness goals. whether you're looking to build muscle, lose<br/>
                        weight, or improve overall health, our trainers will create a personalized<br/>
                        plan to guide you every step of the way. 
                    </p>
                    {/* Mobile screens par hardcoded text breaks (<br/>) hata kar dynamic clean flow ke liye */}
                    <p className="mobile-text">
                        Our team of certified and experienced is dedicated to helping you achieve your fitness goals. whether you're looking to build muscle, lose weight, or improve overall health, our trainers will create a personalized plan to guide you every step of the way.
                    </p>
                    <button className="btn">Explore More</button>
                </div>

                {/* LEFT SECTION (IMAGES & VIDEO CONTAINER) */}
                <div className="left--section">
                    <div className="img-box" data-aos="fade-up" data-aos-delay="100">
                        <img src='/image5.webp' alt="Coaches" />
                    </div>
                    <div className="video-box" data-aos="fade-up" data-aos-delay="300">
                        <video autoPlay muted loop playsInline>
                            <source src="/pushup.mp4" type="video/mp4" />
                        </video>
                    </div>
                </div>

            </div>
        </Wrapper>
        </>
    )
}

const Wrapper = styled.section`
  padding: 80px 0;
  background-color: #f7f5f5; 
  font-family: 'Segoe UI', Roboto, sans-serif;
  overflow: hidden; 

  .hero--section {
    width: 90%;
    max-width: 1200px;
    margin: 0 auto;
    display: flex;
    flex-direction: row-reverse; 
    justify-content: space-between;
    align-items: center;
    gap: 50px;

    /* --- TABLET VIEW TRANSITION --- */
    @media (max-width: 1024px) {
      gap: 30px;
    }

    /* --- MOBILE STACK VIEW --- */
    @media (max-width: 992px) {
      flex-direction: column; /* Text upar aayega, images niche jayengi */
      gap: 45px;
      text-align: center;
    }
  }

  /* ==========================================
     --- LEFT COLUMN: IMAGES & VIDEO CARDS ---
     ========================================== */
  .left--section {
    flex: 1;
    display: flex;
    align-items: flex-end;
    gap: 20px;
    width: 100%;
    position: relative;

    @media (max-width: 576px) {
      gap: 12px; /* Choti screens par gaps balance karne ke liye */
    }
  }

  .left--section .img-box {
    width: 60%;
    height: 450px;
    border-radius: 24px;
    overflow: hidden;
    background-color: #f5f5f5;

    @media (max-width: 768px) {
      height: 350px;
    }
    @media (max-width: 480px) {
      height: 280px;
    }
  }

  .left--section .img-box img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .left--section .video-box {
    width: 40%;
    height: 320px;
    border-radius: 24px;
    overflow: hidden;
    background-color: #000;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);

    @media (max-width: 768px) {
      height: 240px;
    }
    @media (max-width: 480px) {
      height: 190px;
    }
  }

  .left--section .video-box video {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  /* ==========================================
     --- RIGHT COLUMN: TEXT CONTENT CORE ---
     ========================================== */
  .right--section {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: flex-start;

    /* Absolute offsets responsive design me break hotay hain, isliye flex default fallback lagaya */
    @media (max-width: 992px) {
      align-items: center; /* Mobile layout par auto center content layout */
    }
  }

  .right--section h3 {
    color: #666;
    font-size: 14px;
    font-weight: 700;
    letter-spacing: 1.5px;
    margin: 0 0 10px 0;

    @media (max-width: 576px) {
      font-size: 12px;
    }
  }

  .right--section h1 {
    color: #000000;
    font-size: 65px;
    font-weight: 900;
    font-family: Impact, sans-serif;
    letter-spacing: 2px;
    margin: 0 0 25px 0;
    line-height: 1;

    @media (max-width: 1200px) {
      font-size: 52px;
    }
    @media (max-width: 576px) {
      font-size: 40px;
      margin-bottom: 15px;
    }
  }

  .right--section p {
    color: #444;
    font-size: 15px;
    line-height: 1.7;
    margin: 0 0 35px 0;

    @media (max-width: 576px) {
      font-size: 14px;
      margin-bottom: 25px;
    }
  }

  /* Responsive dynamic line-breaks handler */
  .desktop-text {
    display: block;
    @media (max-width: 992px) { display: none; }
  }
  
  .mobile-text {
    display: none;
    @media (max-width: 992px) { display: block; }
  }

  .btn {
    height: 48px;
    padding: 0 35px;
    background-color: #000000; 
    color: #ffffff;
    border-radius: 25px;
    border: none;
    font-size: 15px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.15);

    &:hover {
      background-color: #ff6b35; 
      transform: translateY(-2px);
    }
    
    @media (max-width: 576px) {
      height: 44px;
      padding: 0 30px;
      font-size: 14px;
    }
  }
`;

export default Hero;