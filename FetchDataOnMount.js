import React, { useState, useEffect } from 'react';

function FetchDataOnMount() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          'https://jsonplaceholder.typicode.com/posts?_limit=5'
        );
        const data = await response.json();
        setPosts(data);
        setError(null);
      } catch (err) {
        setError('Failed to fetch data');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);
  return (
    <div>
    <center>
    <div style={{ padding: '20px', border: '2.5px solid #d0107d', marginBottom: '20px',width:'600px', textAlign:'center' }}>
      {loading && <p style={{ color: '#2196F3' }}>Loading posts...</p>}
      {error && <p style={{ color: '#f44336' }}>{error}</p>}
      
      {!loading && !error && (
        <div>
          <ul style={{ maxHeight: '200px', overflowY: 'auto' }}>
            {posts.map((post) => (
              <li key={post.id} style={{ marginBottom: '10px', paddingBottom: '10px', borderBottom: '1px solid #eee' }}>
                <strong>{post.title}</strong>
                <p style={{ fontSize: '14px', color: '#666' }}>{post.body.substring(0, 50)}...</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div></center></div>
  );
}

export default FetchDataOnMount;
