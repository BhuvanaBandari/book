import React from "react";
import "../App.css";

function BookCard({ book, index }) {
  const coverImg = book.cover_i
    ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
    : "https://via.placeholder.com/150?text=No+Image";

  return (
    <div
      className="book-card"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <img src={coverImg} alt={book.title} />
      <h3>{book.title}</h3>
      <p>{book.author_name ? book.author_name[0] : "Unknown Author"}</p>
      <button
        className="details-btn"
        onClick={() =>
          window.open(
            `https://openlibrary.org${book.key}`,
            "_blank",
            "noopener,noreferrer"
          )
        }
      >
        View Details
      </button>
    </div>
  );
}

export default BookCard;
