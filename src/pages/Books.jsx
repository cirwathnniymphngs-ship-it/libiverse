import React from 'react';
import { booksData } from '../data/books';
import BookCard from '../components/BookCard';

function Books() {
  return (
    <div className="mt-4">
      <h2 className="fw-bold mb-4">รายการหนังสือ</h2>
      <div className="row">
        {booksData.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </div>
  );
}

export default Books;