import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Service.css"; // custom styles
import ServicePage from "../section/ServicePage";
import ServicesCard from "../section/ServicesCard";

const services = [
  {
    icon: "🚘",
    title: "Self-Drive Cars",
    desc: "Enjoy complete freedom with our well-maintained self-drive cars.",
  },
  {
    icon: "👨‍✈️",
    title: "Chauffeur Service",
    desc: "Relax and travel in style with our professional drivers.",
  },
  {
    icon: "🏝️",
    title: "Outstation Trips",
    desc: "Comfortable and reliable rentals for long-distance travel.",
  },
  {
    icon: "💼",
    title: "Corporate Rentals",
    desc: "Flexible packages designed for business and corporate clients.",
  },
  {
    icon: "📦",
    title: "Airport Pickup & Drop",
    desc: "On-time airport transfers with premium cars.",
  },
  {
    icon: "🛠️",
    title: "24/7 Roadside Assistance",
    desc: "We’re always here for you with quick assistance anytime.",
  },
];

const Service = () => {
  return (
   <>
   <ServicePage/>
   <ServicesCard/>
   </>
  );
};

export default Service;
