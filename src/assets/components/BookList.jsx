// components/BookList.jsx
import BookItem from './BookItem';

function BookList({ books, onRemoveBook }) {
  return (
    <div className="list-container">
      {books.map(book => (
        <BookItem key={book.id} book={book} onRemoveBook={onRemoveBook} />
      ))}
    </div>
  );
}

export default BookList;