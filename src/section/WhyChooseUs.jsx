import React from "react";

const WhyChooseUs = () => {
  const features = [
    {
      icon: "🚗",
      title: "Premium Cars",
      desc: "Luxury, sports, and economy vehicles to match your lifestyle.",
    },
    {
      icon: "💳",
      title: "Transparent Pricing",
      desc: "No hidden charges. Pay only what you see on screen.",
    },
    {
      icon: "⚡",
      title: "Instant Booking",
      desc: "Book your car in just a few clicks, anytime, anywhere.",
    },
    {
      icon: "🛡️",
      title: "Trusted Service",
      desc: "Well-maintained, insured cars for peace of mind.",
    },
  ];

  return (
    <section className="why-choose-us py-5 ">
      <div className="container text-center">
        <h2 className="fw-bold mb-3">
          Why <span className="highlight">Choose Us?</span>
        </h2>
        <p className="text-light mb-5">
          Drive with comfort, safety, and style — trusted by thousands of customers worldwide.
        </p>

        <div className="row g-4">
          {features.map((item, index) => (
            <div className="col-md-6 col-lg-3" key={index}>
              <div className="feature-card h-100 p-4 shadow-lg rounded-4">
                <div className="feature-icon mb-3">{item.icon}</div>
                <h5 className="fw-semibold">{item.title}</h5>
                <p className="text-light small">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
