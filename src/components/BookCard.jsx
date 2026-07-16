import React from 'react';

function BookCard({ book }) {
  return (
    <div className="col-md-3 col-sm-6 mb-4">
      <div className="card h-100 shadow-sm">
        <img 
          src={book.cover} 
          className="card-img-top object-fit-cover" 
          alt={book.title} 
          style={{ height: '250px' }} 
        />
        <div className="card-body d-flex flex-column justify-content-between">
          <div>
            <h5 className="card-title text-primary fw-bold">{book.title}</h5>
            <p className="card-text text-success mb-1">
              <strong>ผู้เขียน:</strong> {book.author}
            </p>
          </div>
          <p className="card-text text-danger fw-bold mt-2 mb-0">
            ราคา: {book.price} บาท
          </p>
        </div>
      </div>
    </div>
  );
}

export default BookCard;