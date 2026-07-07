import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { fetchBook, patchAvailableCopies } from './api.js';

export default function BookDetail() {
  const { id } = useParams();
  const bookId = parseInt(id, 10);

  const [book, setBook] = useState(null);
  const [error, setError] = useState(null);
  const [newCopies, setNewCopies] = useState('');
  const [patchStatus, setPatchStatus] = useState('');

  useEffect(() => {
    fetchBook(bookId)
      .then((b) => {
        setBook(b);
        setNewCopies(String(b.availableCopies));
      })
      .catch((e) => setError(e.message));
  }, [bookId]);

  async function handlePatch(e) {
    e.preventDefault();
    setPatchStatus('Sending…');
    try {
      const updated = await patchAvailableCopies(bookId, parseInt(newCopies, 10));
      setBook((prev) => ({ ...prev, availableCopies: updated.availableCopies }));
      setPatchStatus(`Updated to ${updated.availableCopies} copies.`);
    } catch (e) {
      setPatchStatus('Error: ' + e.message);
    }
  }

  if (error) return <p className="flash flash-error">Error: {error}</p>;
  if (!book) return <p>Loading book…</p>;

  return (
    <>
      <p><Link to="/books">&larr; Back to all books</Link></p>

      <h1>{book.title}</h1>
      <dl className="detail">
        <dt>Author</dt><dd>{book.author}</dd>
        <dt>ISBN</dt><dd>{book.isbn}</dd>
        <dt>Genre</dt><dd>{book.genre}</dd>
        <dt>Published Year</dt><dd>{book.publishedYear}</dd>
        <dt>Available Copies</dt><dd>{book.availableCopies}</dd>
      </dl>

      <div className="page-actions">
        <Link className="btn" to={`/books/${book.id}/edit`}>Edit</Link>
        <Link className="btn btn-danger" to={`/books/${book.id}/delete`}>Delete</Link>
      </div>

      <hr />

      <section className="patch-section">
        <h2>Quick update available copies (PATCH)</h2>
        {/* <p>
          Sends <code>PATCH /api/books/{book.id}/available</code> as JSON.
        </p> */}
        <form onSubmit={handlePatch}>
          <label htmlFor="copies-input">Available copies: </label>
          <input
            id="copies-input"
            type="number"
            min="0"
            value={newCopies}
            onChange={(e) => setNewCopies(e.target.value)}
            style={{ width: '6rem', padding: '0.3rem' }}
          />{' '}
          <button type="submit" className="btn btn-primary">Update</button>{' '}
          <span>{patchStatus}</span>
        </form>
      </section>
    </>
  );
}
