import { useState, useEffect } from "react";
import axios from "axios";

function useBlogPosts() {
  const [posts, setPosts] = useState([]);
  const [isError, setIsError] = useState(null);
  const [isLoading, setIsLoading] = useState(null);

  const getPosts = async () => {
    try {
      setIsError(false);
      setIsLoading(true);
      const results = await axios("http://localhost:4000/posts");
      setPosts(results.data.data);
      setIsLoading(false);
    } catch (error) {
      setIsError(true);
      setIsLoading(false); // เพิ่ม: ถ้า error จะได้ไม่ขึ้น Loading ค้าง
    }
  };

  useEffect(() => {
    getPosts();
  }, []);

  return { posts, isLoading, isError };
}

export default useBlogPosts;