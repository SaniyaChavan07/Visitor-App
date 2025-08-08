import { useState } from 'react';

function EventPage() {
  const [input, setInput] = useState('');
  const [items, setItems] = useState([]);

  const handleAdd = () => {
    if (input.trim() === '') return;
    setItems([...items, input]);
    setInput('');
  };

  const handleDelete = (index) => {
    const updated = [...items];
    updated.splice(index, 1);
    setItems(updated);
  };

  return (
    <div className="page">
      <h1>Event Page</h1>
      <input
        type="text"
        placeholder="Add event..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <p>Event: {input}</p>
      <button onClick={handleAdd}>Add Event</button>

      <ul>
        {items.map((item, index) => (
          <li key={index}>
             {item}
            <button className="delete" onClick={() => handleDelete(index)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default EventPage;
