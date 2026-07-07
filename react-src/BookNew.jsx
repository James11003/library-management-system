import { Link, useNavigate } from 'react-router-dom';
import BookForm from './BookForm.jsx';
import { createBook } from './api.js';
import { useFlash } from './flash.js';

export default function BookNew() {
  const navigate = useNavigate();
  const flash = useFlash();

  async function handleSubmit(payload) {
    const created = await createBook(payload);
    flash('success', `Book "${created.title}" was created.`);
    navigate('/books');
  }

  return (
    <>
      <p><Link to="/books">&larr; Back to all books</Link></p>
      <h1>Add a new book</h1>
      <BookForm onSubmit={handleSubmit} submitLabel="Create" cancelTo="/books" />
    </>
  );
}
