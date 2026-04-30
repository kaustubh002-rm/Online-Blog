import { useState } from "react";

function BlogForm() {
  const [form, setForm] = useState({
    title: "",
    content: "",
    author: "",
  });

  const API = process.env.REACT_APP_API_URL;

  const createBlog = async () => {
    await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    setForm({ title: "", content: "", author: "" });
    window.location.reload();
  };

  return (
    <div className="form-box">
      <h2>Create Blog</h2>

      <input
        placeholder="Title"
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
      />

      <input
        placeholder="Author"
        value={form.author}
        onChange={(e) => setForm({ ...form, author: e.target.value })}
      />

      <textarea
        placeholder="Content"
        value={form.content}
        onChange={(e) => setForm({ ...form, content: e.target.value })}
      />

      <button onClick={createBlog}>Post Blog</button>
    </div>
  );
}

export default BlogForm;