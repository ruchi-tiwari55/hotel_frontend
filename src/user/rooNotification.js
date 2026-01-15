import { useEffect } from "react";
import socket from "../socket";
import { toast } from "react-toastify";

const Notifications = () => {
  useEffect(() => {
    socket.on("room-available", (data) => {
      alert(data.message); // or toast notification
    });

    return () => socket.off("room-available");
  }, []);

  return null;



};
  socket.on("room-available", (data) => {
  toast.success(data.message);
});

export default Notifications;
