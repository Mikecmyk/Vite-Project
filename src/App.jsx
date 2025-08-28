import { useState } from 'react';
import BookList from './assets/components/Booklist'; // <-- Corrected path
import AddBookForm from './assets/components/AddBookForm'; // <-- Corrected path
import './App.css';

const initialBooks = [
  { id: 1, title: 'Za Madabu', author: 'CapCC' },
  { id: 2, title: 'Bustizzo', author: 'BurstMan' },
  { id: 3, title: 'Pizode', author: 'Octopizzo' },
];

function App() {
  const [books, setBooks] = useState(initialBooks);

  // Function to add a new book
  const handleAddBook = (newBook) => {
    // Generate a unique ID (in a real app, this would be from a database)
    const newId = books.length > 0 ? Math.max(...books.map(b => b.id)) + 1 : 1;
    setBooks([...books, { ...newBook, id: newId }]);
  };

  // Function to remove a book
  const handleRemoveBook = (id) => {
    setBooks(books.filter(book => book.id !== id));
  };

  return (
    <div className="app-container">
      <h1>My Book List</h1>
      {/* Form to add new books */}
      <AddBookForm onAddBook={handleAddBook} />
      <BookList books={books} onRemoveBook={handleRemoveBook} />
    </div>
  );
}

export default App;