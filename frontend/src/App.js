import BlogForm from "./components/BlogForm";
import BlogList from "./components/BlogList";

function App() {
  return (
    <div style={{ maxWidth: "800px", margin: "auto" }}>
      <h1>MERN Blog App</h1>
      <BlogForm />
      <BlogList />
    </div>
  );
}

export default App;