'use client';

import { useState } from 'react';

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    { type: 'bot', text: 'Hi! How can we help you with your diving adventure today?' }
  ]);

  const handleSend = () => {
    if (message.trim()) {
      setMessages([...messages, { type: 'user', text: message }]);
      setMessage('');
      setTimeout(() => {
        setMessages(prev => [...prev, { 
          type: 'bot', 
          text: 'Thanks for your message! Our team will respond shortly. For immediate assistance, call us at +1 (555) 123-4567.' 
        }]);
      }, 1000);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          className="w-14 h-14 bg-primary text-black rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
        >
          <span className="text-2xl">💬</span>
        </button>
      ) : (
        <div className="w-80 h-96 bg-card border border-card-border rounded-2xl shadow-2xl flex flex-col">
          <div className="flex items-center justify-between p-4 border-b border-card-border">
            <div>
              <div className="font-semibold">Chat with us</div>
              <div className="text-xs text-muted">Usually responds instantly</div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-muted hover:text-text"
            >
              ✕
            </button>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[70%] p-3 rounded-lg ${
                  msg.type === 'user' 
                    ? 'bg-primary text-black' 
                    : 'bg-card border border-card-border'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
          </div>
          
          <div className="p-4 border-t border-card-border">
            <div className="flex gap-2">
              <input
                type="text"
                className="flex-1 bg-card border border-card-border rounded-lg px-3 py-2 text-sm"
                placeholder="Type your message..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              />
              <button
                onClick={handleSend}
                className="bg-primary text-black px-4 py-2 rounded-lg text-sm font-semibold"
              >
                Send
              </button>
            </div>
            <div className="mt-2 text-xs text-muted text-center">
              Or call us at <a href="tel:+15551234567" className="text-primary">+1 (555) 123-4567</a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
