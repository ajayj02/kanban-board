// components/TaskCard.jsx
import React, { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { moveTask, deleteTask, updateTaskStatus } from '../redux/slices/taskSlice';

function TaskCard({ task }) {
  const dispatch = useDispatch();

  const handleMove = (direction) => {
    dispatch(moveTask({ id: task.id, direction }));
  };

  const handleDelete = () => {
    dispatch(deleteTask(task.id));
  };

  const handleDragStart = (e) => {
    e.dataTransfer.setData('taskId', task.id);
  };

  useEffect(() => {
    const listener = (e) => {
      const { id, status } = e.detail;
      if (id === task.id) {
        dispatch(updateTaskStatus({ id, status }));
      }
    };
    window.addEventListener('updateTaskStatus', listener);
    return () => {
      window.removeEventListener('updateTaskStatus', listener);
    };
  }, [dispatch, task.id]);

  return (
    <div
      className="task-card"
      draggable
      onDragStart={handleDragStart}
    >
      <p>{task.title}</p>
      <div className="buttons">
        <button
          onClick={() => handleMove('left')}
          disabled={task.status === 'todo'}
        >
          ◀
        </button>
        <button
          onClick={() => handleMove('right')}
          disabled={task.status === 'done'}
        >
          ▶
        </button>
        <button onClick={handleDelete}>✖</button>
      </div>
    </div>
  );
}

export default TaskCard;
