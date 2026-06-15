import styled from "styled-components";
import { motion } from "framer-motion";

export const About = ({ triggerAnim }) => {
  // Parent Container ke Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.25,
      },
    },
  };

  // Children element animations
  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { type: "spring", stiffness: 60, damping: 12 } 
    },
  };

  // Center Image ki adaptive entrance (Responsive responsive transform handles)
  const centerImageVariants = {
    hidden: { opacity: 0, y: 100, x: "-50%" },
    visible: { 
      opacity: 1, 
      y: 0, 
      x: "-50%",
      transition: { duration: 0.8, ease: "easeOut" } 
    },
  };

  return (
    <Wrapper>
      <motion.div 
        className="hero--section"
        variants={containerVariants}
        initial="hidden"
        animate={triggerAnim ? "visible" : "hidden"}
      >
        
        {/* 1. BACKGROUND WATERMARK TEXT */}
        <motion.div 
          className="background--text"
          variants={{
            hidden: { opacity: 0, scale: 0.8, x: "-50%", y: "-50%" },
            visible: { opacity: 0.8, scale: 1, x: "-50%", y: "-50%", transition: { duration: 1 } }
          }}
        >
          FITNESS CLUB
        </motion.div>

        {/* 2. LEFT COLUMN */}
        <motion.div className="flex--grid--left" variants={itemVariants}>
          <h1>NO PAIN</h1> 
          <p>
            We believe that fitness is not just a destination;
            it's a journey. Our state-of-the-art facility is 
            designed to inspire and empower you to reach your health and wellness goals.
          </p>
          <button>Explore More</button>
          <img src='/images.jpg' alt="gym icon" className="left-icon" />
        </motion.div>

        {/* 3. CENTER BODYBUILDER IMAGE */}
        <motion.div className="center--image" variants={centerImageVariants}>
          <img src='/body.png' alt="bodybuilder" />
        </motion.div>

        {/* 4. RIGHT COLUMN */}
        <motion.div className="flex--grid--right" variants={itemVariants}>
          <h1>NO GAIN</h1>
          <div className="video-container">
            <video autoPlay muted loop playsInline>
              <source src="/fitness.mp4" type="video/mp4" />
            </video>
          </div>
        </motion.div>
          
      </motion.div>
    </Wrapper>
  );
};

const Wrapper = styled.section`
  position: relative;
  bottom : 40px;
  width: 98%; 
  margin: 40px auto; 
  min-height: 580px; /* fixed height ko min-height me convert kiya dynamic stretch ke liye */
  background-color: #e5e3e390; 
  border-radius: 24px;
  box-sizing: border-box;
  overflow: hidden; 

  .hero--section {
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 100%;
    padding: 60px 50px;
    position: relative;
    gap: 20px;

    /* --- TABLET LAYOUT BREAKPOINT --- */
    @media (max-width: 1024px) {
      padding: 40px 30px;
    }

    /* --- MOBILE STACKED LAYOUT BREAKPOINT --- */
    @media (max-width: 768px) {
      flex-direction: column;
      justify-content: flex-start;
      align-items: center;
      gap: 40px;
      padding: 40px 20px;
      text-align: center;
    }
  }

  /* Watermark background scale alignment */
  .background--text {
    position: absolute;
    top: 60%;
    left: 50%;
    font-size: 11vw; 
    font-weight: 900;
    font-family: Impact, sans-serif;
    color: rgba(253, 159, 17, 0.15); /* opacity optimize ki text readability ke liye */
    z-index: 0; 
    white-space: nowrap;
    letter-spacing: 4px;
    pointer-events: none; 

    @media (max-width: 768px) {
      font-size: 16vw; /* Choti screens par scalable size control */
      top: 35%;
    }
  }

  /* --- LEFT COLUMN CSS --- */
  .flex--grid--left {
    position : relative ;
    top: 30px ;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 20px;
    z-index: 2; 
    width: 35%;

    @media (max-width: 768px) {
      width: 100%;
      align-items: center;
    }
  }

  .flex--grid--left h1 {
    color: #111; 
    font-size: clamp(45px, 6vw, 80px); /* Responsive sizing tool */
    margin: 0;
    font-weight: 900;
    letter-spacing: 2px;
    font-family: Impact, sans-serif;
    line-height: 1;
  }

  .flex--grid--left p {
    color: #2c2929; 
    font-family: inherit; 
    font-size: 15px;
    line-height: 1.6;
    margin: 0;

    br {
      @media (max-width: 768px) {
        display: none; /* Mobiles par string format me wrap hoga break nahi */
      }
    }
  }
  
  .flex--grid--left button {
    height: 45px;
    width: 150px;
    background-color: #fd8308; 
    border-radius: 25px;
    color: #fff;
    border: none;
    font-size: 16px;
    font-weight: bold;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 0 4px 15px rgba(253, 131, 8, 0.3);

    &:hover {
      background-color: #e07204;
      transform: translateY(-2px);
    }
  }

  .left-icon {
    height: 50px;
    object-fit: contain;
    border-radius: 8px;
    margin-top: 20px;

    @media (max-width: 768px) {
      display: none; /* Mobile cluttering space optimization */
    }
  }

  /* --- CENTER CONTAINER RENDERING MANAGER --- */
  .center--image {
    position: absolute;
    bottom: 0; 
    left: 50%;
    z-index: 1; 
    height: 90%; 
    display: flex;
    align-items: flex-end;

    @media (max-width: 1024px) {

      height: 75%; /* Tablets par size wrap handles */

     
    }

    @media (max-width: 768px) {
      position: relative; /* Document structure content fallback flow */
      left: 76%;
      bottom : 40px ;
      height: 240px;
      margin: 20px 0;
    }
  }

  .center--image img {
   position : relative ;
   top : 132px ;
    height: 130%;
    object-fit: contain;
    filter: drop-shadow(0px 10px 20px rgba(0,0,0,0.15)); 
  }

  /* --- RIGHT COLUMN CSS --- */
  .flex--grid--right {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 20px;
    z-index: 2;
    width: 35%;
    text-align: right;

    @media (max-width: 768px) {
      width: 100%;
      align-items: center;
      text-align: center;
    }
  }

  .flex--grid--right h1 {
    position : relative ;
    top : 0px ;
    color: #100f0f; 
    font-size: clamp(45px, 6vw, 80px);
    margin: 0;
    font-weight: 900;
    letter-spacing: 2px;
    font-family: Impact, sans-serif;
    line-height: 1;

    @media (max-width: 768px) {
      margin-bottom: 10px;
    }
  }

  .video-container {
    position : relative ;
    top: 30px ;
    width: 250px;
    height: 160px;
    border-radius: 12px;
    overflow: hidden;
    box-shadow: 0 8px 25px rgba(0,0,0,0.15);
    border: 3px solid #fff;

    @media (max-width: 480px) {
      width: 100%;
      max-width: 280px;
      height: 180px;
    }
  }

  .video-container video {
    width: 100%;
    height: 100%;
    object-fit: cover; 
  }
`;

export default About;