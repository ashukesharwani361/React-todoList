import TextField from "@mui/material/TextField";
import ListItem from '@mui/material/ListItem';
import Create from "@mui/icons-material/Create";
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';




export default function TodoForm({ add, text, setText, editId }) {
    function handleChange(e) {
        setText(e.target.value);
    }

    function handleSubmit(e) {
        e.preventDefault();
        add(text);
    }

    return (
        <>
            <ListItem>
                <form onSubmit={handleSubmit}>
                    <TextField
                        id="standard-basic"
                        label={editId !== null ? "Edit task" : "Enter any task"}
                        variant="standard"
                        onChange={handleChange}
                        value={text}
                        slotProps={{
                            input: {
                                endAdornment: (
                                    <InputAdornment position="end" >
                                        <IconButton label={editId !== null ? "update todo" : "create todo"} type="submit" edge="end">
                                            <Create />
                                        </IconButton>
                                    </InputAdornment>
                                ),
                            },
                        }}
                    />
                </form>
            </ListItem >
        </>
    )
}

