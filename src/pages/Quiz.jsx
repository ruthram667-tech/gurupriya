import React, { useState } from 'react';

export default function Quiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [score, setScore] = useState(0);

  const questions = [
    {
      questionText: 'How am I to you?',
      answerOptions: [
        { answerText: 'My best friend forever', isCorrect: false },
        { answerText: 'My partner in crime', isCorrect: false },
        { answerText: 'The greatest sibling ever', isCorrect: false },
        { answerText: 'All of the above! ❤️', isCorrect: true },
      ],
    },
    {
      questionText: 'What makes this day so great?',
      answerOptions: [
        { answerText: 'We get to eat lots of cake', isCorrect: false },
        { answerText: 'We get to celebrate Gurupriya! 🎉', isCorrect: true },
        { answerText: 'Getting presents', isCorrect: false },
        { answerText: 'Just having a holiday', isCorrect: false },
      ],
    },
    {
      questionText: 'What is the best part about our bond since meeting in college?',
      answerOptions: [
        { answerText: 'Always having someone on my side', isCorrect: false },
        { answerText: 'Inside jokes nobody else understands', isCorrect: false },
        { answerText: 'Making unforgettable memories', isCorrect: false },
        { answerText: 'All of the above 💫', isCorrect: true },
      ],
    }
  ];

  const handleAnswerOptionClick = (isCorrect) => {
    if (isCorrect) {
      setScore(score + 1);
    }

    const nextQuestion = currentQuestion + 1;
    if (nextQuestion < questions.length) {
      setCurrentQuestion(nextQuestion);
    } else {
      setShowScore(true);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setShowScore(false);
    setScore(0);
  };

  return (
    <div className="glass-card animate-fade-in" style={{ maxWidth: '600px', margin: '2rem auto' }}>
      <h1 style={{ textAlign: 'center', color: 'var(--rose-gold)', marginBottom: '2rem' }}>
        How well do you know her?
      </h1>
      
      {showScore ? (
        <div style={{ textAlign: 'center' }}>
          <h2>You scored {score} out of {questions.length}!</h2>
          <button 
            onClick={restartQuiz}
            style={{ 
              marginTop: '1rem', 
              padding: '0.8rem 2rem', 
              background: 'var(--rose-gold)', 
              color: 'white', 
              border: 'none', 
              borderRadius: '25px',
              cursor: 'pointer',
              fontSize: '1rem'
            }}
          >
            Play Again
          </button>
        </div>
      ) : (
        <div>
          <div style={{ marginBottom: '2rem' }}>
            <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>Question {currentQuestion + 1}</span>/{questions.length}
            <h2 style={{ marginTop: '1rem' }}>{questions[currentQuestion].questionText}</h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {questions[currentQuestion].answerOptions.map((answerOption, index) => (
              <button
                key={index}
                onClick={() => handleAnswerOptionClick(answerOption.isCorrect)}
                style={{
                  padding: '1rem',
                  background: 'rgba(255,255,255,0.5)',
                  border: '1px solid rgba(255,255,255,0.8)',
                  borderRadius: '10px',
                  cursor: 'pointer',
                  fontSize: '1.1rem',
                  transition: 'all 0.2s',
                  textAlign: 'left'
                }}
                onMouseOver={(e) => e.target.style.background = 'white'}
                onMouseOut={(e) => e.target.style.background = 'rgba(255,255,255,0.5)'}
              >
                {answerOption.answerText}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
