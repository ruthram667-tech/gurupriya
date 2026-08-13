import React from 'react';

export default function Dashboard() {
  return (
    <div className="glass-card animate-fade-in photo-dashboard" style={{ marginTop: '2rem' }}>
      <h1 style={{ color: 'var(--rose-gold)', fontSize: '3rem', marginBottom: '1rem' }}>Just Us ❤️</h1>
      <p style={{ fontSize: '1.2rem', textAlign: 'center', maxWidth: '600px', lineHeight: '1.6', fontFamily: "'Outfit', sans-serif" }}>
        She is my favorite sister, and the one and only sister I have. 
        Even though we don't share blood and only met in college, 
        our bond is unbreakable. This space is dedicated to us.
      </p>
      
      <div style={{ position: 'relative', marginTop: '3rem', marginBottom: '2rem' }}>
        <img 
          src="/photo1.jpg" 
          alt="Us together" 
          className="photo-frame"
          style={{ maxHeight: '60vh', objectFit: 'cover' }}
        />
        <div style={{ 
          position: 'absolute', 
          bottom: '-20px', 
          right: '-20px', 
          background: 'linear-gradient(135deg, var(--rose-gold), #d4919a)', 
          color: 'white', 
          padding: '1rem', 
          borderRadius: '50%',
          width: '90px',
          height: '90px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: 'bold',
          textAlign: 'center',
          boxShadow: '0 6px 15px rgba(183, 110, 121, 0.4)',
          fontFamily: "'Playfair Display', serif",
          fontSize: '1.2rem'
        }}>
          Forever
        </div>
      </div>
    </div>
  );
}
