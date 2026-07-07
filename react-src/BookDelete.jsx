import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { deleteBook, fetchBook } from './api.js';
import { useFlash } from './flash.js';

export default function BookDelete() {
  const { id } = useParams();
  const navigate = useNavigate();
  const flash = useFlash();
  const [book, setBook] = useState(null);
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    fetchBook(id).then(setBook).catch((e) => setError(e.message));
  }, [id]);

  async function handleDelete() {
    setBusy(true);
    try {
      await deleteBook(id);
      flash('success', `Book "${book.title}" was deleted.`);
      navigate('/books');
    } catch (e) {
      flash('error', 'Delete failed: ' + e.message);
      setBusy(false);
    }
  }

  if (error) return <p className="flash flash-error">Error: {error}</p>;
  if (!book) return <p>Loading book…</p>;

  return (
    <>
      <p><Link to={`/books/${id}`}>&larr; Back to book</Link></p>
      <h1>Delete this book?</h1>

      <div className="confirm-box">
        <p>You are about to permanently delete:</p>
        <ul>
          <li><strong>Title:</strong> {book.title}</li>
          <li><strong>Author:</strong> {book.author}</li>
          <li><strong>ISBN:</strong> {book.isbn}</li>
        </ul>
        <p>This action cannot be undone.</p>

        <div className="page-actions">
          <button className="btn btn-danger" disabled={busy} onClick={handleDelete}>
            {busy ? 'Deleting…' : 'Yes, delete permanently'}
          </button>
          <Link className="btn" to={`/books/${id}`}>Cancel</Link>
        </div>
      </div>
    </>
  );
}
