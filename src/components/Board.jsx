// components/Board.jsx
import React from 'react';
import Column from './Column';
import "../index.css"

function Board() {
  return (
    <div className="board">
      <Column status="todo" title="To Do" />
      <Column status="in-progress" title="In Progress" />
      <Column status="done" title="Done" />
    </div>
  );
}

export default Board;
