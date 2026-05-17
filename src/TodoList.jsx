import { useEffect, useState } from "react";
import List from '@mui/material/List';
import TodoItem from "./TodoItem";
import TodoForm from "./TodoForm";
import { Box } from "@mui/material";
import Typography from '@mui/material/Typography';

const initialTodos = [
    { id: 1, text: "Learn React", completed: true },
    { id: 2, text: "Build a project", completed: true },
    { id: 3, text: "Push to github", completed: true },
    { id: 4, text: "Deploy the project", completed: true }
]

export default function TodoList() {
    const [todos, setTodos] = useState(() => {
        const data = localStorage.getItem("todos2");
        if (!data) return [];
        return JSON.parse(data);
    });

    const [editId, setEditId] = useState(null);
    const [text, setText] = useState("");

    useEffect(() => {
        localStorage.setItem("todos2", JSON.stringify(todos));
    }, [todos])

    function removeTodo(id) {
        setTodos((prevTodos) => {
            return (
                prevTodos.filter((todo) => todo.id !== id)
            );
        });
    };

    function startEdit(id) {
        const todoToEdit = todos.find((todo) => todo.id === id);
        if (!todoToEdit) return;

        setEditId(id);
        setText(todoToEdit.text);
    }

    function toggleTodo(id) {
        setTodos((prevTodos) => (
            prevTodos.map((todo) => {
                if (todo.id === id) {
                    return { ...todo, completed: !todo.completed }
                }
                return todo;
            })
        ))
    }

    function addTodo(text) {
        const trimmed = text.trim();
        if (!trimmed) return;

        if (editId !== null) {
            setTodos((prevTodos) => {
                return prevTodos.map((todo) => {
                    if (todo.id === editId) {
                        return { ...todo, text: trimmed };
                    }
                    return todo;
                });
            });
            setEditId(null);
        } else {
            setTodos((prevTodos) => {
                return [...prevTodos, { id: crypto.randomUUID(), completed: false, text: trimmed }];
            });
        }

        setText("");
    }

    return (
        <>
            <Box sx={{
                display: "flex",
                justifyContent: "center",
                flexDirection: "column",
                alignItems: "center",
                m: 5
            }}>
                <Typography variant="h3" component="div" sx={{ flexGrow: 1 }}>
                    Todos
                </Typography>
                <List sx={{ width: '100%', maxWidth: 360, bgcolor: 'background.paper' }}>
                    {todos.map((todo) => {
                        return <TodoItem
                            todo={todo}
                            key={todo.id}
                            remove={removeTodo}
                            toggle={toggleTodo}
                            edit={startEdit}
                        />
                    })}
                    <TodoForm add={addTodo} text={text} setText={setText} editId={editId} />
                </List>
            </Box>
        </>
    )
}
