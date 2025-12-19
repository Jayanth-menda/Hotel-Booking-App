import React from "react";
import '../css/SuccessfullComponent.css';

function SuccessfullComponent() {
    return(
        <div className="success-container">
            <h1>ROOM IS BOOKED SUCCESSFULLY</h1>
            <h2>THANK YOU VISIT AGAIN</h2>
            <button onClick={() => window.location.href = "/"}>BACK TO HOME</button>
        </div>
    );
}

export default SuccessfullComponent;
