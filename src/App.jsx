import { useState } from "react";
import "./App.css";
import { useEffect } from "react";

function App() {
  //Core todos array
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved
      ? JSON.parse(saved)
      : [
          {
            id: 1,
            text: "Learn React basics",
            completed: false,
          },
          {
            id: 2,
            text: "Build a Todo App",
            completed: false,
          },
          {
            id: 3,
            text: "Add localStorage persistence",
            completed: false,
          },
          {
            id: 4,
            text: "Refactor code for practice",
            completed: false,
          },
        ];
  });
  const [newTodo, setNewTodos] = useState("");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = () => {
    if (!newTodo.trim()) return;
    const newTodoobj = {
      id: Date.now(),
      text: newTodo,
      completed: false,
    };
    setTodos([...todos, newTodoobj]), setNewTodos("");
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };
  return (
    <>
      <div className="bg-gradient-to-b from-pink-400 to-amber-200 h-screen w-screen">
        <div className="flex flex-col items-center justify-center pt-10">
          <h1 className="text-4xl">Todo Local</h1>
          {/* Input */}
          <div className="flex flex-col mt-10">
            <input
              className="border p-2 rounded"
              placeholder="Add a Todo..."
              type="text"
              value={newTodo}
              onChange={(e) => setNewTodos(e.target.value)}
            />
            <button
              className="bg-blue-500 text-white px-4 rounded mt-5 mb-10"
              onClick={addTodo}
            >
              Add todo
            </button>
          </div>
          <ul>
            {todos.map((todo) => (
              <li
                key={todo.id}
                className="flex justify-between items-center bg-white p-2 mb-2 rounded shadow"
              >
                <span
                  onClick={() => toggleTodo(todo.id)}
                  className={`cursor-pointer ${
                    todo.completed ? "line-through text-gray-500" : ""
                  }`}
                >
                  {todo.text}
                </span>
                <button
                  onClick={() => deleteTodo(todo.id)}
                  className="text-red-500"
                >
                  Delete a todo
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}

export default App;
