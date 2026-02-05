import React, { useState } from 'react';
import './App.css';


import HelloEffect from './components/HelloEffect';
import ToggleMessage from './components/ToggleMessage';
import UpdateDocTitle from './components/UpdateDocTitle';
import TimerWithCleanup from './components/TimerWithCleanup';
import ConditionalEffect from './components/ConditionalEffect';
import FetchDataOnMount from './components/FetchDataOnMount';
import FetchOnStateChange from './components/FetchOnStateChange';

function App() {
  const [visibleTasks, setVisibleTasks] = useState({
    task1: true,
    task2: true,
    task3: true,
    task4: true,
    task5: true,
    task6: true,
    task7: true,
    task8: true,
  });

  const toggleTask = (taskName) => {
    setVisibleTasks(prev => ({
      ...prev,
      [taskName]: !prev[taskName]
    }));
  };

  const toggleStyle = {
    padding: '8px 12px',
    margin: '5px',
    backgroundColor: '#2196F3',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '12px'
  };

  return (
    <div className="App" style={{ padding: '20px', maxWidth: '1000px', margin: '0 auto' }}>
      <header style={{ marginBottom: '30px', textAlign: 'center' }}>
      </header>


      <main>
        {visibleTasks.task1 && <HelloEffect />}
        {visibleTasks.task2 && <ToggleMessage />}
        {visibleTasks.task3 && <UpdateDocTitle />}
        {visibleTasks.task4 && <TimerWithCleanup />}
        {visibleTasks.task5 && <ConditionalEffect />}
        {visibleTasks.task6 && <FetchDataOnMount />}
        {visibleTasks.task7 && <FetchOnStateChange />}
      </main>

      <footer style={{ marginTop: '0px', paddingTop: '0px', borderTop: '2px solid #cc4a4a', color: '#47cb8b', textAlign: 'center',  }}>
        <p style={{ fontSize: '25px' }}>Sharron M.</p>
      </footer>
    </div>
  );
}

export default App;
