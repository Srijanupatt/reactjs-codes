import React, { useState } from 'react';

function Contact() {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thanks, ${name}! Your message was sent.`);
    setName('');
    setMessage('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Contact Us</h2>

      <label>Name:</label><br />
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      /><br /><br />

      <label>Message:</label><br />
      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        required
      ></textarea><br /><br />

      <button type="submit">Send</button>
    </form>
  );
}

export default Contact;
