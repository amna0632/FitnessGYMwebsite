import { useEffect, useState } from 'react'
import styled from 'styled-components'
import Home from "./Home"; 
import { motion } from "framer-motion";

export const LoadingPage = () => {
    const [loading, setLoading] = useState(0);
    const [showHome, setShowHome] = useState(false);
    const [isFinished, setIsFinished] = useState(false); 

    useEffect(() => {
        const timer = setInterval(() => {
            setLoading((pre) => {
                if (pre >= 100) {
                    clearInterval(timer);
                    setIsFinished(true); 
                    
                    setTimeout(() => {
                        setShowHome(true);
                    }, 800); 

                    return 100;
                }
                return pre + 1;
            });
        }, 30); 

        return () => clearInterval(timer);
    }, []);

    if (showHome) {
        // FIX: Yahan se startOnLogin pass kiya taake Home page ko pata chale loading ke baad aaya hai
        return <Home startOnLogin={true} />;
    }

    return (
        <Wrapper>
            <div className='loader'>
                <motion.div 
                    className="upper-content"
                    animate={{ 
                        y: isFinished ? -60 : 0, 
                        opacity: isFinished ? 0 : 1 
                    }}
                    transition={{ duration: 0.6, ease: "easeInOut" }}
                >
                    <h1>
                        {loading}<span>%</span>
                    </h1>
                    
                    <div className='progress-bar'>
                        <div
                            className='progress'
                            style={{ width: `${loading}%` }}
                        ></div>
                    </div>
                </motion.div>
                
                <motion.div 
                    className="lower-content"
                    animate={{ 
                        y: isFinished ? 40 : 0, 
                        opacity: isFinished ? 0 : 1 
                    }}
                    transition={{ duration: 0.6, ease: "easeInOut" }}
                >
                    <p>WELCOME TO GYM FITNESS</p>
                    <h5>AMNA KHANUM</h5>
                </motion.div>
            </div>
        </Wrapper>
    );
};

const Wrapper = styled.section`
  .loader {
    height: 100vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    background: black;
    overflow: hidden; 
    position: relative;
    padding: 0 20px;
    box-sizing: border-box;
  }

  .upper-content {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-bottom: 40px; 
    width: 100%;
  }

  .lower-content {
    text-align: center;
    display: flex;
    flex-direction: column;
    gap: 15px; 
    width: 100%;
  }

  .loader h1 {
    color: white;
    font-size: clamp(80px, 12vw, 170px); 
    margin: 0;
    line-height: 1;
    display: flex;
    align-items: baseline;
  }

  .loader span {
    font-size: clamp(30px, 4vw, 57px); 
    color: #e17911;
    margin-left: 5px;
  }

  .loader p {
    color: #f0ede9;
    margin: 0;
    letter-spacing: clamp(2px, 0.4vw, 4px); 
    font-size: clamp(12px, 1.2vw, 16px);
  }

  .loader h5 {
    color: #e17911;
    margin: 0;
    letter-spacing: clamp(3px, 0.5vw, 5px);
    font-size: clamp(11px, 1.1vw, 14px);
  }

  .progress-bar {
    width: 90%; 
    max-width: 490px; 
    height: 3px;
    background: #222;
    border-radius: 10px;
    margin-top: 20px;
    overflow: hidden;
  }

  .progress {
    height: 100%;
    background: #e17911;
    border-radius: 10px;
    transition: width 0.1s linear;
  }
`;

export default LoadingPage;