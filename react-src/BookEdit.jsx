import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import BookForm from './BookForm.jsx';
import { fetchBook, updateBook } from './api.js';
import { useFlash } from './flash.js';

export default function BookEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const flash = useFlash();
  const [book, setBook] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchBook(id).then(setBook).catch((e) => setError(e.message));
  }, [id]);

  async function handleSubmit(payload) {
    const updated = await updateBook(id, payload);
    flash('success', `Book "${updated.title}" was updated.`);
    navigate(`/books/${id}`);
  }

  if (error) return <p className="flash flash-error">Error: {error}</p>;
  if (!book) return <p>Loading book…</p>;

  return (
    <>
      <p><Link to={`/books/${id}`}>&larr; Back to book</Link></p>
      <h1>Edit book</h1>
      <BookForm
        initial={book}
        onSubmit={handleSubmit}
        submitLabel="Save changes"
        cancelTo={`/books/${id}`}
      />
    </>
  );
}
