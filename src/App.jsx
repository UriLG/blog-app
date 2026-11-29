import Header from "./components/Header";
import Footer from "./components/Footer";

import BlogPostsPage from "./pages/BlogPostsPage";
import IndividualPostPage from "./pages/IndividualPostPage";
import ContactPage from "./pages/ContactPage";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import ProtectedRoute from "./components/ProtectedRoute";

import { Routes, Route } from "react-router";

import "./App.css";

function App() {
  return (
    <>
      <Header />

      <main className="container">
        <Routes>
          <Route 
            path="/"
            element={<HomePage />}
          />

          <Route
            path="/posts"
            element={<BlogPostsPage />}
          />

          <Route
            path="/post/:postId"
            element={<IndividualPostPage />}
          />

          <Route
            path="/login"
            element={<LoginPage />}
          />

          <Route
            path="/contact"
            element={<ProtectedRoute><ContactPage /></ProtectedRoute>}
          />
        </Routes>
      </main>

      <Footer />
    </>
  );
}

export default App;