import React, { useState, useEffect } from 'react';


function ToggleMessage() {
    const [count, setCount] = useState(0);

    useEffect(() => {
    console.log('Count Changed');
    }, [count]); 

    return (
        <div>
        <center>
    <div style={{ padding: '20px', border: '2px solid #ba754a', marginBottom: '20px', width:'200px', textAlign:'center' }}>
        <p>Current Count: <strong>{count}</strong></p>
        <button 
        onClick={() => setCount(count + 1)}
        style={{ padding: '10px 20px', fontSize: '16px', color: 'red' }}
        >
        Increase Count
        </button>
        <p>
        </p>
    </div></center></div>
    );
}

export default ToggleMessage;
