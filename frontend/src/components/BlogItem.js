import { useState } from "react";

function BlogItem({ blog, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false);

  const [form, setForm] = useState({
    title: blog.title,
    content: blog.content,
    author: blog.author,
  });

  const handleUpdate = async () => {
    await onUpdate(blog._id, form);
    setIsEditing(false);
  };

  return (
    <div className="blog-card">
      {isEditing ? (
        <>
          <input
            value={form.title}
            onChange={(e) =>
              setForm({ ...form, title: e.target.value })
            }
          />

          <input
            value={form.author}
            onChange={(e) =>
              setForm({ ...form, author: e.target.value })
            }
          />

          <textarea
            value={form.content}
            onChange={(e) =>
              setForm({ ...form, content: e.target.value })
            }
          />

          <button onClick={handleUpdate}>Save</button>
        </>
      ) : (
        <>
          <h3>{blog.title}</h3>
          <p>{blog.content}</p>
          <small>By: {blog.author}</small>

          <br />

          <button onClick={() => setIsEditing(true)}>
            Edit
          </button>

          <button onClick={() => onDelete(blog._id)}>
            Delete
          </button>
        </>
      )}
    </div>
  );
}

export default BlogItem;