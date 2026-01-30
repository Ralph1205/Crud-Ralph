import React from "react";

export default function UserList({
  users,
  setEditId,
  setName,
  inputRef,
  deleteUser,
}) {
  return (
    <ul className="space-y-3 max-h-64 overflow-y-auto pr-1">
      {users.length === 0 && (
        <p className="text-center text-gray-500 text-sm">
          No samurai added yet
        </p>
      )}

      {users.map((user) => (
        <li
          key={user.id}
          className="group flex items-center justify-between rounded-xl bg-white/80 px-4 py-2 border border-gray-200 hover:shadow-md transition"
        >
          <span className="font-medium text-gray-700 truncate">
            {user.name}
          </span>

          <div className="flex gap-2">
            <button
              onClick={() => {
                setEditId(user.id);
                setName(user.name);
                inputRef.current.focus();
              }}
              className="text-sm px-3 py-1 italic rounded-lg bg-emerald-500 text-white hover:bg-emerald-600 transition cursor-pointer"
            >
              Edit
            </button>

            <button
              onClick={() => deleteUser(user.id)}
              className="text-sm px-3 py-1 italic rounded-lg bg-rose-500 text-white hover:bg-rose-600 transition cursor-pointer"
            >
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
