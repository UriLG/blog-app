import { useState } from "react";
import CommentSection from "./CommentSection";

function BlogPost({ title, content, author, date }) {
  const [likes, setLikes] = useState(0);

  return (
    <div className="blog-post">
      <h2>{title}</h2>

      <p>{content}</p>

      <p>
        <strong>Author:</strong> {author}
      </p>

      <p>
        <strong>Date:</strong> {date}
      </p>

      <button
        className="like-btn"
        onClick={() => setLikes(likes + 1)}
      >
        ❤️ Like ({likes})
      </button>

      <CommentSection />
    </div>
  );
}

export default BlogPost;