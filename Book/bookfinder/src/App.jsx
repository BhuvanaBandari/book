import React, { useState } from "react";
import SearchBar from "./components/SearchBar";
import BookGrid from "./components/BookGrid";
import "./App.css";
import bannerImg from "./assets/banner.jpg.png";

function App() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const searchBooks = async () => {
    if (!query.trim()) {
      setError("Please enter a book title.");
      return;
    }

    setError("");
    setLoading(true);
    setBooks([]);

    try {
      const response = await fetch(
        `https://openlibrary.org/search.json?title=${query}`
      );
      const data = await response.json();

      if (data.docs.length === 0) {
        setError("No books found. Try another title.");
      } else {
        setBooks(data.docs.slice(0, 12));
      }
    } catch (err) {
      setError("Something went wrong. Please try again later.");
    }

    setLoading(false);
  };

  return (
    <div className="app">
      {/* Banner */}
      <header className="banner">
        <img src={bannerImg} alt="Book Finder Banner" className="banner-img" />
        <div className="banner-text">
          
          <h1>📚 Book Finder</h1>
          <p>Discover and explore your favorite books</p>
        </div>
      </header>

      {/* Search */}
      <SearchBar query={query} setQuery={setQuery} onSearch={searchBooks} />

      {/* Error */}
      {error && <p className="error">{error}</p>}

      {/* Loading */}
      {loading && <p className="loading">Loading...</p>}

      {/* Books */}
      <BookGrid books={books} />

      {/* Floating Footer */}
      <footer className="footer">
        <p>
          © {new Date().getFullYear()} Book Finder — Crafted with ❤️ by Bhuvana 
        </p>
      </footer>
    </div>
  );
}

export default App;
