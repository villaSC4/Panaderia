import React, { useState } from 'react';

export default function CustomerReviews() {
  const [reviews, setReviews] = useState([
    { id: 1, name: 'Carlos Celis', text: 'Buena Panadería 10/10' },
    { id: 2, name: 'Diego Cueva', text: '100% recomendado' },
    { id: 3, name: 'jose', text: 'Delicioso,buen servicio' }
  ]);


  const [name, setName] = useState('');
  const [text, setText] = useState('');


  const handleAddReview = (e) => {
    e.preventDefault(); 

    if (!name.trim() || !text.trim()) {
      alert('Por favor, completa ambos campos.');
      return;
    }

    const newReview = {
      id: Date.now(),
      name: name,
      text: text
    };

    setReviews([...reviews, newReview]);
    setName(''); 
    setText('');
  };


  const handleDeleteReview = (id) => {
    const updatedReviews = reviews.filter(review => review.id !== id);
    setReviews(updatedReviews);
  };

  return (
    <section className="reviews-section">
         <h2>Custommer Reviews</h2>
      
        <div className="reviews-container">
            <form onSubmit={handleAddReview} className="review-form">
                <input type="text"  placeholder="Your name..." value={name}onChange={(e) => setName(e.target.value)}/>
                <textarea  rows="2" placeholder="Reviews..." value={text}onChange={(e) => setText(e.target.value)}></textarea>
                <button type="submit">SEND</button>
            </form>

            {reviews.map((review) => (
            <div key={review.id} className="review-card">
                <button className="delete-btn" onClick={() => handleDeleteReview(review.id)}>×</button>
                <div>
                    <div className="stars">★★★★★</div>
                    <p>{review.text}</p>
                </div>
                <div className="review-author">{review.name}</div>
            </div>
            ))}
        </div>
    </section>
  );
}