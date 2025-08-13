import React from "react";
import Die from "./Components/Die"
import ReactConfetti from "react-confetti";

export default function App () {
  const [dice, setDice] = React.useState(() => generateAllNewDice());
  const [time, setTime] = React.useState(0);

  const gameWon = dice.every(die => die.isHeld) && dice.every(die => die.value === dice[0].value);

  function generateAllNewDice() {
    let newDice = [];
    for (var i = 0; i < 10; i++) {
      const number = Math.floor((Math.random() * 6) + 1);
      newDice.push({id: i, value: number, isHeld: false});
    }
    return newDice;
  }

  const diceElements = dice.map(dieObj => (<Die key={dieObj.id} value={dieObj.value} isHeld={dieObj.isHeld} hold={() => hold(dieObj.id)} />))

  function rollDice() {
    if (!gameWon) {
      setDice(prevDice => {
      return prevDice.map(die => {
        return !die.isHeld ? {...die, value: Math.floor((Math.random() * 6) + 1)} : die;
      })
      });
      setTime(prevTime => prevTime + 1);
    }
    else {
      setDice(generateAllNewDice());
      setTime(0);
    }
  }

  function hold(id) {
    setDice(prevDice => {
      return prevDice.map(die => {
        return die.id === id ? {...die, isHeld: !die.isHeld} : die;
      })
    })
  }

  return (
    <main>
      {gameWon && <ReactConfetti />}
      <h1 className="title">Tenzies</h1>
      <p className="instructions">Roll until all dice are the same. Click each die to freeze it at its current value between rolls.</p>
      <h3 className="number-of-rolls">You have rolled <strong>{time}</strong> times</h3>

      <div className="dice-container">
        {diceElements}
      </div>

      <button onClick={rollDice} className="rollBtn">{gameWon ? "New Game" : "Roll"}</button>
    </main>
  )
} 