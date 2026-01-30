import React from "react";

export default function Toast({ toast }) {
  if (!toast.show) return null;

  return (
    <div
      className={`fixed top-6 right-6 z-50 px-5 py-3 rounded-xl text-white shadow-lg animate-bounce
        ${
          toast.type === "delete"
            ? "bg-rose-500"
            : toast.type === "update"
              ? "bg-sky-500"
              : "bg-emerald-500"
        }
      `}
    >
      {toast.message}
    </div>
  );
}
