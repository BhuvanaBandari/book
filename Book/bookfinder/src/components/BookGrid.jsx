import React from "react";
import "../App.css";

function BookGrid({ books }) {
  if (books.length === 0) return null;

  return (
    <div className="book-grid">
      {books.map((book, index) => (
        <div
          key={index}
          className="book-card"
          style={{ animationDelay: `${index * 0.1}s` }}
        >
          <img
            src={
              book.cover_i
                ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
                : "https://via.placeholder.com/150?text=No+Image"
            }
            alt={book.title}
          />
          <h3>{book.title}</h3>
          <p>{book.author_name ? book.author_name[0] : "Unknown Author"}</p>
        </div>
      ))}
    </div>
  );
}

export default BookGrid;
