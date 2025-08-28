// components/BookItem.jsx
function BookItem({ book, onRemoveBook }) {
  return (
    <div className="list-item">
      <div>
        <h3>{book.title}</h3>
        <p>by {book.author}</p>
      </div>
      <button onClick={() => onRemoveBook(book.id)}>Delete</button>
    </div>
  );
}

export default BookItem;