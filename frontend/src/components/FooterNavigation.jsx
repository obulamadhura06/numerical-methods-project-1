// src/components/FooterNavigation.jsx
import React from "react";
import { Link, useLocation } from "react-router-dom";
import "./FooterNavigation.css"; // We'll style the buttons here

const FooterNavigation = () => {
  const location = useLocation();
  const currentPage = location.pathname;

  // Create buttons for Question 1–7
  const questionButtons = [];
  for (let i = 1; i <= 7; i++) {
    questionButtons.push(
      <Link
        key={i}
        to={`/question${i}`}
        className={`footer-btn ${currentPage === `/question${i}` ? "active" : ""}`}
      >
        Question {i}
      </Link>
    );
  }

  return (
    <div className="footer-nav">
      {questionButtons}
      <Link to="/" className="footer-btn home-btn">
        Home
      </Link>
    </div>
  );
};

export default FooterNavigation;
