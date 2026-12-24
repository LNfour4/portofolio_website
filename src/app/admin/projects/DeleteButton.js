"use client";

import { useTransition } from "react";
import { deleteProject } from "./actions";

export default function DeleteButton({ id }) {
  const [pending, startTransition] = useTransition();

  const handleClick = () => {
    if (!window.confirm("Hapus proyek ini? Tindakan ini tidak bisa dibatalkan.")) return;
    startTransition(async () => {
      await deleteProject(id);
    });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={pending}
      className="min-h-[44px] border border-subtle px-4 text-sm text-text-primary hover:border-primary hover:text-primary disabled:opacity-50"
    >
      {pending ? "Menghapus..." : "Hapus"}
    </button>
  );
}
