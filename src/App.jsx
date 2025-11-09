import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    console.log("useEffect eseguito");
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=5")
      .then((res) => res.json())
      .then((data) => {
        console.log("Dati ricevuti:", data); // verifica risposta API
        setPosts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Errore API:", err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <h1>Mini Demo OpenAPI</h1>
        {loading ? (
          <p>Caricamento dati...</p>
        ) : (
          <ul style={{ textAlign: "left", maxWidth: "600px" }}>
            {posts.map((post) => (
              <li key={post.id} style={{ marginBottom: "20px" }}>
                <strong>{post.title}</strong>
                <p>{post.body}</p>
              </li>
            ))}
          </ul>
        )}
      </header>
    </div>
  );
}

export default App;


