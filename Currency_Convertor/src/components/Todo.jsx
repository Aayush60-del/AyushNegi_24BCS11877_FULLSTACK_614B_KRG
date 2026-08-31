import { useState } from "react";
import Box from "./Box";

function Todo() {
    const [todos, setTodos] = useState([]);
    const [input, setInput] = useState("");

    function addTodo(event) {
        event.preventDefault();

        const text = input.trim();
        if (!text) {
            return;
        }

        setTodos((prevTodos) => [
            ...prevTodos,
            { id: crypto.randomUUID(), text, completed: false },
        ]);
        setInput("");
    }

    function toggleTodo(id) {
        setTodos((prevTodos) =>
            prevTodos.map((todo) =>
                todo.id === id
                    ? { ...todo, completed: !todo.completed }
                    : todo,
            ),
        );
    }

    function deleteTodo(id) {
        setTodos((prevTodos) =>
            prevTodos.filter((todo) => todo.id !== id),
        );
    }

    const remainingCount = todos.filter((todo) => !todo.completed).length;

    return (
        <section className="todo-container" aria-labelledby="todo-heading">
            <header className="todo-header">
                <p className="eyebrow">Stay on track</p>
                <h1 id="todo-heading">Todo List</h1>
                <p className="todo-subtitle">A simple place for everything you need to do.</p>
            </header>

            <form className="todo-input-group" onSubmit={addTodo}>
                <label className="sr-only" htmlFor="new-todo">
                    New todo
                </label>
                <input
                    id="new-todo"
                    type="text"
                    value={input}
                    placeholder="What needs to be done?"
                    onChange={(event) => setInput(event.target.value)}
                    autoComplete="off"
                />

                <button type="submit" disabled={!input.trim()}>
                    Add task
                </button>
            </form>

            {todos.length > 0 ? (
                <>
                    <div className="todo-summary" aria-live="polite">
                        <span>{remainingCount} {remainingCount === 1 ? "task" : "tasks"} left</span>
                        <span>{todos.length} total</span>
                    </div>
                    <ul className="todo-list">
                        {todos.map((todo) => (
                            <Box
                                key={todo.id}
                                todo={todo}
                                onToggle={toggleTodo}
                                onDelete={deleteTodo}
                            />
                        ))}
                    </ul>
                </>
            ) : (
                <div className="empty-state">
                    <span aria-hidden="true">&#10003;</span>
                    <h2>You&apos;re all caught up</h2>
                    <p>Add your first task above.</p>
                </div>
            )}
        </section>
    );
}

export default Todo;
