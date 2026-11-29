import { Link } from "react-router";
import { useAuth } from "../context/AuthContext";

function HomePage() {
    const { user, isAuthenticated } = useAuth();
    return (
        <div className="home">
            <section className="hero">
                <h1>
                    {isAuthenticated ? 
                    `Welcome back, ${user.name.split(" ")[0]}!` : "Welcome to Our Blog!"}
                </h1>
                <p> This is a place to share thoughts, read what others are saying, and join in on the conversations through the comments.</p>

                <div className="hero-buttons">
                    <Link to="/posts" className="btn btn-primary">Explore Blogs</Link>
                    {!isAuthenticated && <Link to="/login" className="btn btn-outline">Log in</Link>}
                </div>
            </section>
            <section className="features">
                <div className="feature-card">
                    <h3>Read</h3>
                    <p>Discover a variety of blog posts from different authors and topics. Stay informed and entertained with fresh content.</p>
                </div>
                <div className="feature-card">
                    <h3>Comment</h3>
                    <p>Log in to engage with the community by leaving comments on posts. Share your thoughts, ask questions, and connect with other readers.</p>
                </div>
            </section>
        </div>
    );
}

export default HomePage;