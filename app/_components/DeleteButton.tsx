"use client";
import React, { useActionState } from "react";
import { ContactType } from "../_types/contact";
import { FiTrash2 } from "react-icons/fi";

type DeleteButtonProps = {
  contact?: ContactType;
  action: (prevState: any, formData: FormData) => Promise<any>;
};

const DeleteButton = ({ action, contact }: DeleteButtonProps) => {
  const [state, formAction] = useActionState(action, null);
  return (
    <form action={formAction}>
      <input type="hidden" name="id" value={contact?.id} />
      <button
        type="submit"
        className="cursor-pointer text-red-700 hover:bg-red-100 hover:border-red-400 rounded-md flex items-center gap-2 px-3 py-1 border border-red-300 "
        onClick={(e) => {
          if (!confirm("Are you sure you want to delete this contact?")) {
            e.preventDefault();
          }
        }}
      >
        <FiTrash2 className="text-red-500 text-lg" />
        Delete
      </button>
    </form>
  );
};

export default DeleteButton;
