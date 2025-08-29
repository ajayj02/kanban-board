// components/Column.jsx
import React from 'react';
import { useSelector } from 'react-redux';
import TaskCard from './TaskCard';

function Column({ status, title }) {
  const tasks = useSelector((state) =>
    state.tasks.filter((task) => task.status === status)
  );
  const task = useSelector((state) => state.tasks)
  console.log("task", task)
  return (
    <div
      className="column"
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        const id = e.dataTransfer.getData('taskId');
        const event = new CustomEvent('updateTaskStatus', {
          detail: { id, status },
        });
        window.dispatchEvent(event);
      }}
    >
      <h2>{title}</h2>

      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} />
      ))}
    </div>
  );
}

export default Column;
