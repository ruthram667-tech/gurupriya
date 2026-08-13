import React, { useState, useEffect } from 'react';

export default function Home() {
  return (
    <div className="glass-card animate-fade-in" style={{ textAlign: 'center', marginTop: '4rem' }}>
      <h1 style={{ fontSize: '4rem', color: 'var(--rose-gold)', marginBottom: '1rem' }}>
        Happy Birthday, Gurupriya!
      </h1>
      <p style={{ fontSize: '1.5rem', marginBottom: '3rem' }}>
        Wishing you a day filled with love, joy, and beautiful memories.
      </p>
      
      <div style={{ display: 'inline-block', padding: '2rem', background: 'rgba(255,255,255,0.6)', borderRadius: '15px' }}>
        <h2 style={{ marginBottom: '1rem' }}>Time until the big day:</h2>
        <CountdownTimer />
      </div>
    </div>
  );
}

function CountdownTimer() {
  // Setting the target date to August 14, 2026
  const targetDate = new Date('2026-08-14T00:00:00');

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  function calculateTimeLeft() {
    const difference = +targetDate - +new Date();
    let timeLeft = {};

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }
    return timeLeft;
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearTimeout(timer);
  });

  if (!timeLeft.days && !timeLeft.hours && !timeLeft.minutes && !timeLeft.seconds) {
    return <h2>It's your birthday! 🎂🎉</h2>;
  }

  return (
    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
      {Object.keys(timeLeft).map((interval) => (
        <div key={interval} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <span style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--rose-gold)' }}>
            {timeLeft[interval]}
          </span>
          <span style={{ textTransform: 'capitalize', fontSize: '0.9rem' }}>{interval}</span>
        </div>
      ))}
    </div>
  );
}
