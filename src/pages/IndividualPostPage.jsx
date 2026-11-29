import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import CommentForm from "../components/CommentForm";
import { useAuth } from "../context/AuthContext";

const API = "https://jsonplaceholder.typicode.com";

function IndividualPostPage() {
  const { postId } = useParams();
  const { isAuthenticated } = useAuth();

  const [post, setPost] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [comments, setComments] = useState([]);
 
  useEffect(() => {
    let ignore = false;

    async function loadData() {
      setLoading(true);
      setError(null);

      try {
        const [postRes, commentsRes] = await Promise.all([
          fetch(`${API}/posts/${postId}`),
          fetch(`${API}/posts/${postId}/comments`),
        ]);

        if (!postRes.ok) throw new Error("Post not found");
        if (!commentsRes.ok) throw new Error("Could not load comments");

        const postData = await postRes.json();
        const commentsData = await commentsRes.json();

        const userRes = await fetch(`${API}/users/${postData.userId}`);
        if (!userRes.ok) throw new Error("Could not load author");
        const userData = await userRes.json();

        if (!ignore) {
          setPost(postData);
          setComments(commentsData);
          setUser(userData);
        }
      } catch (err) {
        if (!ignore) setError(err.message);
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    loadData();

    return () => {
      ignore = true;
    };
  }, [postId]);

  const addComment = async (newComment) => {
    const response = await fetch(`${API}/posts/${postId}/comments`, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=UTF-8" },
      body: JSON.stringify({
        postId: Number(postId),
        name: newComment.name,
        body: newComment.body,
      }),
    });

    if (!response.ok) throw new Error("Failed to post comment");

    const saved = await response.json();

    setComments((prev) => [...prev, { ...saved, id: Date.now() }]);
  };

  if (loading) return <p className="status-message">Loading post...</p>;
  if (error) return <p className="error-message">Error: {error}</p>;

  return (
    <div className="blog-post">
      <Link to="/posts" className="back-link">← Back to posts</Link>

      <h1>{post.title}</h1>

      <div className="author-box">
        <strong>{user.name}</strong>
        <span>{user.email}</span>
        <span>{user.company.name}</span>
      </div>

      <p>{post.body}</p>

      <hr />

      <h2>Comments</h2>

      {isAuthenticated ? (
        <CommentForm addComment={addComment} />
      ) : (
        <p className="login-prompt">
          <Link to="/login" state={{ from: `/post/${postId}` }}>Log in</Link> to leave a comment.
        </p>
      )}

      {comments.length === 0 ? (
        <p>No comments yet. Be the first to comment!</p>
      ) : (
        comments.map((comment) => (
          <div key={comment.id} className="comment">
            <h4>{comment.name}</h4>
            <p>{comment.body}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default IndividualPostPage;