import { useState } from 'react';

function VisitorPage() {
  const [input, setInput] = useState('');
  const [items, setItems] = useState([]);

  const handleAdd = () => {
    if (input.trim() === '') return;
    setItems([...items, input]);
    setInput('');
  };

  return (
    <div className="page">
      <h1>Visitor Page</h1>
      <input
        type="text"
        placeholder="Your name"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <p>Welcome: {input}!</p>
      <button onClick={handleAdd}>Add</button>

      <ul>
        {items.map((item, index) => (
          <li key={index}> {item}</li>
        ))}
      </ul>
    </div>
  );
}

export default VisitorPage;
