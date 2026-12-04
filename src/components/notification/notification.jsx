import { useEffect } from "react";
import "./notification.css";

export default function Toast({ type, message, onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className={type} id="notify" role="status">
      <h3>{message}</h3>
    </div>
  );
}
