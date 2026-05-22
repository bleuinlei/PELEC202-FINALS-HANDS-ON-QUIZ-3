import React, { useState } from 'react';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { store, addTask, deleteTask } from './store';
import './App.css';

function TaskDashboard() {
  const [taskInput, setTaskInput] = useState('');
  const dispatch = useDispatch();
  const tasks = useSelector((state) => state.tasks.items);

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!taskInput.trim()) return;

    dispatch(addTask(taskInput));
    setTaskInput('');
  };

  return (
    <div className="app-dashboard-container">
      <div className="glass-card">
        <header className="card-header">
          <h1 className="dashboard-title">Task Manager</h1>
        </header>

        <form onSubmit={handleAddTask} className="task-form">
          <input
            type="text"
            value={taskInput}
            onChange={(e) => setTaskInput(e.target.value)}
            placeholder="Enter a new task..."
            className="task-input"
          />
          <button type="submit" className="add-btn">
            Add
          </button>
        </form>

        <div className="task-display-area">
          {tasks.length === 0 ? (
            <p className="empty-state">No added tasks yet</p>
          ) : (
            <ul className="task-list">
              {tasks.map((task) => (
                <li key={task.id} className="task-item animate-slide">
                  <div className="task-content-left">
                    <span className="bullet-indicator"></span>
                    <span className="task-text">{task.text}</span>
                  </div>
                  <button 
                    onClick={() => dispatch(deleteTask(task.id))} 
                    className="done-btn"
                    title="Mark as Done"
                  >
                    ✓
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <Provider store={store}>
      <TaskDashboard />
    </Provider>
  );
}

export default App;