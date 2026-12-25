import axios from "axios";
import React, { FormEvent, useState } from "react";
import { Button } from "./../../../components/Button";
import Notification from "./../../../components/Notification/Notifcation";
import { ErrorMessage } from "@/utility/errorMessage";
const Modal=React.lazy(()=>import("./../../../components/modal/Modal"));

type NoticeParam = {
  _id?: string;
  title?: string;
  date?: string;
  file?: string;
};

type Props = {
  open: boolean;
  type: "add" | "edit";
  setOpen: (val: boolean) => void;
  getNotice: () => void;
  editParam?: NoticeParam;
};

export default function AddNoticeModal  ({
  open,
  type,
  setOpen,
  getNotice,
  editParam,
}: Props){
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (loading) return;

    setLoading(true);
    const formData = new FormData(e.currentTarget);

    try {
      const url =
        type === "add"
          ? "/api/notice"
          : `/api/notice?id=${editParam?._id}`;
      const method = type === "add" ? "post" : "patch";

      await axios({ method, url, data: formData });
      getNotice();
      setOpen(false);
      Notification.success(`Notice has been ${type==='add'?'added':'updated'}`);
    } catch (err) {
      console.error("Error saving notice:", err);
      ErrorMessage(err);
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "text-gray-700 border border-gray-500 px-5 py-2 rounded-md";

  return (
    <Modal
      width={typeof window !== "undefined"&&window.innerWidth>768?'40vw':'100vw'}
      title={type === "edit" ? "Edit Notice" : "Add Notice"}
      open={open}
      onCancel={() => setOpen(false)}
      footer={false}
    >
      <form
        className="flex flex-col gap-8"
        onSubmit={handleSubmit}
        encType="multipart/form-data"
      >
        {/* Title */}
        <div className="flex flex-col gap-3">
          <label htmlFor="title" className="text-gray-700">
            Title
          </label>
          <input
            required
            name="title"
            defaultValue={type === "edit" ? editParam?.title : ""}
            type="text"
            placeholder="Enter title"
            className={inputClass}
          />
        </div>

        {/* Date */}
        <div className="flex flex-col gap-3">
          <label htmlFor="date" className="text-gray-700">
            Date
          </label>
          <input
            required
            name="date"
            defaultValue={type === "edit" ? editParam?.date : ""}
            type="date"
            className={inputClass}
          />
        </div>

        {/* File */}
        <div className="flex flex-col gap-3">
          <label htmlFor="file" className="text-gray-700">
            File
          </label>
          <input
            name="file"
            accept=".pdf,.jpg,.jpeg,.png"
            type="file"
            className={inputClass}
          />
        </div>

        {/* Actions */}
        <div className="flex justify-center gap-5 items-center">
          <button
            disabled={loading}
            className="bg-blue-600 px-5 py-2 text-white rounded-md transition hover:scale-105 disabled:opacity-50"
          >
            {loading
              ? "Saving..."
              : type === "edit"
              ? "Save"
              : "Submit"}
          </button>
          <Button
            type="secondary"
            title="Cancel"
            onClick={() => setOpen(false)}
          />
        </div>
      </form>
    </Modal>
  );
};
