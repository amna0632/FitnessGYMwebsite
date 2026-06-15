import { useState } from "react";
import styled from "styled-components";
// Cross (X) icon import kiya
import { IoClose } from "react-icons/io5"; 

export const LoginPage = ({ onClose }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onClose) onClose(); 
  };

  return (
    <Wrapper>
      <div className="login--pages">
        
        {/* CROSS ICON BUTTON */}
        <button className="close-btn" onClick={onClose} aria-label="Close Layout">
          <IoClose />
        </button>

        <div className="login-section">
          <img src="/logo.png" alt="logo" />
          <h4>RepZone</h4>
          <p>Welcome Back, Athlete!</p>
        </div>

        <form onSubmit={handleSubmit} className="form-container">
          <div className="input-group">
            <label>Username</label>
            <input
              className="input--text"
              type="text"
              placeholder="Enter your name"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input
              className="input--password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn-submit">
            Submit
          </button>
        </form>
      </div>
    </Wrapper>
  );
};

const Wrapper = styled.section`
  .login--pages {
    position: relative; /* Is se close button ko top-right par fix karne mein madad milegi */
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 40px;
    width: 400px;
    background-color: #111111;
    border-radius: 20px;
    box-shadow: 0px 15px 35px rgba(0, 0, 0, 0.5);
    border: 1px solid #222;
  }

  /* --- NEW: Close Cross Button CSS --- */
  .close-btn {
    position: absolute;
    top: 20px;
    right: 20px;
    background: transparent;
    border: none;
    color: #888; /* Shuru mein thora dim white hoga */
    font-size: 26px; /* Icon ka size */
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0;
    transition: all 0.2s ease;

    &:hover {
      color: #f37f0b; /* Hover karne par Orange ho jayega */
      transform: scale(1.1); /* Halka sa bara hoga */
    }
  }

  .login-section {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-bottom: 20px;
  }

  .login-section img {
    height: 80px;
    object-fit: contain;
    margin-bottom: 10px;
  }

  .login-section h4 {
    color: #ffffff;
    font-size: 28px;
    margin: 0;
  }

  .login-section p {
    color: #888;
    margin: 5px 0 0 0;
  }

  .form-container {
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 15px;
  }

  .input-group {
    display: flex;
    flex-direction: column;
    gap: 5px;
  }

  .input-group label {
    color: #ffffff;
    font-size: 14px;
  }

  .input--text, .input--password {
    width: 100%;
    height: 45px;
    padding: 0 15px;
    background-color: #1a1a1a;
    border: 1.5px solid #333;
    border-radius: 10px;
    color: #ffffff;
    box-sizing: border-box;

    &:focus {
      outline: none;
      border-color: #f37f0b;
    }
  }

  .btn-submit {
    width: 100%;
    height: 45px;
    background-color: #f37f0b;
    color: #ffffff;
    border: none;
    border-radius: 10px;
    font-weight: bold;
    cursor: pointer;
    margin-top: 10px;
  }
`;

export default LoginPage;