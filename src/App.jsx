import React from 'react';
import Header from './components/Header'; 
import BakersDelight from './components/BakersDelight';
import CustomerReviews from './components/CustomerReviews';
import './App.css';

function App() {
  return (
    <div className="bakery-landing">
      <Header />


      <section className="story-menu-section">
          <div className="text-block">
            <span className="cursive-text">Discover</span>
            <h3>OUR STORY</h3>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid voluptatem dolor earum accusamus suscipit.</p>
            <a href="#learn" className="section-link">LEARN MORE</a>
          </div>

        <div>
            <img src="/img/story-img.jpg" alt="Our Story" style={{ width: '300px', height: 'auto' }} />
        </div>
      </section>

  
      <div className="middle-banner" style={{ backgroundImage: "url('/img/tasteful-recipes.jpg')" }}>
        <span className="cursive-text">Always Fresh</span>
      </div>


      <section className="story-menu-section">
        <div className="menu-grid">
          <img src="/img/square-1.jpg" alt="Menu 1" />
          <img src="/img/square-2.jpg" alt="Menu 2" />
          <img src="/img/square-3.jpg" alt="Menu 3" />
          <img src="/img/square-4.jpg" alt="Menu 4" />
        </div>

        <div className="text-block">
          <span className="cursive-text">Explore</span>
          <h3>MENU</h3>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid voluptatem dolor earum accusamus suscipit.</p>
          <a href="#menu" className="section-link">SEE FULL MENU</a>
        </div>
      </section>

  
      <div className="middle-banner" style={{ backgroundImage: "url('/img/tasty.jpg')" }}>
        <span className="cursive-text">Everything Tasty</span>
      </div>


      <BakersDelight />
      <CustomerReviews />

    </div>
  );
}

export default App;