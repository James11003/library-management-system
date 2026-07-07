import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchBooks } from './api.js';

export default function BookList() {
  const [books, setBooks] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchBooks()
      .then(setBooks)
      .catch((e) => setError(e.message));
  }, []);

  if (error) return <p className="flash flash-error">Error: {error}</p>;
  if (books === null) return <p>Loading books…</p>;

  return (
    <>
      <div className="page-header">
        <h1>Library — All Books</h1>
        <Link className="btn btn-primary" to="/books/new">+ Add Book</Link>
      </div>

      {books.length === 0 ? (
        <p className="empty">
          No books yet. <Link to="/books/new">Add the first one</Link>.
        </p>
      ) : (
        <table className="data-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Author</th>
              <th>Genre</th>
              <th>Available Copies</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {books.map((b) => (
              <tr key={b.id}>
                <td>{b.title}</td>
                <td>{b.author}</td>
                <td>{b.genre}</td>
                <td>{b.availableCopies}</td>
                <td className="actions">
                  <Link to={`/books/${b.id}`}>View</Link>{' '}
                  <Link to={`/books/${b.id}/edit`}>Edit</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
