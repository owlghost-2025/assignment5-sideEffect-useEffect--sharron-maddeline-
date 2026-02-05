import React, { useState, useEffect } from 'react';

function FetchOnStateChange() {
    const [category, setCategory] = useState('posts');
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
    const fetchData = async () => {
        try {
        setLoading(true);
        const response = await fetch(
            `https://jsonplaceholder.typicode.com/${category}?_limit=5`
        );
        const result = await response.json();
        setData(result);
        } catch (err) {
        console.error('Fetch error:', err);
        } finally {
        setLoading(false);
        }
    };

    fetchData();
    }, [category]); 

    const categories = ['posts', 'users', 'comments', 'todos'];

    return (
        <div>
        <center>
    <div style={{ padding: '20px', border: '2.5px solid #b947d6', marginBottom: '20px',width:'700px', textAlign:'center' }}>
        <div style={{ marginBottom: '15px' }}>
        <label>Select Category: </label>
        <select 
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            style={{ padding: '8px', marginLeft: '10px', fontSize: '14px' }}
        >
            {categories.map((cat) => (
            <option key={cat} value={cat}>
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </option>
            ))}
        </select>
        </div>

        {loading && <p style={{ color: '#2196F3' }}>Loading {category}...</p>}

        {!loading && data.length > 0 && (
        <div>
            <ul style={{ maxHeight: '200px', overflowY: 'auto', fontSize: '14px' }}>
            {data.slice(0, 5).map((item, index) => (
                <li key={index} style={{ marginBottom: '8px', paddingBottom: '8px', borderBottom: '1px solid #eee' }}>
                {item.title || item.name || item.body || JSON.stringify(item).substring(0, 50)}
                </li>
            ))}
            </ul>
        </div>
        )}
    </div></center></div>
    );
}

export default FetchOnStateChange;
