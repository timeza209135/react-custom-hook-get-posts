import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function CreatePostForm() {
  const [post, setPost] = useState({});
  const navigate = useNavigate();

  async function createPost(e) {
    e.preventDefault();
    await axios.post("http://localhost:4000/posts", {
      title: post.title,
      content: post.content,
    });
    navigate("/");
  }

  return (
    <form className="post-form" onSubmit={createPost}>
      <h1>Create Post Form</h1>
      <div className="input-container">
        <label>
          Title
          <input
            id="title"
            name="title"
            type="text"
            placeholder="Enter title here"
            onChange={(e) => setPost({ ...post, title: e.target.value })}
          />
        </label>
      </div>
      <div className="input-container">
        <label>
          Content
          <textarea
            id="content"
            name="content"
            type="text"
            placeholder="Enter content here"
            onChange={(e) => setPost({ ...post, content: e.target.value })}
            rows={4}
            cols={30}
          />
        </label>
      </div>
      <div className="form-actions">
        <button type="submit">Create</button>
      </div>
    </form>
  );
}

export default CreatePostForm;
