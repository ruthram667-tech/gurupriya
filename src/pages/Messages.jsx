import React from 'react';

export default function Messages() {
  const messages = [
    { id: 1, name: "Mom & Dad", text: "Happy birthday to our wonderful daughter! We love you so much." },
    { id: 2, name: "Bestie", text: "Another year older, but always young at heart. Have a blast!" },
    { id: 3, name: "Brother", text: "Happy birthday sis! Keep smiling always." },
  ];

  return (
    <div className="animate-fade-in">
      <h1 style={{ textAlign: 'center', color: 'var(--rose-gold)', marginBottom: '2rem' }}>
        Wishes & Messages
      </h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
        {messages.map(msg => (
          <div key={msg.id} className="glass-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <p style={{ fontSize: '1.1rem', lineHeight: '1.5', flex: 1 }}>"{msg.text}"</p>
            <div style={{ alignSelf: 'flex-end', fontWeight: 'bold', color: 'var(--rose-gold)' }}>
              - {msg.name}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
