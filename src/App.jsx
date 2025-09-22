import React, { useEffect, useState } from 'react';
import './App.css';
import { getposts } from './api/index.jsx';
import PostCard from "./components/PostCards.jsx"

function App() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getposts().then((result) => {
        if (result && result.results) {    
          setData(result.results);
        } else {
          setData([]);
        }
      })
      .catch((err) => {
        console.error("Error fetching posts:", err);
        setError(err.message || "Unknown error");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="App">Loading…</div>;
  }

  if (error) {
    return <div className="App">Error: {error}</div>;
  }

  return (
    <div className="App">
      <ul>
  {data.map(user => (
    <li key={user.login.uuid}>
      <PostCard
        gender={user.gender}
        name={`${user.name.title} ${user.name.first} ${user.name.last}`}
         location={`${user.location.city} ${user.location.street}`}
      />
      

    </li>
  ))}
</ul>

    </div>
  );
}

export default App;
