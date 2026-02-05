import logo from './logo.svg';
import './App.css';
import { useState } from 'react';

function App() {

  const [count, setCount] = useState(0);
  const terminator = () => console.log("I'll be back.");
  const forrest = () => console.log("Life is like a box of chocolates. You never know what you're gonna get.");
  const society = () => console.log("Carpe diem. Seize the day, boys. Make your lives extraordinary.");
  const titanic = () => console.log("To make each day count.");
  const avengers = () => console.log("I love you three thousand.");
  const [input, setInput] = useState("");
  const asd = () => console.log(input)

  return (
    <div className="App">
      <div>
        <button onClick={() => setCount(count+1)}>+</button>
        <button onClick={() => setCount(count-1)}>-</button>
        <div>
          {count}
        </div>
      </div>
      <div>
        <button onClick={terminator}>Terminator 2: Judgment Day</button>
        <button onClick={forrest}>Forrest Gump</button>
        <button onClick={society}>Dead Poets Society</button>
        <button onClick={titanic}>Titanic</button>
        <button onClick={avengers}>Avengers: Endgame</button>
      </div>
      <div>
        <input onChange={(e) => setInput(e.target.value)}></input>
        <button onClick={asd}>btn</button>
      </div>
    </div>
  );
}

export default App;
