import React, { useState, useEffect } from 'react';

function UpdateDocTitle() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]); 

  return (
        <div>
        <center>
    <div style={{ padding: '20px', border: '2px solid #e49d9d', marginBottom: '20px', width:'350px', textAlign:'center',  }}>
      <p>Current Count: <strong>{count}</strong></p>
      <button 
        onClick={() => setCount(count + 1)}
        style={{ padding: '10px 20px', fontSize: '16px' }}
      >
        Increase Count
      </button>
    </div></center></div>
  );
}

export default UpdateDocTitle;
