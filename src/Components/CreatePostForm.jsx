import { useState } from "react";
import axios from "axios";

function CreatePostForm() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newPost = {
      title,
      body,
      userId: 1,
    };

    try {
      const res = await axios.post(
        "https://jsonplaceholder.typicode.com/posts",
        newPost,
      );

      console.log("Post created:", res.data);
      if (!title.trim() || !body.trim()) {
        setStatus("Title and body are required.");

        return;
      }
      setStatus("Post submitted successfully.");

      // optional reset
      setTitle("");
      setBody("");
    } catch (err) {
      console.error("Submission error:", err);
      setStatus("Error submitting post.");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Post title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Post body"
        value={body}
        onChange={(e) => setBody(e.target.value)}
      />

      <button type="submit">Submit</button>

      <p>{status}</p>
    </form>
  );
}

export default CreatePostForm;
