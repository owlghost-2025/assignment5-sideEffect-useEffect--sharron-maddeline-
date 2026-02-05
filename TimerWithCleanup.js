import React, { useState, useEffect } from 'react';

function TimerWithCleanup() {
  const [timer, setTimer] = useState(0);

  useEffect(() => {

    const intervalId = setInterval(() => {
      setTimer(prevTimer => prevTimer + 1);
    }, 1000); 
    
    return () => {
      clearInterval(intervalId);
      console.log('Timer cleaned up - interval cleared');
    };
  }, []);
  return (
    <div>
    <center>
    <div style={{ padding: '20px', border: '2px solid #7762d6', marginBottom: '20px', width:'450px', textAlign:'center' }}>
      <p style={{ fontSize: '24px', fontWeight: 'bold' }}>
        Timer: <span style={{ color: '#2196F3' }}>{timer}</span> seconds
      </p>
    </div></center></div>
  );
}

export default TimerWithCleanup;
