// App.jsx
import React from 'react';
import { Provider } from 'react-redux';
import { store } from './redux/store';
import TaskInput from './components/TaskInput';
import Board from './components/Board';

function App() {
  return (
    <Provider store={store}>
      <div className="app">
        <h1>Kanban Board</h1>
        <TaskInput />
        <Board />
      </div>
    </Provider>
  );
}

export default App;
