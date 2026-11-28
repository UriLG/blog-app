import { useEffect, useState } from "react";
import { Link } from "react-router";


function BlogPostsPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Request failed (${response.status})`);
        }
        return response.json();
      })
      .then((data) => {
        setPosts(data);
      })
      .catch((error) => {
        setError(error.message);
      })
      .finally(() => setLoading(false));
  }, []);
  if (loading) {
    return <p className="status-message">Loading posts...</p>;
  }
  if (error) {
    return <p className="error-message">Error: {error}</p>;
  }

  return (
    <div>
      <h2>Blog Posts</h2>

      {posts.map((post) => (
        <div key={post.id} className="post-card">
          <h3>{post.title}</h3>
          <p>{post.body.slice(0, 100)}...</p>

          <Link to={`/post/${post.id}`}>
            Read More
          </Link>
        </div>
      ))}
    </div>
  );
}

export default BlogPostsPage;
