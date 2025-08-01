import logo from './logo.svg';
import './App.css';
import { useState } from 'react';

export default function Board() {
  const [squares, setSquares] = useState(Array(9).fill(null)); // Initialize squares state 
  const [xIsNext, setXIsNext] = useState(true);

  function handleClick(i) {
    if (squares[i] || calculateWinner(squares)) {
      return; // Ignore click if square is already filled or if there's a winner
    }
    const newSquares = squares.slice(); // Create a copy of the squares array
    newSquares[i] = xIsNext ? 'X' : 'O'; // Set the clicked square to 'X' or 'O'
    setSquares(newSquares); // Update the state with the new squares array
    setXIsNext(!xIsNext); // Toggle the next player
  }

  const winner = calculateWinner(squares); // Check for a winner
  let status;
  if (winner) {
    status = `Winner: ${winner}`; // Display the winner
  } else {
    status = `Next player: ${xIsNext ? 'X' : 'O'}`; // Display the next player
  }

  return (
    <>
      <div className="status">{status}</div>
      <div className="board-row">
        <Square value={squares[0]} onSquareClick={() => handleClick(0)} />
        <Square value={squares[1]} onSquareClick={() => handleClick(1)} />
        <Square value={squares[2]} onSquareClick={() => handleClick(2)} />
      </div>
      <div className="board-row">
        <Square value={squares[3]} onSquareClick={() => handleClick(3)} />
        <Square value={squares[4]} onSquareClick={() => handleClick(4)} />
        <Square value={squares[5]} onSquareClick={() => handleClick(5)} />
      </div>
      <div className="board-row">
        <Square value={squares[6]} onSquareClick={() => handleClick(6)} />
        <Square value={squares[7]} onSquareClick={() => handleClick(7)} />
        <Square value={squares[8]} onSquareClick={() => handleClick(8)} />
      </div>
    </>
  );
}

function Square({value, onSquareClick}) {
  return (
    <button className="square" onClick={onSquareClick}>{value}</button>
  );
}

function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a]; // Return the winner ('X' or 'O')
    }
  }
  
  return null; // No winner found
}
