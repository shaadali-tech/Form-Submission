import axios from "axios";
import { useState } from "react";

const ContactForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus("All fields are required.");
      return;
    }

    const newPost = {
      name,
      email,
      message,
      userId: 1,
    };

    try {
      const res = await axios.post(
        "https://jsonplaceholder.typicode.com/posts",
        newPost,
      );

      console.log("Post created:", res.data);
      setStatus("Form submitted successfully.");

      setName("");
      setEmail("");
      setMessage("");
    } catch (err) {
      console.error("Submission error:", err);
      setStatus("Error submitting form.");
    }
  };

  return (
    <div>
      <h2>Contact Us</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="text"
          placeholder="Enter your message here"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />

        <button type="submit">Submit</button>

        <p>{status}</p>
      </form>
    </div>
  );
};

export default ContactForm;
