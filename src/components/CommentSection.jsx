import { useState } from "react";

function CommentSection() {
  const [comment, setComment] = useState("");

  const comments = [
    "Great post!",
    "Very Cool!",
    "Looking forward to more content"
  ];

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!comment.trim()) {
      alert("Please enter a comment");
      return;
    }

    alert(`Comment Submitted: ${comment}`);
    setComment("");
  };

  return (
    <div className="comments">
      <h3>Comments</h3>

      <form onSubmit={handleSubmit}>
        <textarea
          placeholder="Add a comment..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />

        <button type="submit">Submit</button>
      </form>

      <h4>Existing Comments</h4>

      <ul>
        {comments.map((c, index) => (
          <li key={index}>{c}</li>
        ))}
      </ul>
    </div>
  );
}

export default CommentSection;