import React from "react";

export default function UserForm({
  name,
  setName,
  editId,
  addUser,
  updateUser,
  inputRef,
}) {
  return (
    <div className="flex gap-2 mb-5">
      <input
        ref={inputRef}
        type="text"
        placeholder="Enter samurai name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="flex-1 px-4 py-2 rounded-xl border border-gray-300 bg-white/90 focus:outline-none focus:ring-2 focus:ring-sky-500"
      />

      {editId ? (
        <button
          onClick={updateUser}
          className="px-5 py-2 rounded-xl bg-amber-500 italic text-white font-semibold hover:bg-amber-600 transition active:scale-95 cursor-pointer"
        >
          Update
        </button>
      ) : (
        <button
          onClick={addUser}
          className="px-5 py-2 rounded-xl italic bg-sky-600 text-white font-semibold hover:bg-sky-700 transition active:scale-95 cursor-pointer"
        >
          Add
        </button>
      )}
    </div>
  );
}
