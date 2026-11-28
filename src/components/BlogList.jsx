import BlogPost from "./BlogPost";
import blogPosts from "../data/blogdata";

function BlogList() {
  return (
    <>
      {blogPosts.map((post) => (
        <BlogPost
          key={post.id}
          title={post.title}
          content={post.content}
          author={post.author}
          date={post.date}
        />
      ))}
    </>
  );
}

export default BlogList;