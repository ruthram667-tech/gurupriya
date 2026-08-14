import React, { useState, useEffect } from 'react';

// Confetti implementation
function launchConfetti() {
  const canvas = document.createElement('canvas');
  canvas.id = 'confetti-canvas';
  canvas.style.position = 'fixed';
  canvas.style.inset = '0';
  canvas.style.zIndex = '9998';
  canvas.style.pointerEvents = 'none';
  document.body.appendChild(canvas);
  
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const particles = [];
  const colors = ['#FF5C8E', '#FF85A9', '#FFD54F', '#FFCA28', '#FF9800', '#E91E63', '#FFC1E3', '#FF6F61', '#FFD1DC'];

  for (let i = 0; i < 200; i++) {
    particles.push({
      x: Math.random() * canvas.width, y: Math.random() * canvas.height - canvas.height,
      w: Math.random() * 10 + 5, h: Math.random() * 6 + 3,
      color: colors[Math.floor(Math.random() * colors.length)],
      vx: (Math.random() - 0.5) * 4, vy: Math.random() * 3 + 2,
      rotation: Math.random() * 360, rotationSpeed: (Math.random() - 0.5) * 10,
      opacity: 1
    });
  }

  let frame = 0;
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy; p.rotation += p.rotationSpeed;
      if (frame > 120) p.opacity -= 0.008;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.globalAlpha = Math.max(0, p.opacity);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });
    frame++;
    if (frame < 300) requestAnimationFrame(animate);
    else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      document.body.removeChild(canvas);
    }
  }
  animate();
}

export default function StoryJourney() {
  const [step, setStep] = useState(0);
  const [hearts, setHearts] = useState([]);
  const [subStep, setSubStep] = useState('question'); // For quiz items: 'question' or 'reveal'
  
  // For cake
  const [candlesOut, setCandlesOut] = useState(0);
  const [cakeRevealed, setCakeRevealed] = useState(false);

  // Trigger floating hearts
  const triggerHearts = () => {
    const newHearts = Array.from({ length: 8 }).map((_, i) => ({
      id: Date.now() + i,
      left: `${Math.random() * 80 + 10}%`,
      animationDuration: `${Math.random() * 2 + 3}s`
    }));
    setHearts(prev => [...prev, ...newHearts]);
    setTimeout(() => {
      setHearts(prev => prev.filter(h => !newHearts.find(n => n.id === h.id)));
    }, 5000);
  };

  const handleNextStep = () => {
    setStep(step + 1);
    setSubStep('question');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAnswer = () => {
    triggerHearts();
    setSubStep('reveal');
  };

  const blowCandles = () => {
    let count = 0;
    const interval = setInterval(() => {
      count++;
      setCandlesOut(count);
      if (count >= 5) {
        clearInterval(interval);
        setTimeout(() => {
          setCakeRevealed(true);
          launchConfetti();
        }, 1000);
      }
    }, 200);
  };

  // Define the quiz/memory steps (8 of them)
  const journeyData = [
    {
      questionText: 'When did I realize you were more than just a friend?',
      options: ['The first time we laughed until we cried', 'When we started sharing all our secrets', 'When I realized I couldn\'t imagine college without you', 'All of the above ❤️'],
      imageSrc: '/photo1.jpg',
      text: "We might not share the same blood, but we are definitely brother and sister at heart. From strangers in college to the most important person in my life."
    },
    {
      questionText: 'What is my favorite thing about you?',
      options: ['Your beautiful smile that lights up the room ✨', 'How you always listen to my endless rants', 'Your pure heart that cares for everyone', 'Every single thing about you! 💖'],
      imageSrc: '/photo2.jpg',
      text: "You are the shoulder I lean on when things get heavy. No matter how hard life gets, knowing I have you makes everything okay."
    },
    {
      questionText: 'What do I promise you on this special day?',
      options: ['To always be your partner in crime', 'To never let you face anything alone', 'To annoy you forever and ever 😂', 'I promise you all of this and more 🌸'],
      imageSrc: '/photo3.jpg',
      text: "I promise to be the annoying, overprotective, loving brother you never asked for, but definitely need. We are stuck together for life!"
    },
    {
      questionText: 'If I could give you one thing in the world, what would it be?',
      options: ['All the happiness you deserve', 'A lifetime of beautiful memories', 'The ability to see yourself the way I see you', 'Everything your heart desires 💫'],
      imageSrc: '/photo4.jpg',
      text: "I wish you could see yourself through my eyes. You are incredibly strong, beautiful, and the most wonderful sister anyone could ask for."
    },
    {
      questionText: 'Where will we be in 10 years?',
      options: ['Still laughing at our old jokes', 'Creating even crazier memories', 'Being the coolest uncle and aunt ever', 'Still being the best brother and sister, no matter where life takes us 🌍'],
      imageSrc: '/photo5.jpg',
      text: "Time will pass, things will change, but you and me? That's forever. Distance and time can never break this bond."
    },
    {
      questionText: 'What makes our bond so incredibly special?',
      options: ['We understand each other without words', 'We accept each other\'s flaws perfectly', 'We chose each other to be family', 'It\'s just pure magic ✨'],
      imageSrc: '/photo6.jpg',
      text: "Family isn't always about blood. It's about who holds your hand when you need it most. You chose to be my family, and I am forever grateful."
    },
    {
      questionText: 'How much do I love you?',
      options: ['More than words can ever say', 'To the moon and back 🌙', 'More than yesterday, less than tomorrow', 'Infinitely and beyond! 💖'],
      imageSrc: '/photo7.jpg',
      text: "Words aren't enough to express how much you mean to me. You are a piece of my heart that lives outside my body."
    },
    {
      questionText: 'Are you ready for your birthday surprise?',
      options: ['Yes! Show me!', 'I was born ready! 🎉', 'Let\'s goooo! 🎂', 'Open the gates! ✨'],
      imageSrc: '/photo8.jpg',
      text: "Happy Birthday, Gurupriya! May this year bring you as much joy and love as you bring into my life every single day. I love you! 🎂🎉"
    }
  ];

  // Render specific step based on index
  const renderStep = () => {
    // === PAGE 0: THE LETTER ===
    if (step === 0) {
      return (
        <div className="max-w-3xl mx-auto page-transition w-full text-center py-10 px-4">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-blush-600 mb-4">A Letter Written in Stars</h2>
          <p className="text-blush-300 mb-10 font-script text-2xl">✨ From my heart to yours ✨</p>
          <div className="parchment rounded-3xl p-8 md:p-12 text-left shadow-2xl mb-10">
            <p className="font-body text-gray-700 text-lg leading-relaxed mb-6">
              <span className="font-script text-4xl text-blush-500">Dear Gurupriya Thamgachiii,</span><br/><br/>
              Where do I even begin? We might have known each other in college, but we didn't actually become close from the very first day. It was when we started doing our recent project together that something just clicked! You were not just another classmate — you were the sister I never had, gifted to me by destiny.
            </p>
            <p className="font-body text-gray-700 text-lg leading-relaxed mb-6">
              We don't share the same blood, but we share something even more powerful — we share our hearts, our secrets, our dreams, and our craziest moments. You chose to be my family, and I chose you right back. That is something no one can ever take away from us.
            </p>
            <p className="font-body text-gray-700 text-lg leading-relaxed mb-6">
              I have watched you grow into this incredibly strong, beautiful, and kind person. Through every challenge, you stood tall. Through every storm, you kept smiling. You inspire me more than you will ever know.
            </p>
            <p className="font-body text-gray-700 text-lg leading-relaxed mb-6">
              Thank you for being there when nobody else was. Thank you for your patience when I was at my worst. Thank you for making ordinary days feel magical and for turning our boring college life into the most unforgettable adventure.
            </p>
            <p className="font-script text-3xl text-blush-500 mt-8 text-right">With all my love,<br/>Your forever brother ❤️</p>
          </div>
          <button onClick={handleNextStep} className="pulse-btn px-8 py-4 rounded-full bg-gradient-to-r from-blush-500 to-blush-400 text-white font-bold text-lg shadow-xl hover:shadow-2xl transition-all">
            Start The Journey ✈️
          </button>
        </div>
      );
    }

    // === PAGE 1-8: QUIZZES ===
    if (step >= 1 && step <= 8) {
      const data = journeyData[step - 1];
      
      if (subStep === 'question') {
        return (
          <div className="max-w-2xl mx-auto w-full page-transition text-center py-20 px-4">
            <div className="bg-white/60 backdrop-blur-xl rounded-3xl p-10 shadow-2xl border border-blush-100">
              <span className="text-blush-400 font-script text-2xl mb-4 block">Memory {step} of 8</span>
              <h2 className="font-display text-3xl font-bold text-blush-600 mb-8">{data.questionText}</h2>
              <div className="flex flex-col gap-4">
                {data.options.map((opt, i) => (
                  <button 
                    key={i} 
                    onClick={handleAnswer}
                    className="p-4 rounded-xl bg-white border-2 border-blush-100 text-gray-700 font-body text-lg hover:border-blush-400 hover:bg-blush-50 transition-all text-left w-full shadow-sm"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          </div>
        );
      }
      
      // Reveal Step
      return (
        <div className="max-w-4xl mx-auto w-full page-transition text-center py-10 px-4 flex flex-col items-center">
          <div className="relative mb-8">
            <img 
              src={data.imageSrc} 
              alt={`Memory ${step}`} 
              className="photo-frame"
              style={{ maxHeight: '60vh', objectFit: 'cover' }}
            />
          </div>
          <div className="bg-white/70 backdrop-blur-md rounded-2xl p-6 shadow-lg max-w-2xl border border-blush-100 mb-8">
            <p className="font-display text-2xl text-blush-600 leading-relaxed italic">
              "{data.text}"
            </p>
          </div>
          <button onClick={handleNextStep} className="pulse-btn px-8 py-4 rounded-full bg-gradient-to-r from-blush-500 to-blush-400 text-white font-bold text-lg shadow-xl hover:shadow-2xl transition-all">
            Continue 💖
          </button>
        </div>
      );
    }

    // === PAGE 9: WHY YOU ARE AMAZING ===
    if (step === 9) {
      return (
        <div className="max-w-4xl mx-auto w-full page-transition py-10 px-4">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-blush-600 mb-4">Why You Are Amazing...</h2>
            <p className="font-body text-gray-500 text-lg">A few of the million reasons I adore you.</p>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-8 mb-16 bg-white/40 p-6 rounded-3xl backdrop-blur-sm">
            <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-blush-200 shadow-xl shrink-0">
              <img src="/photo9.jpg" alt="Spirit" className="w-full h-full object-cover" onError={(e)=>{e.target.src="/photo1.jpg"}} />
            </div>
            <div>
              <h3 className="font-display text-3xl font-bold text-blush-500 mb-3">✨ Your Spirit</h3>
              <p className="font-body text-gray-700 text-lg leading-relaxed">
                Your energy is infectious. You walk into a room and everything just lights up. The way you face challenges with a smile, the way you never give up, the way you turn every problem into an adventure — that is what makes you truly extraordinary.
              </p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row-reverse items-center gap-8 mb-16 bg-white/40 p-6 rounded-3xl backdrop-blur-sm">
            <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-gold-300 shadow-xl shrink-0">
              <img src="/photo10.jpg" alt="Creativity" className="w-full h-full object-cover" onError={(e)=>{e.target.src="/photo2.jpg"}} />
            </div>
            <div>
              <h3 className="font-display text-3xl font-bold text-blush-500 mb-3">🎨 Your Creativity</h3>
              <p className="font-body text-gray-700 text-lg leading-relaxed">
                The way you think, the way you see the world, it is unlike anyone else. You have this beautiful ability to make ordinary things feel magical. Your creativity inspires me every single day.
              </p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-8 mb-16 bg-white/40 p-6 rounded-3xl backdrop-blur-sm">
            <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-blush-200 shadow-xl shrink-0">
              <img src="/photo11.jpg" alt="Heart" className="w-full h-full object-cover" onError={(e)=>{e.target.src="/photo3.jpg"}} />
            </div>
            <div>
              <h3 className="font-display text-3xl font-bold text-blush-500 mb-3">💖 Your Heart</h3>
              <p className="font-body text-gray-700 text-lg leading-relaxed">
                You have the purest heart I have ever known. The way you always put people before yourself, the way you love so deeply — it is rare and beautiful. Never change who you are.
              </p>
            </div>
          </div>

          <div className="text-center">
            <button onClick={handleNextStep} className="pulse-btn px-8 py-4 rounded-full bg-gradient-to-r from-blush-500 to-blush-400 text-white font-bold text-lg shadow-xl hover:shadow-2xl transition-all">
              One Last Surprise 🎁
            </button>
          </div>
        </div>
      );
    }

    // === PAGE 10: CAKE & CELEBRATE ===
    if (step === 10) {
      return (
        <div className="max-w-3xl mx-auto w-full page-transition text-center py-20 px-4">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-blush-600 mb-4">Close Your Eyes & Make a Wish</h2>
          <p className="font-body text-gray-500 text-lg mb-12">Your birthday cake is ready! 🎂</p>

          <div className="inline-block relative p-8">
            <div className="flex flex-col items-center">
              {/* Candles */}
              <div className="flex gap-6 mb-2">
                {[1,2,3,4,5].map(i => (
                  <div key={i} className="candle">
                    <div className={`flame ${candlesOut >= i ? 'out' : ''}`}></div>
                  </div>
                ))}
              </div>
              {/* Cake */}
              <div className="cake-layer w-48 h-16 bg-gradient-to-b from-pink-300 to-pink-400 rounded-t-3xl border-t-4 border-pink-200 flex items-center justify-center">
                <span className="text-white font-script text-xl shadow-sm">Happy Bday!</span>
              </div>
              <div className="cake-layer w-56 h-14 bg-gradient-to-b from-pink-400 to-pink-500 flex items-center justify-center">
                <div className="flex gap-2">
                  {[1,2,3,4,5].map(i => (
                    <span key={i} className={`w-3 h-3 rounded-full ${i%2===0?'bg-white':'bg-yellow-300'}`}></span>
                  ))}
                </div>
              </div>
              <div className="cake-layer w-64 h-16 bg-gradient-to-b from-pink-500 to-pink-600 rounded-b-3xl border-b-4 border-pink-700 flex items-center justify-center">
                <span className="text-pink-200 font-script text-xl shadow-sm">Gurupriya Thamgachiii 💕</span>
              </div>
            </div>
          </div>

          <div className="mt-10 min-h-[200px]">
            {!cakeRevealed ? (
              <button onClick={blowCandles} className="pulse-btn px-10 py-4 rounded-full bg-gradient-to-r from-blush-500 to-blush-400 text-white font-bold text-xl shadow-xl hover:shadow-2xl transition-all">
                🌬️ BLOW OUT THE CANDLES
              </button>
            ) : (
              <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 shadow-xl border border-blush-200 animate-fade-in">
                <div className="text-6xl mb-4">🎉</div>
                <h3 className="font-display text-3xl font-bold text-blush-600 mb-4">Wishing You the Best Year Ahead!</h3>
                <p className="font-body text-gray-600 text-lg leading-relaxed">
                  May all your dreams come true, may your heart always be full of love, and may every single day bring you as much happiness as you bring into the lives of everyone around you.
                </p>
                <p className="font-script text-4xl text-blush-500 mt-6">Happy Birthday, Gurupriya Thamgachiii! 🎂💖✨</p>
              </div>
            )}
          </div>
        </div>
      );
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Floating Hearts */}
      {hearts.map(heart => (
        <div 
          key={heart.id} 
          className="floating-heart"
          style={{ left: heart.left, animationDuration: heart.animationDuration }}
        >
          ❤️
        </div>
      ))}
      
      {renderStep()}
    </div>
  );
}
