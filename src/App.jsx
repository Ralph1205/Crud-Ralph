import React, { useEffect, useRef, useState } from "react";

function App() {
  const [name, setName] = useState("");
  const [users, setUsers] = useState([]);
  const [editId, setEditId] = useState(null);

  const inputRef = useRef(null);

  const saveToLocalStorage = (data) => {
    localStorage.setItem("users", JSON.stringify(data));
  };

  const addUser = () => {
    if (name.trim() === "") return;

    const newUser = {
      id: Date.now(),
      name,
    };

    const updatedUsers = [...users, newUser];
    setUsers(updatedUsers);
    saveToLocalStorage(updatedUsers);
    setName("");
    inputRef.current.focus();
  };

  const updateUser = () => {
    const updatedUsers = users.map((user) =>
      user.id === editId ? { ...user, name } : user,
    );
    setUsers(updatedUsers);
    saveToLocalStorage(updatedUsers);
    setEditId(null);
    setName("");
    inputRef.current.focus();
  };

  const deleteUser = (id) => {
    const filteredUsers = users.filter((user) => user.id !== id);
    setUsers(filteredUsers);
    saveToLocalStorage(filteredUsers);
  };

  useEffect(() => {
    const SavedUsers = JSON.parse(localStorage.getItem("users")) || [];
    setUsers(SavedUsers);
  }, []);

  return (
    <div>
      <h1>React CRUD with localStorage</h1>

      <input
        ref={inputRef}
        type="text"
        placeholder="Enter name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      {editId ? (
        <button onClick={updateUser}>Update</button>
      ) : (
        <button onClick={addUser}>Add</button>
      )}

      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.name}
            <button
              onClick={() => {
                setEditId(user.id);
                setName(user.name);
                inputRef.current.focus();
              }}
            >
              Edit
            </button>
            <button
              onClick={() => {
                deleteUser(user.id);
              }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
