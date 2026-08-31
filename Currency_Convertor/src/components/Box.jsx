function Box({ todo, onToggle, onDelete }) {
    return (
        <li className={`box ${todo.completed ? "completed" : ""}`}>
            <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => onToggle(todo.id)}
                aria-label={`Mark ${todo.text} as ${todo.completed ? "incomplete" : "complete"}`}
            />
            <span className="todo-text">{todo.text}</span>
            <button
                className="delete-button"
                type="button"
                onClick={() => onDelete(todo.id)}
                aria-label={`Delete ${todo.text}`}
                title="Delete task"
            >
                <span aria-hidden="true">&times;</span>
            </button>
        </li>
    );
}

export default Box;
