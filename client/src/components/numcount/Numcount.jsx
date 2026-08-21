import { useState } from 'react';
import "./numcount.scss";
import CountUp from "react-countup";
import lineImage from '../../assets/line.png';

const Numcount = () => {
  const donationCards = [
    { 
      amount: 501, 
      title: "Feed a Hungry Child", 
      description: "किसी बच्चे की थाली भरें",
      link: 'https://u.payu.in/EJq8BmMxO50X' 
    },
    { 
      amount: 1001, 
      title: "Feed a Family", 
      description: "एक परिवार को भोजन दें",
      link: 'https://u.payu.in/hIUnZ42u9eDZ' 
    },
    { 
      amount: 2500, 
      title: "Feed Street Children", 
      description: " कई भूखों तक भोजन पहुँचाएँ",
      link: 'https://u.payu.in/qJd8OmsxM6bM' 
    },
    { 
      amount: 5001, 
      title: "Support Elderly Meals", 
      description: " बुजुर्गों की भूख मिटाएँ",
      link: 'https://u.payu.in/VIFnG4TudeON' 
    },
    { 
      amount: 10001, 
      title: " Monthly Meal Support", 
      description: "हर दिन भोजन उपलब्ध कराएँ",
      link: 'https://u.payu.in/mIgR9fL22m7Q' 
    },
    { 
      amount: 25000, 
      title: " Hunger Relief Champion", 
      description: " सैकड़ों लोगों तक भोजन",
      link: 'https://u.payu.in/zrxSfyOLVt3h'
    }
  ];

  return (
    <section className="numcount-section">
      {/* Impact Stats Section */}
      <div className="impact-section">
        <div className="impact-header">
          <h2 className="impact-title">Our Growing Impact</h2>
          <img src={lineImage} alt="Line" className="title-line" />
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <h3 className="stat-number">
              <CountUp start={0} end={14000} duration={3} separator="," />+
            </h3>
            <p className="stat-label">Children Educated</p>
          </div>

          <div className="stat-card">
            <h3 className="stat-number">
              <CountUp start={0} end={8000000} duration={3} separator="," />+
            </h3>
            <p className="stat-label">Meals Served</p>
          </div>

          <div className="stat-card">
            <h3 className="stat-number">
              <CountUp start={0} end={8000} duration={3} separator="," />+
            </h3>
            <p className="stat-label">Families Supported</p>
          </div>

          <div className="stat-card">
            <h3 className="stat-number">
              <CountUp start={0} end={1000} duration={3} separator="," />+
            </h3>
            <p className="stat-label">Villages Reached</p>
          </div>
        </div>
      </div>

      {/* Donation Section */}
      <div className="donation-section">
        <div className="donation-header">
          <h2 className="hindi-text">आपका छोटा सा सहयोग, बड़ा परिवर्तन ला सकता है</h2>
          <img src={lineImage} alt="Line" className="hindi-line" />
          <p className="english-text">"भूख किसी का इंतज़ार नहीं करती।</p>
        </div>

        <div className="donation-grid">
          {donationCards.map((card, index) => (
            <div key={index} className="donation-card">
              <h3 className="donation-amount">₹{card.amount}</h3>
              <h4 className="donation-title">{card.title}</h4>
              <p className="donation-description">{card.description}</p>
              <a 
                href={card.link} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="donate-btn"
              >
                Donate Now
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Numcount;
