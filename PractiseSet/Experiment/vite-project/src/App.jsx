import { useMemo, useReducer, useState } from 'react';
import './App.css';

const initialTasks = [
  {
    id: 1,
    title: 'Review data structures notes',
    subject: 'Computer Science',
    due: 'Today',
    completed: false,
  },
  {
    id: 2,
    title: 'Complete calculus practice set',
    subject: 'Mathematics',
    due: 'Tomorrow',
    completed: false,
  },
  {
    id: 3,
    title: 'Read chapter 4',
    subject: 'Physics',
    due: 'Friday',
    completed: true,
  },
];

function taskReducer(tasks, action) {
  switch (action.type) {
    case 'add':
      return [
        {
          id: Date.now(),
          title: action.title,
          subject: 'Personal study',
          due: 'No date',
          completed: false,
        },
        ...tasks,
      ];
    case 'toggle':
      return tasks.map((task) =>
        task.id === action.id ? { ...task, completed: !task.completed } : task,
      );
    case 'delete':
      return tasks.filter((task) => task.id !== action.id);
    default:
      return tasks;
  }
}

function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li className={`task-item${task.completed ? ' task-item--complete' : ''}`}>
      <button
        className="task-check"
        type="button"
        onClick={() => onToggle(task.id)}
        aria-label={task.completed ? `Mark ${task.title} as active` : `Mark ${task.title} as complete`}
        aria-pressed={task.completed}
      >
        {task.completed ? '✓' : ''}
      </button>

      <div className="task-copy">
        <h3>{task.title}</h3>
        <p>{task.subject}</p>
      </div>

      <span className={`task-due${task.due === 'Today' && !task.completed ? ' task-due--today' : ''}`}>
        {task.due}
      </span>

      <button className="delete-button" type="button" onClick={() => onDelete(task.id)}>
        Delete
      </button>
    </li>
  );
}

function App() {
  const student = {
    name: 'Ayush Negi',
    email: 'ayushnegi34@gmail.com',
    year: '3rd Year',
  };

  const [tasks, dispatch] = useReducer(taskReducer, initialTasks);
  const [newTask, setNewTask] = useState('');
  const [filter, setFilter] = useState('all');

  const completedTasks = useMemo(
    () => tasks.filter((task) => task.completed).length,
    [tasks],
  );
  const activeTasks = tasks.length - completedTasks;
  const progress = tasks.length ? Math.round((completedTasks / tasks.length) * 100) : 0;

  const visibleTasks = useMemo(() => {
    if (filter === 'active') return tasks.filter((task) => !task.completed);
    if (filter === 'completed') return tasks.filter((task) => task.completed);
    return tasks;
  }, [filter, tasks]);

  function handleSubmit(event) {
    event.preventDefault();
    const title = newTask.trim();
    if (!title) return;

    dispatch({ type: 'add', title });
    setNewTask('');
    setFilter('all');
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="#dashboard" aria-label="StudyHub dashboard">
          study<span>hub</span>
        </a>
        <div className="student-chip" aria-label={`${student.name}, ${student.year}`}>
          <span className="student-avatar" aria-hidden="true">AN</span>
          <span>
            <strong>{student.name}</strong>
            <small>{student.year}</small>
          </span>
        </div>
      </header>

      <section className="welcome" id="dashboard" aria-labelledby="welcome-title">
        <div>
          <p className="eyebrow">Your study space</p>
          <h1 id="welcome-title">Good morning, Ayush.</h1>
          <p className="welcome-copy">Keep today clear, focused, and moving forward.</p>
        </div>

        <div className="progress-panel" aria-label={`${progress}% of tasks completed`}>
          <div className="progress-panel__heading">
            <span>Weekly progress</span>
            <strong>{progress}%</strong>
          </div>
          <div className="progress-track" aria-hidden="true">
            <span style={{ width: `${progress}%` }} />
          </div>
          <p>{completedTasks} of {tasks.length} tasks complete</p>
        </div>
      </section>

      <section className="overview" aria-label="Task overview">
        <article className="stat-card">
          <span>All tasks</span>
          <strong>{tasks.length}</strong>
        </article>
        <article className="stat-card stat-card--active">
          <span>To do</span>
          <strong>{activeTasks}</strong>
        </article>
        <article className="stat-card stat-card--done">
          <span>Completed</span>
          <strong>{completedTasks}</strong>
        </article>
      </section>

      <section className="tasks-section" aria-labelledby="tasks-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Plan for today</p>
            <h2 id="tasks-title">My tasks</h2>
          </div>
          <div className="filter-tabs" role="group" aria-label="Task filter">
            {['all', 'active', 'completed'].map((option) => (
              <button
                key={option}
                className={filter === option ? 'is-selected' : ''}
                type="button"
                onClick={() => setFilter(option)}
              >
                {option === 'all' ? 'All' : option === 'active' ? 'To do' : 'Done'}
              </button>
            ))}
          </div>
        </div>

        <form className="task-form" onSubmit={handleSubmit}>
          <label className="sr-only" htmlFor="new-task">Add a task</label>
          <input
            id="new-task"
            value={newTask}
            onChange={(event) => setNewTask(event.target.value)}
            placeholder="What do you want to study?"
          />
          <button type="submit">Add task</button>
        </form>

        {visibleTasks.length ? (
          <ul className="task-list">
            {visibleTasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onToggle={(id) => dispatch({ type: 'toggle', id })}
                onDelete={(id) => dispatch({ type: 'delete', id })}
              />
            ))}
          </ul>
        ) : (
          <p className="empty-state">No tasks here yet.</p>
        )}
      </section>

      <footer className="footer">
        <span>{student.email}</span>
        <span>StudyHub</span>
      </footer>
    </main>
  );
}

export default App;
