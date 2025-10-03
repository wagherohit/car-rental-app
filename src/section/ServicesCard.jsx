import React from "react";

const ServicesCard = () => {
  const Data = [
    {
      img: "https://demo.bravisthemes.com/promotors/wp-content/uploads/2022/07/Icon-6b.png",
      tittle: "Break Repair",
      des: "You get used to your brakes. Brake pads and rotors wear out from the immense friction and heat they encounter. Air gets into brake lines.…",
    },
    {
      img: "https://demo.bravisthemes.com/promotors/wp-content/uploads/2022/07/Icon-5b.png",
      tittle: "Engine Repair",
      des: "The check engine usually indicates a need to replace one or more parts of your engine or exhaust system: the oxygen sensor, catalytic converter, mass…",
    },
    {
      img: "https://demo.bravisthemes.com/promotors/wp-content/uploads/2022/07/Icon-4b.png",
      tittle: "Tire Repair",
      des: "You need new tires, and you have questions. What type of tire do I really need? What do terms like “all-season” and “all-terrain” really mean?…",
    },
    {
      img: "https://demo.bravisthemes.com/promotors/wp-content/uploads/2022/07/Icon-3b.png",
      tittle: "Cooling System",
      des: "An overheated engine that leaves you stranded on the side of the road is a hassle. But overheating is one of many signs of trouble…",
    },
    {
      img: "https://demo.bravisthemes.com/promotors/wp-content/uploads/2022/07/Icon-2b.png",
      tittle: "Battery Repair",
      des: "Your vehicle just won’t start. You turn on the ignition, and all you get is the telltale clicking noise. Possibly followed by competing pronouncements of…",
    },
    {
      img: "https://demo.bravisthemes.com/promotors/wp-content/uploads/2022/07/Icon-1b.png",
      tittle: "Steering Repair",
      des: "Your steering and suspension systems work together to keep your tires on the pavement and your vehicle under control – until a power steering problem…",
    },
  ];

  return (
    <div className="container py-5">
      {/* Section Title */}
      <div className="row mb-5 text-center">
        <div className="col">
          <h6 className="text-uppercase text-secondary fw-bold">
            What We Offer
          </h6>
          <h1 className="fw-bold display-5">Our Services</h1>
          <p className="text-muted">
            Professional car services with modern technology and expert care.
          </p>
        </div>
      </div>

      {/* Cards */}
      <div className="row g-4">
        {Data.map((val, idx) => (
          <div className="col-md-4" key={idx}>
            <div
              className="card border-0 shadow-lg h-100 text-center p-4 service-card"
              style={{
                borderRadius: "20px",
                transition: "all 0.3s ease-in-out",
              }}
            >
              <div className="mb-3">
                <img
                  src={val.img}
                  alt={val.tittle}
                  className="img-fluid"
                  style={{ maxHeight: "80px" }}
                />
              </div>
              <div className="card-body">
                <h4 className="fw-bold text-uppercase">{val.tittle}</h4>
                <p className="text-muted">{val.des}</p>
              </div>
              <div className="mt-auto">
                <button className="btn btn-dark px-4 py-2 text-uppercase rounded-pill">
                  Details Service
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Extra hover effect via inline CSS */}
      <style>
        {`
          .service-card:hover {
            transform: translateY(-10px);
            box-shadow: 0 10px 25px rgba(0,0,0,0.15);
          }
        `}
      </style>
    </div>
  );
};

export default ServicesCard;
