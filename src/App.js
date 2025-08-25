import logo from './logo.svg';
import './App.css';
import { useState } from 'react';

function App() {
const[count,setCount]=useState(0);
const increase=()=>setCount(count+1);
const decrease=()=>setCount(count-1);
const reset=()=>setCount(0);
  return (
    <div className="App">
<h1>Counter App</h1>
<h2>{count}</h2>
<button onClick={increase}>increase</button>
<button onClick={decrease}>decrease</button>
<button onClick={reset}>reset</button>  
    </div>
  );
}
export default App;
