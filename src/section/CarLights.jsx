import React, { useState } from "react";

const CarLights = () => {
  const [hover, setHover] = useState(false);

  return (
   <>

   <div className="container-fluid bg-dark p-5">
    <div className="row">
       
      <div
      style={{
        position: "relative",
        width: "800px", // same as your car width
        margin: "auto",
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      {/* Base Car */}
      <img
        src="carlightname.png"
        alt="car"
        style={{ width: "100%", display: "block" }}
      />

      {/* Left Headlight */}
      <img
        src="carlight.png"
        alt="left-light"
        style={{
          position: "absolute",
          top: "0px",   // adjust Y (up/down)
          left: "-75px",  // adjust X (left/right)
          width: "100%", // resize
          opacity: hover ? 1 : 0,
          transition: "opacity 0.4s ease-in-out",
          pointerEvents: "none",
        }}
      />

      {/* Right Headlight */}
      <img
        src="carlight1.png"
        alt="right-light"
        style={{
          position: "absolute",
          top: "0px",   // same Y as left
          right: "-76px", // adjust X for right side
          width: "100%",
          opacity: hover ? 1 : 0,
          transition: "opacity 0.4s ease-in-out",
          pointerEvents: "none",
        }}
      />
    </div>

    </div>
   </div>
   
   
   </>
  );
};

export default CarLights;
