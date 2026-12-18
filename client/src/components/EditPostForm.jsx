import { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import useBlogPosts from "../hooks/useBlogPosts";

function EditPostForm() {
  const [post, setPost] = useState({});
  const { id } = useParams();
  const navigate = useNavigate();
  const { posts } = useBlogPosts();

  useEffect(() => {
    const currentPost = posts.find((blogPost) => blogPost.id === Number(id));
    if (currentPost) {
      setPost(currentPost);
    }
  }, [posts, id]);

  async function updatePost(e) {
    e.preventDefault();
    await axios.put(`http://localhost:4000/posts/${id}`, {
      title: post.title,
      content: post.content,
      likes: post.likes,
    });
    navigate("/");
  }

  return (
    <form className="post-form" onSubmit={updatePost}>
      <h1>Edit Post Form</h1>
      <div className="input-container">
        <label>
          Title
          <input
            value={post.title}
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
            value={post.content}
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
        <button type="submit">Update</button>
      </div>
    </form>
  );
}

export default EditPostForm;
