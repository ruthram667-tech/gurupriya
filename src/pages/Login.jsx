import React, { useState } from 'react';

export default function Login({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const name = username.trim().toLowerCase();
    if ((name === 'gurupriya' || name === 'gurupriya thamgachiii') && password.trim() === '140807') {
      onLogin();
    } else {
      setError(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #FFE4EC, #FFF0F5, #FFE8F0)' }}>
      <div className="bg-white/60 backdrop-blur-xl rounded-3xl p-10 shadow-2xl max-w-md w-full mx-4 text-center border border-white/50 animate-fade-in">
        <div className="text-6xl mb-4">🎂</div>
        <h1 className="font-display text-3xl font-bold text-blush-600 mb-2">Welcome!</h1>
        <p className="text-blush-400 mb-6 font-body">Enter your name and secret code to unlock the surprise.</p>
        
        {error && <div className="text-red-500 text-sm mb-4 bg-red-50 p-3 rounded-xl">Incorrect credentials. Try again! 💕</div>}
        
        <form onSubmit={handleSubmit}>
          <input 
            type="text" 
            placeholder="Your Name" 
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full p-4 rounded-xl border border-blush-200 bg-white/70 mb-4 text-lg focus:outline-none focus:ring-2 focus:ring-blush-400 font-body" 
          />
          <input 
            type="password" 
            placeholder="Secret Code" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-4 rounded-xl border border-blush-200 bg-white/70 mb-6 text-lg focus:outline-none focus:ring-2 focus:ring-blush-400 font-body" 
          />
          <button 
            type="submit" 
            className="w-full py-4 rounded-xl bg-gradient-to-r from-blush-500 to-blush-400 text-white font-bold text-lg hover:scale-[1.02] active:scale-[0.98] transition-transform shadow-lg shadow-blush-300/40"
          >
            Unlock Surprise 🎁
          </button>
        </form>
      </div>
    </div>
  );
}
