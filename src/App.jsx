import Header from "./components/Header";
import Footer from "./components/Footer";

import BlogPostsPage from "./pages/BlogPostsPage";
import IndividualPostPage from "./pages/IndividualPostPage";
import ContactPage from "./pages/ContactPage";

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
            element={<BlogPostsPage />}
          />

          <Route
            path="/post/:postId"
            element={<IndividualPostPage />}
          />

          <Route
            path="/contact"
            element={<ContactPage />}
          />
        </Routes>
      </main>

      <Footer />
    </>
  );
}

export default App;