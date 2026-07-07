import { useState } from 'react';
import { Routes, Route, Link, Navigate } from 'react-router-dom';
import BookList from './BookList.jsx';
import BookDetail from './BookDetail.jsx';
import BookNew from './BookNew.jsx';
import BookEdit from './BookEdit.jsx';
import BookDelete from './BookDelete.jsx';
import { FlashContext } from './flash.js';

export default function App() {
  const [flash, setFlash] = useState(null);

  function showFlash(label, message) {
    setFlash({ label, message });
    setTimeout(() => setFlash(null), 4000);
  }

  return (
    <FlashContext.Provider value={showFlash}>
      <div className="page-shell">
        <nav>
          <Link to="/books">📚 All Books</Link>
          <Link to="/books/new">+ Add Book</Link>
        </nav>

        {flash && (
          <div className={`flash flash-${flash.label}`}>{flash.message}</div>
        )}

        <Routes>
          <Route path="/" element={<Navigate to="/books" replace />} />
          <Route path="/books" element={<BookList />} />
          <Route path="/books/new" element={<BookNew />} />
          <Route path="/books/:id" element={<BookDetail />} />
          <Route path="/books/:id/edit" element={<BookEdit />} />
          <Route path="/books/:id/delete" element={<BookDelete />} />
          <Route path="*" element={<p>404 — page not found</p>} />
        </Routes>
      </div>
    </FlashContext.Provider>
  );
}
