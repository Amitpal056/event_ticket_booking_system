import { useState } from "react";
import { PopupContext } from "../context/popupContext";
import PopUp from "./PopUp";

const PopupProvider = ({ children }) => {
  const [popup, setPopup] = useState(null);

  const showAlert = (message, options = {}) =>
    new Promise((resolve) => {
      setPopup({
        type: "alert",
        message: String(message ?? ""),
        title: options.title || "Notice",
        confirmText: options.confirmText || "Okay",
        resolve,
      });
    });

  const showConfirm = (message, options = {}) =>
    new Promise((resolve) => {
      setPopup({
        type: "confirm",
        message: String(message ?? ""),
        title: options.title || "Please confirm",
        confirmText: options.confirmText || "Confirm",
        cancelText: options.cancelText || "Cancel",
        resolve,
      });
    });

  const resolvePopup = (value) => {
    if (!popup) return;
    setPopup(null);
    popup.resolve(value);
  };

  return (
    <PopupContext.Provider value={{ showAlert, showConfirm }}>
      {children}
      <PopUp popup={popup} onResolve={resolvePopup} />
    </PopupContext.Provider>
  );
};

export default PopupProvider;
