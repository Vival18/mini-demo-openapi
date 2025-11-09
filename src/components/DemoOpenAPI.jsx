import React, { useEffect, useState } from "react";

const DemoOpenAPI = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    console.log("useEffect eseguito");

    // Chiamata API OpenAPI
fetch("https://jsonplaceholder.typicode.com/posts?_limit=5")
  .then((res) => res.json())
  .then((data) => {
    console.log(data); // ✅ Log corretto, mostra i dati ricevuti
    setPosts(data);
    setLoading(false);
  })
  .catch((err) => {
    console.error("Errore API:", err);
    setLoading(false);
  });

  }, []);

  if (loading) return <p>Caricamento dati...</p>;

  return (
    <div>
      <h2>Mini Demo OpenAPI</h2>
      <ul>
        {posts.map((post) => (
          <li key={post.id}>
            <strong>{post.title}</strong>
            <p>{post.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default DemoOpenAPI;
