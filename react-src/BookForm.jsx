import { useState } from 'react';
import { Link } from 'react-router-dom';

const GENRES = [
  'Fiction', 'Non-Fiction', 'Science', 'History', 'Biography',
  'Fantasy', 'Mystery', 'Romance', 'Technology', 'Other',
];

const EMPTY = {
  title: '',
  author: '',
  isbn: '',
  genre: '',
  availableCopies: 0,
  publishedYear: new Date().getFullYear(),
};

export default function BookForm({ initial = EMPTY, onSubmit, submitLabel = 'Save', cancelTo = '/books' }) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState([]);
  const [submitting, setSubmitting] = useState(false);

  function handleChange(e) {
    setValues({ ...values, [e.target.id]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setErrors([]);
    try {
      await onSubmit({
        ...values,
        availableCopies: parseInt(values.availableCopies, 10) || 0,
        publishedYear: parseInt(values.publishedYear, 10) || 0,
      });
    } catch (err) {
      setErrors(err.fieldErrors || [err.message]);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      {errors.length > 0 && (
        <div className="flash flash-error">
          <ul style={{ margin: 0, paddingLeft: '1.2rem' }}>
            {errors.map((e, i) => <li key={i}>{e}</li>)}
          </ul>
        </div>
      )}

      <div className="form-row">
        <label htmlFor="title">Title</label>
        <input id="title" type="text" required
               value={values.title} onChange={handleChange} />
      </div>

      <div className="form-row">
        <label htmlFor="author">Author</label>
        <input id="author" type="text" required
               value={values.author} onChange={handleChange} />
      </div>

      <div className="form-row">
        <label htmlFor="isbn">ISBN</label>
        <input id="isbn" type="text" required minLength={10} maxLength={20}
               value={values.isbn} onChange={handleChange} />
      </div>

      <div className="form-row">
        <label htmlFor="genre">Genre</label>
        <select id="genre" required value={values.genre} onChange={handleChange}>
          <option value="">-- Select a genre --</option>
          {GENRES.map((g) => <option key={g} value={g}>{g}</option>)}
        </select>
      </div>

      <div className="form-row">
        <label htmlFor="availableCopies">Available Copies</label>
        <input id="availableCopies" type="number" min="0" required
               value={values.availableCopies} onChange={handleChange} />
      </div>

      <div className="form-row">
        <label htmlFor="publishedYear">Published Year</label>
        <input id="publishedYear" type="number" min="1450" max="2100" required
               value={values.publishedYear} onChange={handleChange} />
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? 'Saving…' : submitLabel}
        </button>
        <Link className="btn" to={cancelTo}>Cancel</Link>
      </div>
    </form>
  );
}
