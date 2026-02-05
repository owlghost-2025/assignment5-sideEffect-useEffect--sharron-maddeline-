import React, { useState, useEffect } from 'react';


function ConditionalEffect() {
  const [isOn, setIsOn] = useState(false);

  useEffect(() => {
    if (isOn) {
      console.log('Effect is running');
    }
  }, [isOn]); 

  return (
    <div>
    <center>
    <div style={{ padding: '20px', border: '2px solid #f60000', marginBottom: '20px', width:'500px', textAlign:'center' }}>
      <p>
        Toggle Status: <strong style={{ color: isOn ? '#4CAF50' : '#999' }}>
          {isOn ? 'ON' : 'OFF'}
        </strong>
      </p>
      <button 
        onClick={() => setIsOn(!isOn)}
        style={{ 
          padding: '10px 20px', 
          fontSize: '16px',
          backgroundColor: isOn ? '#4CAF50' : '#999',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        Toggle
      </button>
    </div></center></div>
  );
}

export default ConditionalEffect;
