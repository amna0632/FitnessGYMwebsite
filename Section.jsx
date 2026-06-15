import { useEffect } from "react"; // 1. useEffect import kiya
import styled from "styled-components";
import { FiArrowUpRight } from "react-icons/fi"; 
import AOS from "aos"; // 2. AOS library import ki
import "aos/dist/aos.css"; // 3. AOS CSS rules load kiye

export const Section = () => {

    // 4. Scroll trigger setup initialization
    useEffect(() => {
        AOS.init({
            duration: 1000, // Animation dynamic runtime speed (1 second)
            once: true,     // Animation scroll hone par sirf ek bar execute hogi
            offset: 120,    // Component viewport me thoda sa enter hote hi trigger hoga
        });
    }, []);

    return (
        <>
         <Wrapper>
            <div className="container">
                {/* Headers slow zoom entry fade block */}
                <div data-aos="fade-zoom-in" data-aos-easing="ease-in-back" data-aos-delay="100">
                    <p className="subtitle">CLASSES DESIGNED</p>
                    <h1 className="title">FOR YOU</h1>
                </div>

                {/* --- GRID CONTAINER --- */}
                <div className="grid--container">
                    
                    {/* CARD 1 (Personal Training) */}
                    {/* data-aos-delay control karta hai ke sequence wise cards load hon */}
                    <div className="card" data-aos="fade-up" data-aos-delay="100">
                        <div className="img-box">
                           <img src='/image2.png' alt="Personal Training"/>
                        </div>
                        <div className="card--footer">
                            <p>Personal Training</p>
                            <i><FiArrowUpRight /></i>
                        </div>
                    </div>

                    {/* CARD 2 (Outdoor Classes) */}
                    <div className="card shift-down" data-aos="fade-up" data-aos-delay="250">
                        <div className="img-box">
                           <img src='/images3.webp' alt="Outdoor Classes"/>
                        </div>
                        <div className="card--footer">
                            <p>Outdoor Classes</p>
                            <i><FiArrowUpRight /></i>
                        </div>
                    </div>

                    {/* CARD 3 (Digital Coaching) */}
                    <div className="card" data-aos="fade-up" data-aos-delay="400">
                        <div className="img-box">
                           <img src='/image4.png' alt="Digital Coaching"/>
                        </div>
                        <div className="card--footer">
                            <p>Digital Coaching</p>
                            <i><FiArrowUpRight /></i>
                        </div>
                    </div>

                    {/* CARD 4 (Group Training) */}
                    <div className="card shift-down" data-aos="fade-up" data-aos-delay="550">
                        <div className="img-box">
                           <img src='/image1.webp' alt="Group Training"/>
                        </div>
                        <div className="card--footer">
                            <p>Group Training</p>
                            <i><FiArrowUpRight /></i>
                        </div>
                    </div>

                </div>
            </div>
         </Wrapper>
        </>
    );
};

const Wrapper = styled.section`
  padding: 80px 0 140px 0; 
  background-color: #ffffff; 
  font-family: 'Segoe UI', Roboto, sans-serif;
  overflow: hidden; /* Important: Taake slide hotey waqt side scrollbars leak na hon */

  .container {
    width: 90%;
    max-width: 1200px;
    margin: 0 auto;
  }

  /* --- Typography --- */
  .subtitle {
    color: #666; 
    font-size: 14px;
    font-weight: 700;
    letter-spacing: 2px;
    margin: 0 0 5px 0;
  }

  .title {
    color: #000000; 
    font-size: 55px;
    font-weight: 900;
    font-family: Impact, sans-serif;
    letter-spacing: 1px;
    margin: 0 0 60px 0;
    text-transform: uppercase;
  }

  /* --- CSS GRID --- */
  .grid--container {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: 30px; 
    align-items: start;
  }

  /* --- CARD COMPONENT --- */
  .card {
    background-color: transparent; 
    display: flex;
    flex-direction: column;
    cursor: pointer;
  }

  /* Zigzag drop setup matching Dribbble viewport layouts */
  @media (min-width: 768px) {
    .card.shift-down {
      /* transform override default fallback structures ko trace karega safely */
      --shift-value: 50px;
      transform: translateY(var(--shift-value)); 
    }
  }

  .img-box {
    width: 100%;
    height: 320px; 
    border-radius: 24px; 
    overflow: hidden;
    background-color: #f5f5f5;
  }

  .img-box img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.6s cubic-bezier(0.25, 1, 0.5, 1); /* Inertial modern elastic snap zoom */
  }

  /* Combined hover trigger: Image scales up gently */
  .card:hover .img-box img {
    transform: scale(1.06);
  }

  /* --- CARD FOOTER --- */
  .card--footer {
    padding: 15px 5px; 
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 10px;
  }

  .card--footer p {
    color: #111;
    font-size: 16px;
    font-weight: 600;
    margin: 0;
  }

  .card--footer i {
    background-color: #ff6b35; 
    color: #fff;
    width: 32px;
    height: 32px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 16px;
    transition: background-color 0.3s ease, transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275); 
  }

  /* Hover micro-interaction: Button shifts background color and arrow tilts diagonally */
  .card:hover .card--footer i {
    background-color: #111111; /* Sleek black inversion matching global scheme */
    transform: rotate(45deg) scale(1.1); /* Smooth angular twist */
  }
`;

export default Section;