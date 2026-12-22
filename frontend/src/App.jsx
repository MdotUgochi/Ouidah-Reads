import { useEffect, useState } from "react";

const MEMBER_ID = 1;
const API = "http://127.0.0.1:8000/api";

function App() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  function loadBooks() {
    fetch(`${API}/books/`)
      .then((res) => res.json())
      .then((data) => {
        setBooks(data.books);
        setLoading(false);
      })
      .catch(() => {
        setError("Could not load books");
        setLoading(false);
      });
  }

  useEffect(() => {
    loadBooks();
  }, []);

  function borrow(bookId) {
    fetch(`${API}/borrow/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ member_id: MEMBER_ID, book_id: bookId }),
    })
      .then((res) => res.json())
      .then((data) => {
        setMessage(data.message || data.error);
        loadBooks();
      })
      .catch(() => setMessage("Could not borrow book"));
  }

  if (loading) return <p>Loading books...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <h1>Ouidah Reads</h1>
      {message && <p>{message}</p>}
      {books.map((book) => (
        <div key={book.id}>
          <strong>{book.title}</strong> — {book.author} —{" "}
          {book.available ? "Available" : "On loan"}
          {book.available && (
            <button onClick={() => borrow(book.id)}>Borrow</button>
          )}
        </div>
      ))}
    </div>
  );
}

export default App;