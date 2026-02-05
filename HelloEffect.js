import React, { useEffect } from 'react';

function HelloEffect() {
  useEffect(() => {
    console.log('Component Mounted');
  }, []);

  return (
    <div >
    </div>
  );
}

export default HelloEffect;
