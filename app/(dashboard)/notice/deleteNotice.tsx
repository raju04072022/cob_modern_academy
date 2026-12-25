import axios from "axios";
import React, { useState } from "react";
import Notification from "./../../../components/Notification/Notifcation";
import { ErrorMessage } from "@/utility/errorMessage";
const Modal=React.lazy(()=>import("./../../../components/modal/Modal"));

type Props = {
  open: boolean;
  setOpen: (val: boolean) => void;
  deleteParam: { name: string; id: string };
  getNotice: () => void;
};

export default function DeleteNotice  ({
  open,
  setOpen,
  deleteParam,
  getNotice,
}: Props)  {
  const [loading, setLoading] = useState(false);

  const deleteHandler = async () => {
    if (loading) return;
    setLoading(true);

    try {
      await axios.delete(`/api/notice?id=${deleteParam.id}`);
      getNotice();
      setOpen(false);
      Notification.success(`Notice has been deleted.`)
    } catch (err) {
      console.error("Error deleting notice:", err);
       ErrorMessage(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
     width={typeof window !== "undefined"&&window.innerWidth>768?'40vw':'100vw'}
      title="Delete Notice"
      open={open}
      onCancel={() => setOpen(false)}
      onOk={deleteHandler}
      okButtonProps={{ disabled: loading }}
      okText={loading?'Deleting':"Confirm"}
      footer
    >
      <p className="text-center">
        Are you sure you want to delete the notice{" "}
        <b>{deleteParam?.name}</b>?
      </p>
    </Modal>
  );
};
