import React, { useEffect, useRef, useState } from "react";
import UserList from "./Components/UserList";
import Toast from "./Components/Toast";
import UserForm from "./Components/UserForm";

export default function App() {
  const [name, setName] = useState("");
  const [users, setUsers] = useState([]);
  const [editId, setEditId] = useState(null);
  const [toast, setToast] = useState({ show: false, message: "", type: "" });

  const inputRef = useRef(null);

  const showToast = (message, type = "success") => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: "", type: "" }), 2000);
  };

  const saveToLocalStorage = (data) => {
    localStorage.setItem("users", JSON.stringify(data));
  };

  const addUser = () => {
    if (name.trim() === "") return;

    const updatedUsers = [...users, { id: Date.now(), name }];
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
    showToast("Your Samurai name has been updated", "update");

    setEditId(null);
    setName("");
    inputRef.current.focus();
  };

  const deleteUser = (id) => {
    const deletedUser = users.find((u) => u.id === id);
    const filteredUsers = users.filter((user) => user.id !== id);

    setUsers(filteredUsers);
    saveToLocalStorage(filteredUsers);
    showToast(
      `Your Samurai name "${deletedUser?.name}" has been deleted`,
      "delete",
    );
  };

  useEffect(() => {
    const savedUsers = JSON.parse(localStorage.getItem("users")) || [];
    setUsers(savedUsers);
  }, []);

  return (
    <div
      className="relative min-h-screen flex items-center justify-center px-4 bg-cover bg-center"
      style={{
        backgroundImage: "url('https://wallpapercave.com/wp/gBmXVu0.jpg')",
      }}
    >
      <div className="absolute inset-0 bg-black/60"></div>

      <Toast toast={toast} />

      <div className="relative w-full max-w-md rounded-3xl bg-white/75 backdrop-blur-xl shadow-2xl p-7 border border-white/30">
        <h1 className="text-3xl font-extrabold text-center mb-2 text-gray-800">
          User Manager
        </h1>
        <p className="text-center text-gray-500 text-sm mb-6">
          React CRUD with localStorage
        </p>

        <UserForm
          name={name}
          setName={setName}
          editId={editId}
          addUser={addUser}
          updateUser={updateUser}
          inputRef={inputRef}
        />

        <UserList
          users={users}
          setEditId={setEditId}
          setName={setName}
          inputRef={inputRef}
          deleteUser={deleteUser}
        />
      </div>
    </div>
  );
}
