import React from 'react';
import './BakersDelight.css'; 

export default function BakersDelight() {
  return (
    <section className="bakers-section">

        <div className="bakers-content">
            <span className="cursive-text">Baker's</span>
            <h3 className="bakers-title">DELIGHT</h3>
            <p className="bakers-description">Lorem ipsum dolor sit amet consectetur adipisicing elit. Adipisci voluptatum dolor earum accusamus suscipit. Officia atque vitae excepturi deserunt nihil?</p>
            <a href="#reservation" className="bakers-link">MAKE A RESERVATION</a>
        </div>

   
        <div className="bakers-gallery">
            <img src="/img/bakers-delight-1.jpg" alt="Delight 1" className="bakers-img" />
            <img src="/img/bakers-delight-2.jpg" alt="Delight 2" className="bakers-img"/>
        </div>

    </section>
  );
}