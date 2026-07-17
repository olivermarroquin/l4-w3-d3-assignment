import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [messages, setMessages] = useState([]);
  const [name, setName] = useState("");
  // console.log("Current name:", name);
  const [message, setMessage] = useState("");
  // console.log("Current message", message);

  async function fetchMessages() {
    console.log("Fetching messages from flask...");
    const response = await fetch("http://127.0.0.1:5000/api/messages");
    const data = await response.json();
    console.log("Data from flask:", data);
    setMessages(data);
  }

  useEffect(() => {
    fetchMessages();
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    console.log("Submitting form.");
    // console.log({ name, message });
    const response = await fetch("http://127.0.0.1:5000/api/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        message,
      }),
    });
    const data = await response.json();
    // console.log("Response from flask:", data);
    setMessages((currentMessages) => [...currentMessages, data]);
    setName("");
    setMessage("");
  }

  return (
    <>
      <div>
        <h1>Mini Message Board</h1>

        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="name">Name</label>
            <input
              type="text"
              name="name"
              id="name"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
          </div>

          <div>
            <label htmlFor="message">Message</label>
            <input
              type="text"
              name="message"
              id="message"
              value={message}
              onChange={(event) => setMessage(event.target.value)}
            />
          </div>
          <button type="submit">Add Message</button>
        </form>

        <h2>Messages</h2>
        {messages.map((message) => (
          <div key={message.id}>
            <strong>{message.name}</strong>
            <p>{message.message}</p>
          </div>
        ))}
      </div>
    </>
  );
}

export default App;
