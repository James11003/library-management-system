const BASE = '/api/books';

async function request(url, options = {}) {
  const res = await fetch(url, options);
  if (res.status === 204) return null;
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const message =
      data.error ||
      (Array.isArray(data.errors) && data.errors.join('; ')) ||
      `HTTP ${res.status}`;
    const err = new Error(message);
    err.status = res.status;
    err.fieldErrors = data.errors || null;
    throw err;
  }
  return data;
}

function sendJson(url, method, body) {
  return request(url, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}

export const fetchBooks = () => request(BASE);
export const fetchBook = (id) => request(`${BASE}/${id}`);
export const createBook = (payload) => sendJson(BASE, 'POST', payload);
export const updateBook = (id, payload) => sendJson(`${BASE}/${id}`, 'PUT', payload);
export const deleteBook = (id) => request(`${BASE}/${id}`, { method: 'DELETE' });
export const patchAvailableCopies = (id, copies) =>
  sendJson(`${BASE}/${id}/available`, 'PATCH', { availableCopies: copies });
