import { useState, useEffect } from 'react';

export default function Home() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Auth check placeholder
    const checkUser = async () => {
      const userData = localStorage.getItem('user');
      if (userData) setUser(JSON.parse(userData));
    };
    checkUser();
  }, []);

  const handleSend = async () => {
    if (!input.trim()) return;
    const newMessage = { role: 'user', content: input };
    setMessages([...messages, newMessage]);
    setInput('');

    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: [...messages, newMessage] }),
    });

    const data = await res.json();
    setMessages([...messages, newMessage, { role: 'assistant', content: data.reply }]);
  };

  return (
    <main className="max-w-3xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">ThoughtHub AI Chat</h1>
      <div className="h-96 overflow-y-scroll bg-gray-100 p-4 rounded">
        {messages.map((msg, idx) => (
          <div key={idx} className={`mb-2 ${msg.role === 'user' ? 'text-right' : 'text-left'}`}>
            <p className="inline-block bg-white px-3 py-2 rounded shadow">{msg.content}</p>
          </div>
        ))}
      </div>
      <div className="mt-4 flex">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-grow border rounded-l px-4 py-2"
          placeholder="Type your message..."
        />
        <button onClick={handleSend} className="bg-blue-500 text-white px-4 py-2 rounded-r">Send</button>
      </div>
    </main>
  );
}
