import { useState } from 'react';
import './App.css';

function App() {
  const [num, setNum] = useState(0);
  return (
    <div className='app-container'>
      <h1><span className='number-label'>Current number:</span> {""}
      <span className='counter-number'>{num}</span>
      </h1>
      <div className='button-container'>
        <button className='counter-button' onClick = {() => setNum(num + 1)}>Add One</button>
        <button className='counter-button' onClick = {() => setNum(num - 1)}>Subtract One</button>
      </div>
    </div>
  );
}

export default App;
