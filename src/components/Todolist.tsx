import React, { useState } from "react";

interface Todo {
    id: number;
    text: string;
    completed: boolean;
}

const initialTodos: Todo[] = [
    { id: 1, text: "Buy groceries", completed: false },
    { id: 2, text: "Walk the dog", completed: true },
    { id: 3, text: "Read a book", completed: false },
    { id: 4, text: "Write TypeScript", completed: false },
];

const Todolist: React.FC = () => {
    const [todos, setTodos] = useState<Todo[]>(initialTodos);
    const [newText, setNewText] = useState("");

    const toggle = (id: number) =>
        setTodos((t) => t.map((item) => (item.id === id ? { ...item, completed: !item.completed } : item)));

    const addTodo = () => {
        const text = newText.trim();
        if (!text) return;
        const next: Todo = { id: Date.now(), text, completed: false };
        setTodos((t) => [next, ...t]);
        setNewText("");
    };

    const remove = (id: number) => setTodos((t) => t.filter((item) => item.id !== id));

    return (
        <div style={{ maxWidth: 480, margin: 20, fontFamily: "system-ui, sans-serif" }}>
            <h3>Todo List</h3>

            <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
                <input
                    value={newText}
                    onChange={(e) => setNewText(e.target.value)}
                    placeholder="Add todo..."
                    style={{ flex: 1, padding: 8 }}
                />
                <button onClick={addTodo} style={{ padding: "8px 12px" }}>
                    Add
                </button>
            </div>

            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {todos.map((todo) => (
                    <li
                        key={todo.id}
                        style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            padding: "8px 10px",
                            borderBottom: "1px solid #eee",
                        }}
                    >
                        <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }}>
                            <input type="checkbox" checked={todo.completed} onChange={() => toggle(todo.id)} />
                            <span style={{ textDecoration: todo.completed ? "line-through" : "none" }}>{todo.text}</span>
                        </label>
                        <button onClick={() => remove(todo.id)} style={{ marginLeft: 12 }}>
                            Remove
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Todolist;