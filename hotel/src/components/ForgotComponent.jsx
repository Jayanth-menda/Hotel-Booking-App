import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import "../css/ForgotComponent.css";
import { useNavigate } from "react-router-dom";
function ForgotComponent() {
  const navigate=useNavigate();
  const [email, setEmail] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [enteredOtp, setEnteredOtp] = useState("");

  const handleSendOtp = () => {
    if (!email) {
      alert(" Please enter your email address");
      return;
    }
    const generatedOtp = Math.floor(100000 + Math.random() * 900000);
    setOtp(generatedOtp);

    const templateParams = {
      to_email: email,
      otp: generatedOtp,
    };

    emailjs
      .send("service_8qaoatc", "template_mavm6nb", templateParams, "h3YVqweQ0sj_JCxVo")
      .then(() => {
        alert(" OTP sent to your email!");
        setOtpSent(true);
      })
      .catch((err) => {
        console.error("EmailJS Error:", err);
        alert(" Error sending OTP. Please try again.");
      });
  };

  const handleVerifyOtp = () => {
    if (enteredOtp === otp.toString()) {
      alert(" OTP Verified Successfully!");
      navigate('/reset', { state: { email } });
    } else {
      alert("Invalid OTP. Please try again.");
    }
  };

  return (
    <div className="forgotcomponent">
      <h2>Forgot Password</h2>

      <input
        type="email"
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      {!otpSent ? (
        <button onClick={handleSendOtp}>Send OTP</button>
      ) : (
        <>
          <input
            type="text"
            placeholder="Enter OTP"
            value={enteredOtp}
            onChange={(e) => setEnteredOtp(e.target.value)}
          />
          <button onClick={handleVerifyOtp}>Verify OTP</button>
        </>
      )}
    </div>
  );
}

export default ForgotComponent;
