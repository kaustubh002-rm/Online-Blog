import { useEffect, useState } from "react";
import BlogItem from "./BlogItem";

function BlogList() {
  const [blogs, setBlogs] = useState([]);

  const API = process.env.REACT_APP_API_URL;

  const fetchBlogs = async () => {
    const res = await fetch(API);
    const data = await res.json();
    setBlogs(data);
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  const deleteBlog = async (id) => {
    await fetch(`${API}/${id}`, {
      method: "DELETE",
    });

    fetchBlogs();
  };

  const updateBlog = async (id, updatedData) => {
    await fetch(`${API}/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updatedData),
    });

    fetchBlogs();
  };

  return (
    <div className="blog-list">
      <h2>All Blogs</h2>

      {blogs.map((b) => (
        <BlogItem
          key={b._id}
          blog={b}
          onDelete={deleteBlog}
          onUpdate={updateBlog}   // ⭐ THIS IS CRITICAL
        />
      ))}
    </div>
  );
}

export default BlogList;